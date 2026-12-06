# Portfolio — Kevin Turnaco

The technical-evidence page of my work: the projects I build and run, the stack behind them, and the infrastructure
they live on. The offer itself lives on the hub, [tetardtek.com](https://tetardtek.com); this site is where the
proof is.

**Live:** [portfolio.tetardtek.com](https://portfolio.tetardtek.com) · bilingual (FR/EN)

## Stack

| Layer | Technologies |
|-------|-------------|
| Framework | Next.js 16 (App Router, Turbopack), every page rendered on demand |
| UI | React 19, TypeScript, Tailwind CSS v4, Framer Motion |
| Database | MySQL 8 (`mysql2`), Zod validation |
| Auth | SuperOAuth — OAuth 2.0 with PKCE (S256), owner-only admin |
| Mail | Nodemailer (SMTP) |
| Tests | Jest — 20 suites, 249 tests (measured December 2026) |
| Deploy | Docker on a self-hosted VPS, Apache reverse proxy, Gitea Actions |

## What the code shows

- **A strict Content-Security-Policy with a per-request nonce.** `src/proxy.ts` (the Next 16 convention) generates
  a nonce for every page request and passes it to Next, which stamps it on its own scripts; the response enforces
  `script-src 'self' 'nonce-…' 'strict-dynamic'`, with no `unsafe-inline` for scripts. The policy itself lives in
  `src/lib/csp.ts`, and both are covered by tests.
- **Security headers** on every response: HSTS, `nosniff`, `X-Frame-Options`, `Referrer-Policy`,
  `Permissions-Policy`.
- **No third-party host.** Every icon and image is served from the site itself; the admin refuses an image URL
  that is not a local path, and `next/image` allows no remote pattern.
- **PKCE login against my own auth server**, with the session checked against a single owner ID on callback, and
  the admin routes guarded twice (cookie presence in the proxy, full token check in each route).
- **A rate-limited contact form** (5 messages per IP per 15 minutes) whose visitor input is escaped before it
  reaches the mail body.
- **Sharing and indexing**: canonical URLs, `robots.txt`, `sitemap.xml`, generated Open Graph images.
- **Dependencies kept honest**: `npm audit --omit=dev` runs on every PR and every deploy, plus a weekly scheduled
  audit that turns red when a production dependency becomes vulnerable between two changes.

## Features

### Public

- **Hero** with a link to the hub, social links and the contact entry point
- **Projects** — the ecosystem (featured), games and tools, archived projects kept visible and marked as such
- **Stack** — technologies grouped by category, with the projects that use them
- **Infrastructure** — the services actually running on the VPS
- **`/brain`** — a short presentation of The Brain, my AI work-memory system, followed by its story, read live
  from [story.tetardtek.com](https://story.tetardtek.com)
- **Contact** — form, with a pointer to the hub for business enquiries
- Dark/light theme, FR/EN toggle, responsive navigation

### Admin (`/admin`)

- OAuth login through SuperOAuth (Discord, GitHub, Google, Twitch), owner-only
- CRUD for projects, stack and infrastructure, drag-and-drop ordering (`@dnd-kit`)
- Bilingual description editor (FR/EN)

## Architecture

```
src/
├── proxy.ts                 # CSP nonce on every page, cookie guard on the admin
├── app/
│   ├── page.tsx             # Home (server component) → HomeClient.tsx
│   ├── brain/page.tsx       # /brain
│   ├── admin/               # Login and dashboard
│   ├── api/
│   │   ├── admin/{projects,stack,infra,me}   # Owner-only
│   │   ├── auth/{login,logout,pkce/*}        # PKCE flow
│   │   ├── brain/recit/                      # The Brain's story, from story.tetardtek.com
│   │   ├── contact/
│   │   └── health/                           # { status: "ok" }, used by the deploy and monitoring
│   ├── opengraph-image.tsx, robots.ts, sitemap.ts
├── components/{sections,admin,ui}/
├── lib/                     # auth, csp, data, db, mail, rateLimit, schemas, seo…
├── i18n/                    # fr.json, en.json
└── __tests__/               # Jest
sql/                         # schema, seed, dated data scripts and migrations
data/projets-affiches.json   # Versioned export of the projects shown on the site
```

## Setup

**Requirements:** Node.js 22, MySQL 8+

```bash
git clone https://github.com/Tetardtek/portfolio.git
cd portfolio
npm ci
cp .env.example .env.local   # then fill in your values
```

### Environment variables

See [`.env.example`](.env.example) for the full list:

| Variable | Description |
|----------|-------------|
| `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` | MySQL connection |
| `SUPEROAUTH_URL`, `SUPEROAUTH_CLIENT_ID`, `SUPEROAUTH_REDIRECT_URI` | PKCE login |
| `PUBLIC_URL` | Public origin, for redirects behind the proxy |
| `OWNER_USER_ID` | The only SuperOAuth user allowed into the admin |
| `SMTP_*`, `CONTACT_EMAIL` | Contact form |

### Database

```bash
mysql -u root -p < sql/schema.sql
mysql -u root -p portfolio_v2 < sql/seed.sql
```

### Development

```bash
npm run dev      # localhost:3000
npm test         # Jest
npm run lint     # ESLint
npm run build    # Production build
```

## How it ships

The working repository is on my self-hosted Gitea; this GitHub repository is its public mirror. A merge to `main`
on Gitea runs lint, tests, audit and build on a runner hosted on the VPS, keeps the running image as a rollback
target, rebuilds the container without taking the site down, then waits for `/api/health` to answer: a green run
means deployed. On GitHub, the same checks run on every push, without deploying anything.

## Ecosystem

- **[SuperOAuth](https://superoauth.tetardtek.com)** — the multi-tenant auth server this site logs in with
- **[Sakuin](https://sakuin.tetardtek.com)** — gamified manga/anime tracker
- **[The Brain story](https://story.tetardtek.com)** — how the AI work-memory system was built

## License

MIT License — see [LICENSE](LICENSE).
