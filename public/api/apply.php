<?php
/**
 * POST /api/apply — job application from the Вработување page (static hosting version).
 * Same behaviour as src/server/apply.ts, for hosting without Node.js (Hostinger Premium):
 * the application is emailed with the CV attached; nothing is stored on the server.
 *
 * Settings: edit the two lines below. MAIL_FROM must be a mailbox on balkomarketi.com
 * that this hosting may send from (otherwise the mail may be rejected as spam).
 */
const MAIL_TO   = 'info@balkomarketi.com';
const MAIL_FROM = 'info@balkomarketi.com';

const MAX_CV = 5 * 1024 * 1024;
const OK_TYPES = [
  'pdf'  => 'application/pdf',
  'doc'  => 'application/msword',
  'docx' => 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function out(int $status, array $body): void { http_response_code($status); echo json_encode($body); exit; }
function clean($v, int $max): string { return mb_substr(trim(preg_replace('/[\r\n\t]+/u', ' ', (string)($v ?? ''))), 0, $max); }
function esc(string $s): string { return htmlspecialchars($s, ENT_QUOTES, 'UTF-8'); }
function hdr(string $s): string { return '=?UTF-8?B?' . base64_encode($s) . '?='; }

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') out(405, ['ok' => false, 'error' => 'bad_request']);

// A file over PHP's own upload limit arrives as an empty request.
if (empty($_POST) && (int)($_SERVER['CONTENT_LENGTH'] ?? 0) > 0) out(400, ['ok' => false, 'error' => 'cv_too_big']);

// Honeypot: real people never fill the hidden "website" field.
if (clean($_POST['website'] ?? '', 200) !== '') out(200, ['ok' => true]);

// Simple per-IP limit: 5 applications per hour (counter files in the system temp folder, IP hashed).
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$dir = sys_get_temp_dir() . '/balko-apply';
if (!is_dir($dir)) @mkdir($dir, 0700, true);
$file = $dir . '/' . hash('sha256', $ip . __FILE__);
$now = time();
$hits = array_filter(array_map('intval', @file($file, FILE_IGNORE_NEW_LINES) ?: []), fn($t) => $now - $t < 3600);
$hits[] = $now;
@file_put_contents($file, implode("\n", $hits), LOCK_EX);
if (count($hits) > 5) out(429, ['ok' => false, 'error' => 'too_many']);

$f = [
  'name'     => clean($_POST['name'] ?? '', 120),
  'phone'    => clean($_POST['phone'] ?? '', 40),
  'email'    => clean($_POST['email'] ?? '', 160),
  'position' => clean($_POST['position'] ?? '', 120),
  'town'     => clean($_POST['town'] ?? '', 60),
  'message'  => mb_substr(trim((string)($_POST['message'] ?? '')), 0, 2000),
  'lang'     => clean($_POST['lang'] ?? '', 5),
  'consent'  => in_array($_POST['consent'] ?? '', ['true', 'on'], true),
];
if ($f['name'] === '' || $f['phone'] === '' || $f['position'] === '' || $f['town'] === '' || !$f['consent']) out(400, ['ok' => false, 'error' => 'missing']);
if ($f['email'] !== '' && !filter_var($f['email'], FILTER_VALIDATE_EMAIL)) out(400, ['ok' => false, 'error' => 'email']);

// CV: checks the file's first bytes, not just its name (PDF "%PDF", DOC D0 CF 11 E0, DOCX zip "PK").
$attach = null;
if (isset($_FILES['cv']) && ($_FILES['cv']['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_NO_FILE) {
  $u = $_FILES['cv'];
  if (in_array($u['error'], [UPLOAD_ERR_INI_SIZE, UPLOAD_ERR_FORM_SIZE], true) || $u['size'] > MAX_CV) out(400, ['ok' => false, 'error' => 'cv_too_big']);
  if ($u['error'] !== UPLOAD_ERR_OK || !is_uploaded_file($u['tmp_name'])) out(400, ['ok' => false, 'error' => 'bad_request']);
  $data = file_get_contents($u['tmp_name']);
  $ext = strtolower(pathinfo($u['name'], PATHINFO_EXTENSION));
  $kind = null;
  if ($ext === 'pdf' && substr($data, 0, 4) === '%PDF') $kind = 'pdf';
  elseif ($ext === 'doc' && substr($data, 0, 4) === "\xD0\xCF\x11\xE0") $kind = 'doc';
  elseif ($ext === 'docx' && substr($data, 0, 2) === 'PK') $kind = 'docx';
  if (!$kind) out(400, ['ok' => false, 'error' => 'cv_type']);
  $safe = trim(preg_replace('/[^\p{L}\p{N}]+/u', '-', $f['name']), '-') ?: 'kandidat';
  $attach = ['name' => "CV-$safe.$kind", 'data' => $data, 'type' => OK_TYPES[$kind]];
}

$rows = [
  ['Име и презиме', $f['name']], ['Телефон', $f['phone']], ['Е-пошта', $f['email'] ?: '—'], ['Позиција', $f['position']],
  ['Место', $f['town']], ['Јазик на страницата', $f['lang'] ?: 'mk'], ['CV', $attach ? 'во прилог' : 'не е приложено'],
  ['Согласност', 'Да — за обработка на податоците за оваа пријава'],
];
$text = implode("\n", array_map(fn($r) => "$r[0]: $r[1]", $rows)) . ($f['message'] !== '' ? "\n\nПорака:\n" . $f['message'] : '');
$html = '<h2 style="font-family:Arial">Нова пријава за работа</h2><table style="font-family:Arial;font-size:14px;border-collapse:collapse">'
  . implode('', array_map(fn($r) => '<tr><td style="padding:4px 12px 4px 0;color:#666">' . esc($r[0]) . '</td><td style="padding:4px 0"><b>' . esc($r[1]) . '</b></td></tr>', $rows))
  . '</table>' . ($f['message'] !== '' ? '<p style="font-family:Arial;font-size:14px;white-space:pre-wrap"><b>Порака:</b><br>' . esc($f['message']) . '</p>' : '');

// MIME message: text + HTML alternative, plus the CV.
$b1 = 'b1_' . bin2hex(random_bytes(8));
$b2 = 'b2_' . bin2hex(random_bytes(8));
$body = "--$b1\r\nContent-Type: multipart/alternative; boundary=\"$b2\"\r\n\r\n"
  . "--$b2\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($text))
  . "--$b2\r\nContent-Type: text/html; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($html))
  . "--$b2--\r\n";
if ($attach) {
  $fn = hdr($attach['name']);
  $body .= "--$b1\r\nContent-Type: {$attach['type']}; name=\"$fn\"\r\nContent-Transfer-Encoding: base64\r\n"
    . "Content-Disposition: attachment; filename=\"$fn\"\r\n\r\n" . chunk_split(base64_encode($attach['data']));
}
$body .= "--$b1--\r\n";

$headers = 'From: ' . hdr('balkomarketi.com') . ' <' . MAIL_FROM . ">\r\n"
  . ($f['email'] !== '' ? 'Reply-To: ' . $f['email'] . "\r\n" : '')
  . "MIME-Version: 1.0\r\nContent-Type: multipart/mixed; boundary=\"$b1\"";
$subject = hdr("Пријава за работа: {$f['position']} — {$f['name']} ({$f['town']})");

if (!mail(MAIL_TO, $subject, $body, $headers, '-f' . MAIL_FROM)) {
  error_log('[apply] mail() failed');
  out(502, ['ok' => false, 'error' => 'send_failed']);
}
out(200, ['ok' => true]);
