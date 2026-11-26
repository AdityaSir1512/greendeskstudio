# GreenDeskStudio — Deployment README and Current Project Status Audit

Audit scope: repository inspection only. No source files, packages, DNS records,
Vercel settings, or databases were changed by this audit.

## Executive summary

The repository contains a single active application at
[`apps/storefront/`](./apps/storefront/). It is a Next.js 16/React 19,
TypeScript catalogue prototype for fictional sustainable desk accessories. It
is not a transactional e-commerce application: there is no checkout, account
system, authentication flow, admin panel, payment integration, or background
worker.

The active site identity is already GreenDeskStudio and the intended canonical
domain is `https://greendeskstudio.dev`. The app uses PostgreSQL through Prisma
and reads the database connection from `DATABASE_URL`. It does not reference
`DIRECT_URL` or any second database URL in application/configuration code.

The repository has a committed Bun lockfile and Bun-based CI/Docker/seed
commands. The storefront `dev` script runs `next dev --webpack -p 7777`. This
read-only deployment/database audit did not change that script. Subsequent
SEO milestone fixes and the Next.js security update are reflected in the
current repository state.

## 1. Current project overview

### What the website is for

GreenDeskStudio is an SEO-focused, browse-only catalogue of sustainable desk
accessories for small hostel and home desks. The content covers bamboo laptop
stands, recycled-paper desk organizers, cork desk mats, cable management, and
lighting accessories. The repository and page copy explicitly describe it as a
class/coursework prototype with fictional data and disabled transactions.

### Existing features and pages

- Home page with catalogue sections, featured products, categories, and guides.
- Product catalogue at `/products`, including URL-driven filtering/sorting.
- Product detail pages at `/products/[slug]`, with legacy ID redirects and
  not-found handling.
- Category index and category detail pages at `/categories` and
  `/categories/[slug]`.
- Blog index and database-backed guide pages at `/blog` and `/blog/[slug]`.
- Informational pages: `/about`, `/contact`, and `/privacy`.
- Public read-only APIs:
  - `/api/products`
  - `/api/products/[productId]`
- Dynamic `sitemap.xml` and `robots.txt`.
- Generated self-hosted Open Graph image at `/opengraph-image`.
- JSON-LD for the organization, website, breadcrumbs, products, and categories.
- Responsive navigation, theme switching, Radix/shadcn-style UI components,
  Vercel Analytics, and Speed Insights.
- Static/prerendered product, category, and blog paths are generated from
  database records. The sitemap is dynamic.

There is deliberately no cart, checkout, wishlist, user account, admin panel,
payment provider, authentication, or order workflow in the active catalogue
surface. The Prisma schema retains legacy shop models, but the README states
that only `Brand`, `Product`, `Category`, `Author`, `Blog`, and `Banner` are
used by the current prototype.

### Technology and tools

- Framework: Next.js `^16.4.6`, App Router.
- UI/runtime: React `^19.3.0`, TypeScript `^7.0.2`.
- Styling: Tailwind CSS v4, PostCSS, `tailwind-merge`.
- Components: Radix primitives, local shadcn-style components, `cmdk`,
  `lucide-react`, Embla carousel packages.
- Data: PostgreSQL via `pg`, Prisma Client, and `@prisma/adapter-pg`.
- Content: `next-mdx-remote` and database-stored blog content.
- SEO/metrics: Next Metadata API, JSON-LD, Vercel Analytics, Vercel Speed
  Insights.
- Package manager: Bun is the repository's declared workflow, evidenced by
  [`bun.lock`](./apps/storefront/bun.lock), CI, Dockerfile, and Bun-based seed
  script.
- Validation scripts: `typecheck` and `build`; CI currently runs Bun install
  and TypeScript checking.
- Deployment configuration: [`vercel.json`](./apps/storefront/vercel.json).

### Important structure

