# MedSprout security audit

Date: 15 December 2026 · Scope: this repository (`study-app`), its build output, its git history
and the public deployment at https://medsprout.github.io/pharmacology-study/ · References: OWASP
Top 10:2025, OWASP Cheat Sheets (CSP, HTML5 Security, Secrets Management, Third-Party JavaScript,
Authorization, Transaction Authorization).

This is an internal review with automated and manual checks. It is not a professional penetration
test, and it does not claim the application is invulnerable.

## 1. What the application is today

The findings depend on the architecture, so it is stated first.

| Property | Current state |
| --- | --- |
| Hosting | Static files on GitHub Pages (HTTPS enforced by GitHub). |
| Backend, API, database | **None.** No server code, no endpoints, no database. |
| Accounts and authentication | **None.** No sign-up, sign-in, passwords, sessions or tokens. |
| Student data | Kept only in the browser's `localStorage` on the student's own device. It is never transmitted. |
| Payments and subscriptions | **None.** `PAYMENTS_ENABLED = false`, no prices, no checkout, no card fields (`src/data/plans.js`). |
| Premium content | `PREMIUM_LECTURES = []`: nothing is locked. The lock UI is presentation only (see finding H2). |
| Third-party requests at runtime | None. Fonts, icons and images are all served from the same origin. |
| Secrets in the app | None are needed and none exist (verified, section 5). |

Many requested checks therefore have no attack surface yet: SQL/NoSQL injection, SSRF, CSRF, IDOR,
session and token handling, password hashing and reset, server-side rate limiting, file uploads to a
server, webhooks, and payment authorisation. Section 7 describes how each must be built when a
backend is added. **A static site cannot enforce access control. Any "premium" or "admin" logic in
the browser is decoration, not security.**

## 2. Findings

Severity uses the OWASP risk rating (likelihood × impact) for this product as deployed.

| ID | Severity | Finding | Status |
| --- | --- | --- | --- |
| H1 | High (privacy) | Owner's personal email address in the author metadata of 14 public commits on `main` | **Fixed (history rewritten); GitHub's cached copies remain** |
| H2 | High (IP, by design) | All educational content ships in public JavaScript and in the public source repository | **Open: architectural** |
| M1 | Medium (legal) | Lecture slides and lecture material belong to the lecturers and the college; permission to publish them is not recorded | **Open: owner action** |
| M2 | Medium | State from `localStorage` and restored backups was merged into the store without validation | **Fixed and tested** |
| M3 | Medium | No Content Security Policy; no security headers | **Fixed where the host allows it**; rest needs a header-capable host |
| L1 | Low | `.gitignore` did not exclude `.env` files, keys, credentials, progress backups or source maps | **Fixed** |
| L2 | Low | The pre-paint theme script copied `fontScale` and `theme` from storage into the page without validation | **Fixed** |
| L3 | Low | Keyboard handlers crashed on events whose target is not an element (`e.target.closest`) | **Fixed** |
| L4 | Low | Unused Vite starter asset `public/icons.svg`, containing other companies' brand marks, was published | **Fixed (removed)** |
| L5 | Low | Build tools (`tailwindcss`, `@tailwindcss/vite`, `daisyui`) were listed as runtime dependencies, so licence attribution was inaccurate | **Fixed** |
| I1 | Info | `npm audit`: 0 known vulnerabilities (runtime and dev); one minor update available (`lucide-react` 1.91 → 1.92) | No action needed |
| I2 | Info | No secrets in the tree, the git history or the build | Verified |

### H1. Personal email in public commit metadata

- **Where:** commits `0bc407a` to `ebe6425` on `main` (the Arabic-explanation edits and reverts). The
  author/committer email is the owner's personal address. File contents never contained it:
  0 matches across all historical blobs. `gh-pages` is clean.
- **Risk:** anyone can read it from the commit pages or `.patch` URLs and use it for spam, phishing
  or account targeting, and it links the product to the person.
