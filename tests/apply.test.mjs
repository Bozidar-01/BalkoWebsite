// Runs public/api/apply.php on PHP's built-in server. Mail is written to a file, never sent.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { copyFileSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, test } from 'node:test';

let dir, php, url;
const mail = () => join(dir, 'mail.txt');

// A fresh copy and temp folder per test, so the 5-per-hour limit starts at zero.
beforeEach(async () => {
  dir = mkdtempSync(join(tmpdir(), 'apply-'));
  copyFileSync('public/api/apply.php', join(dir, 'apply.php'));
  // Stands in for sendmail. A script, because PHP appends "-f<sender>" to the command and GNU tools reject that.
  const sendmail = join(dir, 'sendmail.sh');
  writeFileSync(sendmail, `#!/bin/sh\ncat > '${mail()}'\n`, { mode: 0o755 });
  const port = 20000 + Math.floor(Math.random() * 20000);
  url = `http://127.0.0.1:${port}/apply.php`;
  php = spawn('php', ['-d', `sendmail_path=${sendmail}`, '-d', `sys_temp_dir=${dir}`, '-S', `127.0.0.1:${port}`, '-t', dir], { stdio: 'ignore' });
  for (let i = 0; ; i++) {
    try { await fetch(url); return; } catch (e) { if (i > 50) throw e; await new Promise((r) => setTimeout(r, 100)); }
  }
});

afterEach(() => {
  php.kill();
  rmSync(dir, { recursive: true, force: true });
});

const valid = { name: 'Test Person', phone: '070 000 000', position: 'Cashier', town: 'Struga', consent: 'true' };

async function send(fields, cv) {
  const body = new FormData();
  for (const [k, v] of Object.entries(fields)) body.append(k, v);
  if (cv) body.append('cv', new Blob([cv.data]), cv.name);
  const res = await fetch(url, { method: 'POST', body });
  return { status: res.status, ...(await res.json()) };
}

test('emails a valid application with the CV', async () => {
  assert.deepEqual(await send(valid, { name: 'cv.pdf', data: '%PDF-1.4 test' }), { status: 200, ok: true });
  assert.match(readFileSync(mail(), 'utf8'), /To: info@balkomarketi\.com[\s\S]*application\/pdf/);
});

test('refuses missing fields', async () => {
  assert.deepEqual(await send({ ...valid, consent: 'false' }), { status: 400, ok: false, error: 'missing' });
  assert.ok(!existsSync(mail()));
});

test('refuses a file that only pretends to be a PDF', async () => {
  assert.deepEqual(await send(valid, { name: 'cv.pdf', data: 'MZ not a pdf' }), { status: 400, ok: false, error: 'cv_type' });
  assert.ok(!existsSync(mail()));
});

test('ignores bots that fill the hidden field', async () => {
  assert.deepEqual(await send({ ...valid, website: 'spam' }), { status: 200, ok: true });
  assert.ok(!existsSync(mail()));
});

test('limits one address to 5 applications an hour', async () => {
  for (let i = 0; i < 5; i++) assert.equal((await send(valid)).status, 200);
  assert.equal((await send(valid)).status, 429);
});