```text
/
├── apps/storefront/
│   ├── src/app/                 App Router layouts, pages, metadata, APIs
│   ├── src/components/         UI, navigation, content, and SEO components
│   ├── src/config/             Site and navigation configuration
│   ├── src/lib/                Prisma client and shared utilities
│   ├── src/providers/          Theme provider
│   ├── prisma/schema.prisma    PostgreSQL data model
│   ├── prisma/seed.ts          Idempotent demo-data seed
│   ├── public/                 Favicon and self-hosted catalogue images
│   ├── package.json             App scripts and dependencies
│   ├── bun.lock                Bun dependency lockfile
│   ├── next.config.js           Next image and redirect configuration
│   ├── prisma.config.ts         Prisma schema/datasource configuration
│   ├── vercel.json              Vercel project configuration
│   └── Dockerfile               Optional Bun production image
├── packages/slugify/            Small workspace package with legacy upstream metadata
├── docs/                        SEO, architecture, milestone, and deployment notes
└── .github/workflows/ci.yml     Bun install and type-check CI
```

## 2. Branding status

### Already GreenDeskStudio

The active application branding is already GreenDeskStudio in:

- [`src/config/site.ts`](./apps/storefront/src/config/site.ts): name, canonical
  URL, Open Graph URL, description, and social placeholders.
- [`src/app/layout.tsx`](./apps/storefront/src/app/layout.tsx): metadata base,
  default title, title template, description, keywords, author, creator, and
  publisher.
- [`src/components/seo/json-ld.tsx`](./apps/storefront/src/components/seo/json-ld.tsx):
  organization and website structured data.
- [`src/app/opengraph-image.tsx`](./apps/storefront/src/app/opengraph-image.tsx):
  generated GreenDeskStudio social image.
- [`src/components/native/nav/desktop.tsx`](./apps/storefront/src/components/native/nav/desktop.tsx)
  and [`src/components/native/nav/mobile.tsx`](./apps/storefront/src/components/native/nav/mobile.tsx):
  visible site name.
- [`src/components/native/Footer.tsx`](./apps/storefront/src/components/native/Footer.tsx):
  footer trademark.
- [`README.md`](./README.md): project description, live-domain documentation,
  and deployment instructions.

The favicon file exists at
[`public/favicon.ico`](./apps/storefront/public/favicon.ico). Repository text
inspection confirms the file exists, but does not establish whether its graphic
is the intended GreenDeskStudio logo.

### Legacy or inconsistent identifiers

The following are not active visible branding, but should be reviewed if a
complete rebrand is required:

1. [`apps/storefront/package.json`](./apps/storefront/package.json) still has
   the package name `crawl-smart-catalogue`.
2. [`apps/storefront/bun.lock`](./apps/storefront/bun.lock) records the same
   package name.
3. [`src/config/site.ts`](./apps/storefront/src/config/site.ts) still uses the
   social handle `@crawlsmart` and generic Twitter/GitHub placeholder URLs.
4. [`prisma/seed.ts`](./apps/storefront/prisma/seed.ts) creates an author named
   `Crawl-Smart Team` with a `team@crawl-smart.example` email. This is seeded
   content/data, not a browser title or logo, but it is visible on blog
   author-related output if used.
5. [`packages/slugify/package.json`](./packages/slugify/package.json) retains
   upstream Sesto/GitHub package metadata. This is package metadata, not
   storefront branding.

No old production domain was found in active application code. The only
localhost references are local fallbacks in `robots.ts` and `sitemap.ts`, and
the old upstream repository references are confined to package metadata.

### Exact files requiring changes for a complete rebrand

No branding change is required for the current GreenDeskStudio name/domain.
If the goal is to remove every legacy identifier, review:

- `apps/storefront/package.json`
- `apps/storefront/bun.lock`
- `apps/storefront/src/config/site.ts`
- `apps/storefront/prisma/seed.ts`
- `packages/slugify/package.json`
- `apps/storefront/public/favicon.ico` (visual verification/replacement only if
  it is not the intended logo)

Changing the seeded author identity would alter database content and should be
treated separately from a code-only rebrand.

## 3. PostgreSQL and Neon status

### Repository configuration

- The Prisma provider is PostgreSQL in
  [`prisma/schema.prisma`](./apps/storefront/prisma/schema.prisma).
- The Prisma datasource URL is read from `process.env.DATABASE_URL` in
  [`prisma.config.ts`](./apps/storefront/prisma.config.ts).
- The runtime Prisma client creates a `pg` connection pool from
  `process.env.DATABASE_URL` in
  [`src/lib/prisma.ts`](./apps/storefront/src/lib/prisma.ts).
- The seed script also reads `DATABASE_URL` in
  [`prisma/seed.ts`](./apps/storefront/prisma/seed.ts).