- **Fix (done 15 December 2026, approved by the owner):** `git filter-branch --env-filter` rewrote
  the author and committer of those 14 commits to `364790016+medsprout@users.noreply.github.com`,
  and `main` was force-pushed with `--force-with-lease`. The file tree is identical and all 24
  commits are kept. Afterwards the GitHub API listed only the no-reply address (48 author and
  committer entries), and the owner's name and email matched 0 lines across the rewritten metadata and
  patches. The 6 remaining "gmail" matches are open-source authors' copyright lines in the licence record.
- **Residual risk:** GitHub still serves the orphaned pre-rewrite commits to anyone with their exact
  IDs, which the repository's public activity feed exposes. Only GitHub Support can purge them
  (request "remove cached views of sensitive data" for `medsprout/pharmacology-study`). Existing
  clones or forks keep the old history.
- **Owner settings:** turn on GitHub › Settings › Emails › "Keep my email addresses private" and
  "Block command line pushes that expose my email", so web edits and pushes can't reintroduce it.

### H2. Content is public by construction

- **Where:** `src/data/lectures/*`, `src/data/arabic/*` (compiled into `dist/assets/*.js`); the public
  repository `github.com/medsprout/pharmacology-study`.
- **Risk:** anyone can download the complete notes, Arabic explanations, questions and flashcards
  from the bundle or the repository, whatever the UI shows. `isLocked()` in `src/data/plans.js` and
  `LockedLecture` hide content in the interface only. Today nothing is locked or sold, so no paid
  entitlement can be bypassed. The impact is intellectual property exposure, not a payment flaw.
- **Fix:**
  1. Make the source repository private. GitHub Pages from a private repository needs a paid plan;
     alternatively deploy from a private repository to Cloudflare Pages or Netlify, which also honour
     `public/_headers` (M3).
  2. Before selling anything, move premium content behind a server (section 7). Only free content
     may ship in the public bundle.
- **Mitigations in place now:** copyright notice, Terms of Use with explicit bans on reproduction,
  redistribution, resale, scraping and AI training, an IP policy with a reporting route, a
  `© 2026 MedSprout` notice on every page and in the HTML `copyright` meta, `robots.txt` blocking
  known AI-training crawlers, and `noai, noimageai`. These deter and give legal standing; **they do
  not technically prevent copying.**

### M1. Third-party lecture material

The slide images and the lectures the notes are based on are credited to Dr. Hayder AlMoosawy,
Dr. Reyadh Al-Rashidi, Prof. Dr. Haidar Al-Muthaffar, Assist. Prof. Dr. Kamal Al-Yassiry and
Ph. Murtadha Abdulameer. The college's name appears on the slides. The legal pages now say these
materials belong to their authors, and MedSprout claims no ownership of them. Get written permission
from the lecturers or college to publish the slides, especially before charging for anything. The IP
policy gives rights holders a route to ask for removal.

### M2. Unvalidated persisted state (fixed)

- **Root cause:** `load()` and `importData()` in `src/lib/store.jsx` spread arbitrary JSON into
  state. A crafted backup file, for example `theme: "x"` or a string where an object belongs, was
  saved to `localStorage` and could crash the app on every load until site data was cleared. It
  could also inject unexpected values into CSS variables and links.
- **Fix:** `src/lib/sanitize.js` rebuilds state from scratch. It accepts only known keys, enforces
  types and ranges (enumerated theme, years and kinds; bounded numbers; ISO dates; 30-character
  name) and keeps only IDs that exist in the course. It ignores `__proto__`, `constructor` and
  `prototype`, and caps list sizes. Both the loader and the restore use it.
  `readBackup()` still enforces a 5 MB limit and the expected shape.

### M3. Content Security Policy and headers

- **CSP (fixed):** a build plugin in `vite.config.js` adds a `<meta http-equiv="Content-Security-Policy">`:
  `default-src 'self'`; scripts limited to `'self'` plus the SHA-256 of the single inline
  theme script, computed at build time; `object-src 'none'`; `base-uri 'self'`;
  `form-action 'none'`; `worker-src 'none'`; `connect-src`/`img-src`/`font-src` `'self'` (plus
  `data:`/`blob:` for images and fonts); `upgrade-insecure-requests`. `style-src` keeps
  `'unsafe-inline'` because Radix's scroll lock and Motion write styles at runtime. This is a known,
  lower-risk trade-off, since script injection remains blocked.
