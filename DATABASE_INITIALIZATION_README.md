# GreenDeskStudio — Neon Database Initialization README

This document describes the safe, repository-specific process for preparing the
GreenDeskStudio PostgreSQL database for Vercel production.

## Safety status

This document was prepared from repository inspection only.

- No database-modifying commands were executed.
- `prisma db push` was not executed.
- The seed script was not executed.
- No migrations or SQL statements were executed.
- No Vercel settings or DNS records were changed.
- No passwords, connection strings, or other secrets are included here.

Any command marked **database-modifying** requires explicit approval before it
is run.

## Repository database files

| File | Purpose |
|---|---|
| [`apps/storefront/package.json`](./apps/storefront/package.json) | Database-related scripts and Prisma dependencies |
| [`apps/storefront/prisma.config.ts`](./apps/storefront/prisma.config.ts) | Prisma schema path and datasource URL |
| [`apps/storefront/prisma/schema.prisma`](./apps/storefront/prisma/schema.prisma) | PostgreSQL schema and models |
| [`apps/storefront/prisma/seed.ts`](./apps/storefront/prisma/seed.ts) | Demo catalogue data seed |
| [`apps/storefront/src/lib/prisma.ts`](./apps/storefront/src/lib/prisma.ts) | Runtime PostgreSQL/Prisma client |
| [`apps/storefront/.env.example`](./apps/storefront/.env.example) | Documented environment variable names |

## 1. Database configuration

The Prisma datasource provider is PostgreSQL:

```prisma
datasource db {
  provider = "postgresql"
}
```

The connection is read from:

```text
DATABASE_URL
```

The runtime client in
[`apps/storefront/src/lib/prisma.ts`](./apps/storefront/src/lib/prisma.ts)
creates a PostgreSQL connection pool from `process.env.DATABASE_URL`.

The Prisma configuration in
[`apps/storefront/prisma.config.ts`](./apps/storefront/prisma.config.ts)
also reads `DATABASE_URL`. Its fallback URL is only intended to allow Prisma
client generation without a live database. Real database operations require a
valid `DATABASE_URL`.

The repository does not reference:

```text
DIRECT_URL
SHADOW_DATABASE_URL
```

No second database URL is required by the current application.

## 2. Supported repository commands

Run commands from the application directory:

```bash
cd apps/storefront
```

### Generate Prisma client

**Non-database-modifying:**

```bash
npm run db:generate
```

Equivalent command:

```bash
dotenv -e .env.local -- prisma generate
```

This generates the Prisma client and does not create, alter, or seed database
tables.

### Synchronize the database schema

**Database-modifying: approval required:**

```bash
npm run db:push
```

Equivalent command:

```bash
dotenv -e .env.local -- prisma db push
```

This applies the current Prisma schema to the database. It may create or alter
tables and should only be used after confirming that `DATABASE_URL` points to
the intended new Neon database.

### Seed the catalogue

**Database-modifying: approval required:**

```bash
npm run db:seed
```

Equivalent command:

```bash
bun --env-file=.env.local prisma/seed.ts
```

The seed script creates or updates the demo catalogue records required by the
website.

### Open Prisma Studio

**Potentially database-modifying: approval required:**

```bash
npm run db:studio
```

This opens a database browser that can inspect and modify records. It is not
needed for the standard initialization process.

## 3. Prisma schema coverage

The schema contains models for:

- `Brand`
- `Product`
- `Category`
- `Banner`
- `Author`
- `Blog`
- Legacy commerce/account models including `User`, `Cart`, `Order`,
  `Payment`, `Address`, `Notification`, `Refund`, and related models.

The active GreenDeskStudio catalogue primarily uses:

- `Brand`
- `Product`
- `Category`
- `Banner`
- `Author`
- `Blog`

The README describes the site as browse-only. There is no active checkout,
account, payment, authentication, or admin workflow in the current storefront.
The extra Prisma models are retained legacy schema and are not evidence that
those features are operational.

## 4. Migration status

No Prisma migration directory or migration SQL files are present.

Therefore:

- There is no committed migration history to deploy.
- `prisma migrate deploy` is not a repository-supported initialization command.
- The available schema synchronization command is `npm run db:push`.
- Future production schema changes should adopt a controlled migration
  strategy rather than relying indefinitely on an untracked schema state.

## 5. Seed rerun safety

The seed script is mostly idempotent:

- Brands use `upsert` by title.
- Categories use `upsert` by title.
- Products use `upsert` by generated slug.
- The author uses `upsert` by email.
- Blogs use `upsert` by slug.

Rerunning those parts updates the matching demo records instead of creating
duplicates.

### Important destructive behavior

The seed script contains:

```ts
await prisma.banner.deleteMany()
```

It deletes **all rows in the `Banner` table** before recreating the three
configured demo banners.

Consequences:

- Safe for a new empty database.
- Not safe if the Banner table contains custom or manually managed banners.
- It does not delete all products, categories, brands, authors, or blogs.
- Matching product and blog records are updated with the seed values.
- Existing records not represented by the seed are generally not removed.

