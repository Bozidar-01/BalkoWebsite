// Checks the built site, as it will be uploaded. Run after `npm run build`.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

const root = 'dist/balko-website/browser';
const file = (path) => join(root, path);
const urls = [...readFileSync('public/sitemap.xml', 'utf8').matchAll(/<loc>https:\/\/balkomarketi\.com(\/[^<]*)<\/loc>/g)].map((m) => m[1]);

test('server files are present', () => {
  for (const f of ['.htaccess', 'api/apply.php', 'index.csr.html', 'robots.txt', 'sitemap.xml']) {
    assert.ok(existsSync(file(f)), `missing ${f}`);
  }
});

test('the sitemap lists all 21 pages', () => assert.equal(urls.length, 21));

for (const url of urls) {
  test(`page ${url} is pre-built with content and working asset links`, () => {
    const html = readFileSync(file(join(url, 'index.html')), 'utf8');
    const lang = url.match(/^\/(sq|en)(\/|$)/)?.[1] ?? 'mk';
    assert.match(html, new RegExp(`<html[^>]* lang="${lang}"`));
    assert.match(html, /<title>[^<]+<\/title>/);
    assert.match(html, /<h1[\s>]/, 'no heading: the page was built empty');

    for (const [, ref] of html.matchAll(/(?:src|href)="([^"]+\.(?:js|css|png|jpe?g|webp|svg|woff2?))"/g)) {
      if (/^(https?:)?\/\/|^data:/.test(ref)) continue;
      assert.ok(existsSync(file(ref)), `broken link: ${ref}`);
    }
  });
}