- **Referrer-Policy:** `strict-origin-when-cross-origin` via `<meta name="referrer">`.
- **HSTS:** already sent by GitHub Pages for `*.github.io` (`Strict-Transport-Security: max-age=31556952`,
  checked with `curl -I` against the live site).
- **Not possible on GitHub Pages:** `X-Frame-Options` / `frame-ancestors`,
  `X-Content-Type-Options`, `Permissions-Policy`, COOP and CORP need real response headers. They
  are ready in `public/_headers` for Cloudflare Pages or Netlify. Until then the site can be
  framed. The impact is low (no credentials, payments or one-click destructive actions: Reset asks
  for confirmation), but it is open.
- **HTTPS:** GitHub Pages serves HTTPS and redirects HTTP. HSTS preload for a future custom domain
  needs a host that sends `includeSubDomains; preload` (in `public/_headers`).
- **Cookies and CORS:** the app sets no cookies and calls no APIs, so these don't apply yet.

## 3. Other changes made during the audit

- `.gitignore` now excludes `.env*` (except `.env.example`), `*.pem`, `*.key`, `*.p12`, `*.pfx`,
  `secrets.*`, credential and service-account JSON, `medsprout-progress*.json` /
  `medsprout-backup*.json` (exports contain personal study data) and `*.map`.
- `build.sourcemap: false` is explicit in `vite.config.js`.
- `npm run build` now runs `scripts/licenses.mjs` first. The build **fails** if a shipped package has
  a missing, copyleft or unknown licence.
- `npm run audit` runs `npm audit --omit=dev`, the licence check and the secret scanner.

## 4. Third-party licences

`scripts/licenses.mjs` walks every runtime dependency and records it in `THIRD_PARTY_LICENSES.md`
(full texts) and `src/data/licenses.json` (shown on Legal › Credits and licences).
Result: **116 packages**: MIT 99, ISC 12, BSD-3-Clause 1, 0BSD 1, OFL-1.1 2 (the fonts),
MIT AND ISC AND BSD-3-Clause 1. No copyleft licences ship. `lightningcss` (MPL-2.0) is a build-time
CSS compiler and none of its code is in the site.
Images: slide images come from the credited lectures; the logo, diagrams and illustrations are
original; there are no stock or AI-generated images. Icons: Lucide (ISC). Fonts: Plus Jakarta Sans
and IBM Plex Sans Arabic (SIL OFL 1.1), self-hosted.

## 5. Tests performed (all run on 15 December 2026)

| Test | Method | Result |
| --- | --- | --- |
| Dependency vulnerabilities | `npm audit` and `npm audit --omit=dev` | 0 vulnerabilities |
| Licence compliance | `node scripts/licenses.mjs` | 116 packages, all permissive |
| Secret scan: working tree | `scripts/scan-secrets.mjs`: 11 rules (private keys, AWS, GitHub, Google, Stripe, Slack, OpenAI/Anthropic, JWT, database URLs, hard-coded credentials) | 0 findings in 88 files |
| Secret scan: full git history | Same rules over all 215 blobs ever committed, all branches; forbidden-file check (`.env`, keys, maps, backups) | 0 findings |
| Secret scan: build output | Same rules over `dist/`; checks for `.map` and `.env` files | 0 findings, 0 source maps |
| Scanner self-test | Planted a fake AWS key in `dist/` | Detected (exit 1), then removed |
| Personal data in repository | Searched tree, history and commit metadata for the owner's email and name | Tree and file history clean; **commit metadata leak found (H1)** |
| Environment variables | Searched for `import.meta.env` / `process.env` | None used, so none can leak |
| Static analysis | `oxlint` with `no-eval`, `no-implied-eval`, `no-new-func`, `react/no-danger`, `react/jsx-no-target-blank`, `no-script-url`, `react/jsx-no-script-url`, `no-proto`, `no-extend-native`, `react/iframe-missing-sandbox`; rules confirmed to fire on a probe file | 0 findings |
| DOM XSS sinks | Searched for `dangerouslySetInnerHTML`, `innerHTML`, `eval`, `new Function`, `document.write`, `postMessage`, `window.open`, `target=_blank` without `noopener` | None found |
| Hostile backup restore | Real Restore file input with `__proto__`/`constructor` pollution, a script tag in the name, unknown IDs, `javascript:` kinds, a CSS-injection `fontScale`, out-of-range goals, a timestamp of 1e30, an invalid date | No prototype pollution; every invalid value dropped or reset; the name stays inert text; the app keeps running |
| Progress preserved by the sanitiser | Snapshot of real stored progress, reload, field-by-field diff | 0 differences (10 lectures, 28 sections, answers, cards, days, goals) |
| CSP compatibility | Production build in `vite preview` with a `securitypolicyviolation` listener across 21 routes, the slide viewer, the Arabic panel, the profile menu, fonts and slide images | 0 violations; everything renders |
| Live headers | `curl -I` against the deployed site | HSTS present (GitHub default); no X-Frame-Options or header CSP (the CSP is delivered by meta) |
| Premium gate (UI) | Temporarily locked one lecture (previous session) | Lock screen shown; reverted. A UI check only (H2) |
| Payment states | Plans page and Premium dialog | No card fields, no price, no success state without provider confirmation |