The seed also preserves a legacy Crawl-Smart author identity in its demo data.
This does not affect database connectivity, but it is a branding/data detail
to review separately.

## 6. Can the Neon database state be verified?

The repository alone cannot prove whether the Neon database is empty,
schema-synchronized, or seeded.

The database state is external to Git and cannot be inferred safely from:

- The Prisma schema file.
- The seed script.
- Vercel environment variable names.
- The production build configuration.

A safe read-only verification can be performed through the Neon dashboard or
with approved read-only SQL, checking table existence and row counts. No such
database inspection was performed for this document because the requested
operation was explicitly read-only repository inspection.

Do not assume the database is empty simply because the Neon project is new.
Verify the target database and branch before modifying it.

## 7. Correct initialization order

For a new Neon database, use this order:

### Step 1 — Verify the target connection

In Vercel and the local environment, confirm that `DATABASE_URL` points to the
intended `greendeskstudio` Neon database.

Never paste the value into source files, commits, tickets, or documentation.

### Step 2 — Inspect the database read-only

Before any modification, verify whether the target database already contains
tables or catalogue records.

If it contains existing application data, stop and decide whether the schema
and seed behavior are appropriate. In particular, remember that the seed
deletes all banners before recreating its demo banners.

### Step 3 — Generate the Prisma client

This is non-destructive:

```bash
cd apps/storefront
npm run db:generate
```

### Step 4 — Synchronize the schema

Only after approval and target verification:

```bash
cd apps/storefront
npm run db:push
```

This is the first database-modifying step.

### Step 5 — Seed the catalogue

Only after schema synchronization succeeds and after approval:

```bash
cd apps/storefront
npm run db:seed
```

This creates the demo brands, categories, products, banners, author, and
blogs. It also deletes and recreates all banners.

### Step 6 — Redeploy Vercel

The Vercel build must have a valid `DATABASE_URL` because the application
queries PostgreSQL during static generation.

After schema and seed initialization:

1. Confirm `DATABASE_URL` is configured for the Vercel environment being built.
2. Confirm `NEXT_PUBLIC_URL` is set to the intended production URL.
3. Trigger a deployment or redeployment.
4. Review the build log for Prisma connection or missing-table errors.

## 8. Production build database behavior

The production build queries the database through `generateStaticParams` in:

- [`products/[slug]/page.tsx`](./apps/storefront/src/app/%28store%29/%28routes%29/products/%5Bslug%5D/page.tsx)
- [`categories/[slug]/page.tsx`](./apps/storefront/src/app/%28store%29/%28routes%29/categories/%5Bslug%5D/page.tsx)
- [`blog/[slug]/page.tsx`](./apps/storefront/src/app/%28store%29/%28routes%29/blog/%5Bslug%5D/page.tsx)

Other page and route queries include:

- Homepage product, category, blog, and banner queries.
- Product listing brand/category/product queries.
- Category listing and detail queries.
- Blog listing and detail queries.
- Dynamic sitemap product, category, and blog queries.
- Public product API queries.

### Missing or unreachable database

If `DATABASE_URL` is missing, invalid, or unreachable, the build can fail
during page-data collection with a Prisma database connectivity error such as
`P1001`.

### Missing tables

If the database has no tables, Prisma queries can fail with a missing-table
error. Vercel will then fail the build when it collects data for a route that
queries the missing table.

### Existing tables without seed data

The build may complete with empty tables, but the website will be incomplete:

- No featured products on the home page.
- Empty or incomplete product/category/blog listings.
- No generated product, category, or blog detail paths.
- An incomplete database-backed sitemap.

The detail routes use `dynamicParams = false`, so records absent during build
will not become available later without a new build.

## 9. Risks and safeguards

| Risk | Impact | Safeguard |
|---|---|---|
| Wrong `DATABASE_URL` target | Schema/data applied to the wrong database | Verify the Neon project, branch, and database before approval |
| Missing Vercel `DATABASE_URL` during build | Vercel build fails | Configure the variable for the deployment environment |
| Missing tables | Prisma queries/build fail | Run approved schema synchronization first |
| Missing seed data | Empty catalogue and missing generated detail pages | Run approved seed after schema synchronization |
| Rerunning the seed with custom banners | All banners are deleted and replaced | Back up/review banner data before rerunning |
| No migrations committed | Future schema changes lack tracked history | Establish a migration strategy before further schema changes |
| Exposed database credential | Unauthorized database access | Rotate exposed credentials and update Vercel/local environment values |
| Running database commands from the wrong directory | Script/configuration errors | Run commands from `apps/storefront` |

## 10. Approval gate

Before executing database-modifying commands, confirm all of the following:

- The Neon project and branch are correct.
- `DATABASE_URL` points to the intended new database.
- The database is empty or its existing data has been reviewed.
- The banner deletion behavior is acceptable.
- A backup/export is available if the database is not empty.
- Vercel will use the same intended database.
- You approve running:

```bash
npm run db:push
npm run db:seed
```

Until that approval is given, the safe action is to stop after inspection.
