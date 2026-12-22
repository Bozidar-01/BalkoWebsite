import { APP_BASE_HREF } from '@angular/common';
import { CommonEngine, isMainModule } from '@angular/ssr/node';
import express from 'express';
import compression from 'compression';
import { existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import bootstrap from './main.server';
import { applyRouter } from './server/apply';

const serverDistFolder = dirname(fileURLToPath(import.meta.url));
const browserDistFolder = resolve(serverDistFolder, '../browser');
const indexHtml = join(serverDistFolder, 'index.server.html');

const app = express();
const commonEngine = new CommonEngine();

app.set('trust proxy', 1);
app.use(compression());

/** Security headers for every response. */
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  next();
});

/** Job applications from the Вработување page (emails the CV; see server/apply.ts). */
app.use(applyRouter());

/**
 * Pre-built pages: /marketi is served from browser/marketi/index.html directly (no redirect to /marketi/).
 * HTML is revalidated on every visit so updates show at once; hashed JS/CSS/fonts are cached for a year.
 */
app.get('**', (req, res, next) => {
  if (req.method !== 'GET' || /\.[a-z0-9]+$/i.test(req.path)) return next();
  const clean = req.path.replace(/\/+$/, '');
  const file = join(browserDistFolder, clean, 'index.html');
  if (!file.startsWith(browserDistFolder) || !existsSync(file)) return next();
  res.setHeader('Cache-Control', 'no-cache');
  res.sendFile(file);
});

app.get(
  '**',
  express.static(browserDistFolder, {
    index: false,
    redirect: false,
    setHeaders: (res, path) => {
      const hashed = /-[A-Z0-9]{8}\.(js|css|woff2?)$/.test(path) || /\/media\//.test(path);
      res.setHeader('Cache-Control', hashed ? 'public, max-age=31536000, immutable' : 'public, max-age=86400');
    }
  }),
);

/** Missing files (anything with an extension) get a plain 404 instead of a page. */
app.get('**', (req, res, next) => (/\.[a-z0-9]+$/i.test(req.path) ? res.status(404).send('Not found') : next()));

/**
 * Handle all other requests by rendering the Angular application.
 */
app.get('**', (req, res, next) => {
  const { protocol, originalUrl, baseUrl, headers } = req;

  commonEngine
    .render({
      bootstrap,
      documentFilePath: indexHtml,
      url: `${protocol}://${headers.host}${originalUrl}`,
      publicPath: browserDistFolder,
      providers: [{ provide: APP_BASE_HREF, useValue: baseUrl }],
    })
    // Unknown addresses: the app shows the home page, but search engines get a 404 status.
    .then((html) => { res.setHeader('Cache-Control', 'no-cache'); res.status(404).send(html); })
    .catch((err) => next(err));
});

/**
 * Start the server if this module is the main entry point.
 * The server listens on the port defined by the `PORT` environment variable, or defaults to 4000.
 */
if (isMainModule(import.meta.url)) {
  const port = process.env['PORT'] || 4000;
  app.listen(port, () => {
    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}
