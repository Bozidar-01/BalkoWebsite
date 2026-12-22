import express, { Request, Response } from 'express';
import multer from 'multer';
import nodemailer from 'nodemailer';

/**
 * POST /api/apply — job application from the Вработување page.
 * Emails the application, with the CV attached, to MAIL_TO. Nothing is stored on the server:
 * the CV is held in memory only until the email is sent.
 *
 * Environment (set on the server, never in the code):
 *   SMTP_HOST, SMTP_PORT (465 or 587), SMTP_USER, SMTP_PASS
 *   MAIL_TO   default info@balkomarketi.com
 *   MAIL_FROM default SMTP_USER (must be an address the SMTP account may send as)
 */
const MAX_CV = 5 * 1024 * 1024;
const OK_TYPES: Record<string, string> = {
  pdf: 'application/pdf',
  doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
};

/** Checks the file's first bytes, not just its name: PDF "%PDF", DOC (OLE) D0 CF 11 E0, DOCX (zip) "PK". */
function cvKind(buf: Buffer, name: string): keyof typeof OK_TYPES | null {
  const ext = (name.split('.').pop() || '').toLowerCase();
  if (ext === 'pdf' && buf.subarray(0, 4).toString('latin1') === '%PDF') return 'pdf';
  if (ext === 'doc' && buf.subarray(0, 4).equals(Buffer.from([0xd0, 0xcf, 0x11, 0xe0]))) return 'doc';
  if (ext === 'docx' && buf.subarray(0, 2).toString('latin1') === 'PK') return 'docx';
  return null;
}

const clean = (v: unknown, max: number) => String(v ?? '').replace(/[\r\n\t]+/g, ' ').trim().slice(0, max);
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

/** Simple per-IP limit: 5 applications per hour. */
const hits = new Map<string, number[]>();
function limited(ip: string): boolean {
  const now = Date.now(), hour = 3600_000;
  const list = (hits.get(ip) ?? []).filter((t) => now - t < hour);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > 5;
}

export function applyRouter() {
  const router = express.Router();
  const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: MAX_CV, files: 1, fields: 20, fieldSize: 4000 } });

  router.post('/api/apply', (req: Request, res: Response) => {
    upload.single('cv')(req, res, async (err: unknown) => {
      if (err) {
        const tooBig = (err as { code?: string }).code === 'LIMIT_FILE_SIZE';
        res.status(400).json({ ok: false, error: tooBig ? 'cv_too_big' : 'bad_request' });
        return;
      }
      const b = req.body ?? {};
      // Honeypot: real people never fill the hidden "website" field.
      if (clean(b.website, 200)) { res.json({ ok: true }); return; }
      if (limited(req.ip || 'unknown')) { res.status(429).json({ ok: false, error: 'too_many' }); return; }

      const f = {
        name: clean(b.name, 120), phone: clean(b.phone, 40), email: clean(b.email, 160),
        position: clean(b.position, 120), town: clean(b.town, 60), message: String(b.message ?? '').trim().slice(0, 2000),
        lang: clean(b.lang, 5), consent: b.consent === 'true' || b.consent === 'on'
      };
      if (!f.name || !f.phone || !f.position || !f.town || !f.consent) { res.status(400).json({ ok: false, error: 'missing' }); return; }
      if (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) { res.status(400).json({ ok: false, error: 'email' }); return; }

      let attachment: { filename: string; content: Buffer; contentType: string } | undefined;
      const file = (req as Request & { file?: Express.Multer.File }).file;
      if (file) {
        const kind = cvKind(file.buffer, file.originalname);
        if (!kind) { res.status(400).json({ ok: false, error: 'cv_type' }); return; }
        const safe = f.name.replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'kandidat';
        attachment = { filename: `CV-${safe}.${kind}`, content: file.buffer, contentType: OK_TYPES[kind] };
      }

      const host = process.env['SMTP_HOST'];
      if (!host) { console.error('[apply] SMTP_HOST is not set'); res.status(503).json({ ok: false, error: 'not_configured' }); return; }
      const port = Number(process.env['SMTP_PORT'] || 587);
      const transport = nodemailer.createTransport({
        host, port, secure: port === 465,
        auth: process.env['SMTP_USER'] ? { user: process.env['SMTP_USER'], pass: process.env['SMTP_PASS'] } : undefined
      });
      const to = process.env['MAIL_TO'] || 'info@balkomarketi.com';
      const from = process.env['MAIL_FROM'] || process.env['SMTP_USER'] || to;
      const rows: [string, string][] = [
        ['Име и презиме', f.name], ['Телефон', f.phone], ['Е-пошта', f.email || '—'], ['Позиција', f.position],
        ['Место', f.town], ['Јазик на страницата', f.lang || 'mk'], ['CV', attachment ? 'во прилог' : 'не е приложено'],
        ['Согласност', 'Да — за обработка на податоците за оваа пријава']
      ];
      const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n') + (f.message ? `\n\nПорака:\n${f.message}` : '');
      const html = `<h2 style="font-family:Arial">Нова пријава за работа</h2><table style="font-family:Arial;font-size:14px;border-collapse:collapse">` +
        rows.map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#666">${esc(k)}</td><td style="padding:4px 0"><b>${esc(v)}</b></td></tr>`).join('') +
        `</table>` + (f.message ? `<p style="font-family:Arial;font-size:14px;white-space:pre-wrap"><b>Порака:</b><br>${esc(f.message)}</p>` : '');
      try {
        await transport.sendMail({
          from: `"balkomarketi.com" <${from}>`, to,
          replyTo: f.email || undefined,
          subject: `Пријава за работа: ${f.position} — ${f.name} (${f.town})`,
          text, html, attachments: attachment ? [attachment] : []
        });
        res.json({ ok: true });
      } catch (e) {
        console.error('[apply] sending failed', e);
        res.status(502).json({ ok: false, error: 'send_failed' });
      }
    });
  });
  return router;
}