- No hard-coded local database host is used at runtime. The fallback in
  `prisma.config.ts` exists only to let client generation work without a live
  database; real database commands require the environment variable.
- The repository does not reference `DIRECT_URL`, `SHADOW_DATABASE_URL`, or any
  other database connection variable.

The local `.env.local` exists in the app directory and is ignored/untracked;
its values are intentionally not reproduced in this audit. Repository
inspection cannot confirm whether the Vercel value is current, valid, or
reachable.

### Schema and data

- The schema is [`prisma/schema.prisma`](./apps/storefront/prisma/schema.prisma).
- No Prisma migration directory or migration SQL files are present.
- The repository uses `prisma db push` as the available schema-sync command.
- The seed script is idempotent and upserts brands, categories, products,
  banners, an author, and blogs. It uses self-hosted files under
  `public/images/`.
- The application expects the relevant tables and seeded records to exist:
  product/category/blog static generation and the dynamic sitemap query Prisma
  during builds or requests.
- The schema also includes legacy user/cart/order/payment/auth-adjacent models,
  but active application code does not implement those workflows.

### Required database setup

For the Neon project to work, configure a valid `DATABASE_URL` in Vercel for
the environments that will build or serve the app, then ensure the Neon
database has the current Prisma schema and required catalogue seed data. The
repository itself does not prove that the newly created Neon project has been
synced or seeded.

The build requires database reachability because product, category, and blog
routes call Prisma from `generateStaticParams`, and the build output includes
database-derived paths. `DATABASE_URL` must therefore be available during the
Vercel build, not only at runtime.

## 4. Vercel deployment status

### Repository-side configuration

- Project root: `apps/storefront`.
- Framework: Next.js.
- Vercel config: [`apps/storefront/vercel.json`](./apps/storefront/vercel.json)
  enables clean URLs and has no custom redirects.
- Build command: `npm run build` in the package manifest, although the
  repository's documented/CI package manager is Bun and Vercel may use
  `bun run build` depending on detected lockfile/configuration.
- Install workflow: Bun lockfile and CI use `bun install --frozen-lockfile`.
- Postinstall: `prisma generate`.
- Type check: `npm run typecheck` / `bun run typecheck`.
- Production start: `npm run start` / `bun run start`.
- Seed and schema commands are available locally but are not part of the build
  script.
- No migration deploy command is configured.

The production build and type-check were run locally during this work session
and completed successfully against the local environment/database at that time.
That validates repository compilation, not current Vercel, Neon, DNS, or
certificate state.

### Environment variables used by active code

Required:

- `DATABASE_URL`: PostgreSQL/Neon connection string.
- `NEXT_PUBLIC_URL`: canonical site base used by sitemap, robots, and JSON-LD
  fallbacks. The root metadata and site configuration currently default to
  `https://greendeskstudio.dev`, but an explicit production value is still
  recommended.

Optional:

- `NEXT_PUBLIC_GA_ID`: enables Google Analytics when set.
- `NEXT_PUBLIC_GSC_VERIFICATION`: adds Google Search Console verification
  metadata when set.

The following variables appear in
[`.env.example`](./apps/storefront/.env.example) but have no active application
consumer found in the repository: `NEON_AUTH_BASE_URL`,
`NEON_AUTH_COOKIE_SECRET`, `NEXT_PUBLIC_GOOGLE_OAUTH_ID`,
`GOOGLE_OAUTH_SECRET`, `MAIL_SMTP_SERVICE`, `MAIL_SMTP_PASS`,
`MAIL_SMTP_USER`, `JWT_SECRET_KEY`, and
`NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`. They should not be added to Vercel unless
features consuming them are implemented.

### APIs, authentication, external services, and jobs

- API routes are public read-only product endpoints under
  [`src/app/api/`](./apps/storefront/src/app/api/).
- No authentication library, login route, session handling, OAuth callback,
  payment service, email service, webhook, queue, cron, or background worker
  was found in active storefront code.
- External runtime services are PostgreSQL/Neon, Vercel Analytics, Vercel
  Speed Insights, and optional Google Analytics/Search Console metadata.
- Images are self-hosted in `public/images`; `next.config.js` permits HTTPS
  remote image hosts, but the current catalogue assets are local.

### Potential deployment risks