Not tested: real Retina hardware, actual iOS and Android devices, the backup Export download (not
clicked in the test browser), and anything server-side, because there is no server.

## 6. Remaining risks

1. **H1 residual:** GitHub keeps cached copies of the old commits until GitHub Support purges them.
2. **H2 is open by design.** Content can be copied from the bundle and the public repository. Legal
   notices deter but don't prevent it. Premium cannot be sold safely on this architecture.
3. **M1** is a legal exposure, not a code defect, and needs the lecturers' permission.
4. Without real headers the site can be framed. HSTS comes from GitHub's default, not our own setting.
5. `style-src 'unsafe-inline'` remains, as explained in M3.
6. `localStorage` is readable by any script that runs on the origin and by browser extensions.
   The CSP blocks injected scripts; extensions are outside the site's control.
7. Dependencies change: run `npm run audit` before every release, and turn on Dependabot alerts.

## 7. Recommendations for production (before accounts or payments)

1. **Hosting:** private repository plus Cloudflare Pages or Netlify (the `_headers` file applies as
   is), with a custom domain, HTTPS, and HSTS preload once stable.
2. **Authentication:** use a managed provider (Supabase Auth, Clerk, Firebase Auth, Auth0) for
   password hashing (Argon2/bcrypt), email verification, secure reset, MFA for admins, rate-limited
   login and sign-up, and Secure, HttpOnly, SameSite cookies. Don't build password handling yourself.
3. **Data isolation:** store progress in a database with row-level security keyed to the
   authenticated user ID taken from the server-verified session, never a user ID sent by the
   client. Add automated tests in which student A tries to read and write student B's rows.
4. **Premium enforcement:** serve premium lecture JSON, slides and downloads only from an endpoint
   that checks the entitlement on the server for every request, using short-lived signed URLs for
   files. Remove premium content from the public bundle and repository.
5. **Payments:** use the provider's hosted checkout (Stripe Checkout, Paddle, Lemon Squeezy) so no
   card data touches MedSprout. Grant access only from verified webhooks (signature check, timestamp
   tolerance, idempotency on the event ID to stop replays and duplicates). Revoke access on
   `canceled`, `unpaid` and `expired`. Never trust a "paid" flag from the browser.
6. **Admin:** a separate role checked on the server; admin routes on their own API with audit
   logging; no admin capability in the public bundle.
7. **Secrets:** keep them only in the host's encrypted environment settings; never `VITE_`-prefix a
   secret, since Vite exposes those to the browser. Turn on GitHub secret scanning and push
   protection.
8. **Errors and logging:** generic error messages to users; details only in server logs, with
   personal data and tokens removed.
9. **Privacy:** update the privacy notice before collecting any personal data. Collect only email
   and the progress data; offer self-service export and account deletion; set a retention period.
10. **Assurance:** commission a professional penetration test once the backend exists, before
    taking payments.
