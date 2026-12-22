# Deploying balkomarketi.com

The site is hosted on **Hostinger Premium** (PHP/HTML, no Node.js), so it runs as static files.
Every page is pre-built at build time (7 pages × MK/SQ/EN = 21 pages), and the job form is handled by a small PHP script.

## Build

```bash
npm ci
npm run build          # output: dist/balko-website/
```

## What to upload

Upload the **contents** of `dist/balko-website/browser/` to `public_html/` (replacing the old site).
`dist/balko-website/server/` is **not** used on this hosting.

The upload includes:
- `.htaccess`: clean URLs (`/marketi`, `/sq/marketi`), HTTPS, caching, compression, security headers, 404 handling.
  It is a dot-file, so make sure the deploy step copies hidden files.
- `api/apply.php`: the job form endpoint (`POST /api/apply`). It emails the application with the CV attached to
  `MAIL_TO`, sending from `MAIL_FROM` (both at the top of the file, currently `info@balkomarketi.com`).
  `MAIL_FROM` must be a real mailbox on balkomarketi.com. Nothing is stored on the server.

## Automatic deployment

`.github/workflows/deploy.yml` builds the site and uploads it to `public_html/` over SSH on every push to `master`
(so every merged pull request). Nothing is uploaded unless the tests pass; pull requests are tested too, without
deploying. To run the same tests yourself (needs Chrome and PHP):

```bash
npm run test:ci && npm run build && npm run test:dist
```

Changes to `.md` files alone do not deploy. It can also be started by hand from the
repository's **Actions** tab.

Files are added and overwritten, never deleted. To remove a page or file from the live site, delete it in hPanel's
File Manager.

### One-time setup

Before the first deploy, download a backup of the current `public_html/`.

1. In hPanel, open **Advanced → SSH Access**, enable SSH and note the IP, port and username.
2. Create a key used only for deploying (no passphrase), and add the `.pub` file in hPanel under **SSH keys**:

   ```bash
   ssh-keygen -t ed25519 -N "" -C github-deploy -f ~/.ssh/balko_deploy
   ```

3. Record the server's host key (replace `PORT` and `IP`):

   ```bash
   ssh-keyscan -p PORT IP > ~/.ssh/balko_known_hosts
   ```

4. In GitHub, under **Settings → Secrets and variables → Actions**, add these repository secrets:

   | Secret | Value |
   |---|---|
   | `SSH_HOST` | server IP from hPanel |
   | `SSH_PORT` | SSH port from hPanel (usually `65002`) |
   | `SSH_USER` | SSH username from hPanel |
   | `SSH_PRIVATE_KEY` | contents of `~/.ssh/balko_deploy` |
   | `SSH_KNOWN_HOSTS` | contents of `~/.ssh/balko_known_hosts` |
   | `DEPLOY_PATH` | usually `domains/balkomarketi.com/public_html` |

## After the first deploy, check

1. `https://balkomarketi.com/marketi` opens directly (no redirect to `/marketi/`), and so does `/sq/marketi`.
2. A made-up address such as `/abc` shows the home page (status 404).
3. Send a test application with a PDF CV. It should arrive at info@balkomarketi.com with the CV attached,
   and "Reply" should go to the applicant.
4. The flyers on `/promocii` load from `admin.balkomarketi.com`, which is a separate site and is not touched by this deploy.

## Optional: Node.js hosting

On hosting with Node.js, `npm run serve:ssr:BalkoWebsite` runs the same site with server rendering, and
`src/server/apply.ts` replaces the PHP script (SMTP settings via `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`,
`MAIL_TO`, `MAIL_FROM`).

## Content that changes

- Job openings: `src/app/data/jobs.ts`
- Stores (names, phones, coordinates, Google links): `src/app/data/stores.ts`
- Privacy policy text: `src/app/pages/privacy/privacy.i18n.ts`. When it changes, update the date in `src/app/data/legal.ts`.
- All texts per page: the `*.i18n.ts` file next to each page.