1. **Database at build time:** a missing, invalid, expired, or inaccessible
   `DATABASE_URL` causes static parameter collection to fail with Prisma
   `P1001`/database-unreachable errors.
2. **Schema/data state:** no migrations are committed, so a new Neon database
   needs an explicit schema sync and seed outside the normal Vercel build.
3. **Package-manager mismatch:** `bun.lock` and CI/Docker use Bun, while the
   package scripts are also npm-compatible. Vercel's detected install command
   should be confirmed in the project settings/build log.
4. **Native build tooling:** the local macOS environment previously needed
   Webpack mode because Turbopack native bindings were unavailable. The
   repository's production `build` script remains `next build`; the current
   local production build passed, but the Vercel build log is the authoritative
   check for its Linux environment.
5. **Public API exposure:** product APIs intentionally return catalogue data
   without authentication. This is appropriate for the stated public catalogue,
   not for private commerce data.
6. **Prototype scope:** pages and metadata state that transactions are disabled.
   The site should not be presented as a live store until payment, account,
   order, and operational workflows are implemented.

## 5. Domain and HTTPS

### Repository findings

The intended production domain appears in:

- [`README.md`](./README.md)
- [`src/config/site.ts`](./apps/storefront/src/config/site.ts)
- [`src/app/layout.tsx`](./apps/storefront/src/app/layout.tsx)
- [`src/components/seo/json-ld.tsx`](./apps/storefront/src/components/seo/json-ld.tsx)
- [`src/app/opengraph-image.tsx`](./apps/storefront/src/app/opengraph-image.tsx)

The app also falls back to `http://localhost:7777` in
[`src/app/robots.ts`](./apps/storefront/src/app/robots.ts) and
[`src/app/sitemap.ts`](./apps/storefront/src/app/sitemap.ts) when
`NEXT_PUBLIC_URL` is absent. This is suitable for local development but means
the production environment variable must be set correctly.

No old production domain was found in active app code. Generic social links
and old upstream package metadata are not domain-routing configuration.

### What must be checked outside the repository

Repository inspection cannot verify live DNS propagation, Vercel domain
assignment, certificate issuance, or HTTPS redirects. In Vercel, verify that
`greendeskstudio.dev` is attached to the Production deployment and reports a
valid configuration/certificate. At Name.com, configure exactly the DNS
records Vercel provides, remove conflicting records if Vercel instructs you
to, and wait for propagation. Do not install Name.com's UbiquiTLS certificate
when Vercel is terminating HTTPS for the domain; use one TLS owner.

After DNS/Vercel verification, test both:

```text
https://greendeskstudio.dev/
https://www.greendeskstudio.dev/
```

Only claim the domain is live after those requests succeed and Vercel reports
the domain as valid.

## 6. Production readiness checklist

| Task | Current status | Evidence from the repository | Exact next action |
|---|---|---|---|
| Active GreenDeskStudio branding | Complete | Site config, layout metadata, navigation, footer, JSON-LD, and OG image use GreenDeskStudio. | Keep current branding; optionally remove legacy package/seed/social identifiers. |
| Favicon/logo identity | Needs verification | [`public/favicon.ico`](./apps/storefront/public/favicon.ico) exists, but repository text inspection cannot verify its visual identity. | Open the deployed favicon and confirm it is the intended GreenDeskStudio mark. |
| Remove legacy identifiers | Incomplete | Package name is `crawl-smart-catalogue`; the seeded author retains a Crawl-Smart value. Placeholder footer social links have been removed. | Decide whether package metadata and seeded author data should be rebranded. |
| PostgreSQL provider/schema | Complete | Prisma schema provider is `postgresql`; runtime uses `pg` adapter. | Keep the PostgreSQL/Neon configuration. |
| Neon schema sync | Needs verification | No migration files; repository provides `db:push`, but code cannot prove the new Neon database state. | Verify the Neon database has the schema using an approved local/admin workflow; do not run it as a Vercel build step. |
| Neon catalogue seed data | Needs verification | `prisma/seed.ts` upserts the records required by catalogue routes. | Verify the new Neon database contains brands, products, categories, blogs, and banners. |
| `DATABASE_URL` in Vercel | Needs verification | Active Prisma code requires it; repository does not see Vercel settings. | Confirm a valid, rotated Neon connection string is set for Production and Preview as needed. |
| `DIRECT_URL` | Not applicable | No reference in code, Prisma config, or package scripts. | Do not add it unless the database architecture changes. |
| `NEXT_PUBLIC_URL` in Vercel | Needs verification | Used by sitemap, robots, and JSON-LD; local fallback is localhost. | Set Production to `https://greendeskstudio.dev`, then redeploy. |
| Optional analytics variables | Not applicable / optional | GA and Search Console are conditional; no other listed optional services are consumed. | Add only if those integrations are actually being used. |
| Prisma client generation | Complete | `postinstall` runs `prisma generate`; `prisma.config.ts` supports generation without a live DB URL. | Ensure Vercel install logs show generation succeeds. |
| Prisma migrations | Incomplete | `prisma/migrations` is absent and no deploy-migrations script exists. | Use a controlled schema-sync/migration strategy before future schema changes. |
| Production build | Complete locally; Vercel needs verification | Local `npm run build` passed with Next.js 16.4.6; build performs DB-backed static generation. | Confirm the latest Vercel build passes with the production `DATABASE_URL`. |
| Type checking | Complete locally | Local `npm run typecheck` passed in this session; CI also runs Bun typecheck. | Keep CI/deployment checks enabled. |
| Vercel project root | Needs verification | Repository structure clearly places the app under `apps/storefront`; `vercel.json` is there. | Confirm Vercel Root Directory is `apps/storefront`. |
| Package manager/build command | Needs verification | `bun.lock` and CI/Docker favor Bun; scripts provide `build`, `start`, and `typecheck`. | Confirm Vercel uses the intended Bun lockfile/install and `bun run build`. |
| API routes | Complete for prototype | Public GET routes exist for product list and product-by-ID. | Test both deployed endpoints and confirm expected JSON/404 behavior. |
| Authentication/payments/background jobs | Not applicable | No active implementation or dependency was found; README says transactions are disabled. | Do not configure production secrets for features that do not exist. |
| Custom domain DNS | Needs verification | Domain is referenced in code, but DNS is external to the repository. | Verify Name.com records exactly match Vercel's current instructions. |
| HTTPS certificate | Needs verification | No repository evidence can establish certificate status. | Confirm Vercel reports the domain valid and HTTPS works before announcing launch. |
| Production smoke tests | Incomplete | Repository can describe routes but cannot verify the live deployment. | Test home, products, categories, blog, APIs, sitemap, robots, OG image, and 404 over HTTPS. |
| Deployment security | Needs verification | `.env.local` is not tracked; runtime requires a secret database URL. | Confirm no secrets are committed, rotate any exposed database credential, and review Vercel environment scopes. |

## 7. Final recommendation

### Already done

1. The application exists as a coherent Next.js/Prisma GreenDeskStudio
   catalogue prototype.
2. Active visible branding and canonical-domain references are already aligned
   with GreenDeskStudio and `greendeskstudio.dev`.
3. PostgreSQL/Prisma integration is implemented through `DATABASE_URL`.
4. Vercel configuration, build scripts, Prisma generation, SEO routes, APIs,
   and self-hosted assets are present.
5. Local type checking and the production build passed during this session.

### Remaining work

1. Verify the new Neon database is schema-synced and seeded.
2. Verify Vercel has the correct `DATABASE_URL` and
   `NEXT_PUBLIC_URL=https://greendeskstudio.dev` for the relevant environments.
3. Confirm Vercel's root directory, install command, and build log.
4. Verify Name.com DNS, Vercel domain status, HTTPS, and redirects live.
5. Run production smoke tests across the page, API, SEO, and error routes.
6. Decide whether the remaining package/social/seed legacy identifiers should be
   removed.

### Single next step

Open the Vercel deployment's latest build log and verify that the build is
using `apps/storefront` with a valid `DATABASE_URL`, then confirm the Neon
database contains the schema and seeded catalogue data. This is the highest
priority because database reachability is required during static page
generation.

### Risks and missing information

- The audit cannot inspect Vercel's current environment variables, deployment
  logs, domain assignment, or certificate state.
- The audit cannot verify Name.com DNS propagation.
- The new Neon database's schema/data state is not provable from repository
  files because there are no migrations and database state is external.
- The current project is explicitly a non-transactional class prototype.
- A database credential previously displayed during setup should be considered
  exposed and rotated before production use; the replacement value must never
  be committed or included in audit documents.
