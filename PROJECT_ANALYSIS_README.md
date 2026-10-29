# Project Analysis and Technical Documentation

## 1. Project Overview

### Project name

The current website brand is **GreenDeskStudio**. It is a rebrand of the original Crawl-Smart Catalogue project. The repository remains a small monorepo whose main application is `apps/storefront`, still named `crawl-smart-catalogue` in its package manifest.

### Purpose

This is a browse-only catalogue prototype for sustainable desk accessories. It presents fictional products such as bamboo laptop stands, recycled-paper organizers, cork desk mats, cable-management products, and desk lighting.

The project is primarily an SEO and web-architecture coursework demonstration. Its implementation emphasizes:

- Crawlable, descriptive URLs.
- One search intent per category page.
- Server-rendered catalogue and guide pages.
- Internal links between guides, categories, and products.
- Metadata, canonical URLs, XML sitemap, `robots.txt`, and JSON-LD structured data.
- Core Web Vitals measurement through Vercel integrations.

It is **not an online shop** in the current implementation. The site has no cart UI, checkout, account UI, payment processing, order workflow, wishlist UI, product reviews, or admin panel. Product prices and stock values are demo data, and the application repeatedly tells visitors that purchases are disabled.

### Target users

The visible content targets people looking for sustainable desk accessories for small hostel-room and home desks. The technical target audience is students, instructors, and developers studying technical SEO and a modern full-stack Next.js application.

### Problem solved

The application demonstrates how a product catalogue can organize products into searchable, indexable pages while providing useful buying guides and structured metadata. It solves a content-discovery and catalogue-browsing problem, not a transaction problem.

## 2. Features

All features below are verified from the current source.

### Catalogue browsing

- The home page shows a banner carousel, an introduction, category cards, featured available products, and recent guides.
- `/products` displays products in a responsive grid.
- Product cards show an image, category, title, description, price or discount, and availability state.
- Product detail pages show an image carousel, title, brand, categories, description, specifications, price, and demo stock status.
- Prices are displayed in Indian rupees (`₹`).
- Product links prefer the database slug and fall back to the database ID if a product has no slug.

### Product filtering and sorting

The products page reads query-string values and queries Prisma on the server:

- `sort=featured`: orders by related order count descending. In the current browse-only database this may not provide meaningful ordering because there is no order UI.
- `sort=most_expensive`: price descending.
- `sort=least_expensive`: price ascending.
- `brand=<title>`: case-insensitive partial brand match.
- `category=<title>`: case-insensitive partial category match.
- `isAvailable=true`: only available products.
- `page=<number>`: twelve products per page using `skip` and `take`.

The filter controls are client components that update the URL with `router.replace` without a full browser navigation.

### Categories

- `/categories` lists categories and counts related products.
- `/categories/[slug]` displays available products for one category.
- Category pages include breadcrumbs and `ItemList` JSON-LD.

### Buying guides

- `/blog` lists database-backed guides.
- `/blog/[slug]` renders a guide from the `Blog.content` field as MDX using `next-mdx-remote/rsc`.
- Guide pages include author/date information, related-guide cards, metadata, breadcrumbs, and `BlogPosting` JSON-LD.
- Custom MDX components include `MDXImage`, `Callout`, `ConsCard`, `ProsCard`, `Step`, and `Header`.

### Informational pages

- `/about` explains the fictional coursework prototype and confirms transactions are disabled.
- `/contact` provides course-channel contact guidance rather than a submission form.
- `/privacy` displays a static privacy-policy page.
- A prototype notice is displayed through the shared store layout.

### SEO and discoverability

- Product, category, and blog pages define static parameter generation.
- Unknown dynamic slugs are rejected with `dynamicParams = false` and a branded 404 page.
- `/products/<legacy-cuid>` is redirected to a slug URL with HTTP 308 by `src/proxy.ts`.
- `/product` redirects permanently to `/products` in `next.config.js`.
- `sitemap.ts` generates entries from products, categories, blogs, and fixed pages.
- `robots.ts` allows crawling and points to the sitemap.
- Page metadata includes titles, descriptions, keywords, canonicals, and Open Graph images where applicable.
- JSON-LD is used for organization, website, products, breadcrumbs, item lists, and blog posts.
- `/opengraph-image` generates a self-hosted social preview image.

### Presentation and accessibility-related UI

- Tailwind CSS v4 supplies utility classes and theme variables.
- Radix primitives and shadcn-style wrappers provide menus, dialogs, popovers, selects, switches, sheets, labels, and scroll areas.
- Embla provides an autoplaying image carousel.
- `next-themes` supports system/light/dark theme selection through the shared theme provider.
- Responsive layouts use Tailwind breakpoints and a desktop/mobile navigation split.
- `loading.tsx` provides a loading state and `not-found.tsx` provides a branded missing-page state.

## 3. Technology Stack

| Technology | Purpose | Where used | Relevant paths |
|---|---|---|---|
| TypeScript | Static typing for application and package code | Pages, components, Prisma configuration, utility package | `apps/storefront/src/**/*.ts`, `apps/storefront/src/**/*.tsx`, `packages/slugify/src/index.ts` |
| Next.js 16 App Router | Web framework, routing, server rendering, metadata, API routes | Main application | `apps/storefront/src/app`, `apps/storefront/src/proxy.ts` |
| React 19 | UI components and client state | Pages and reusable components | `apps/storefront/src/**/*.tsx` |
| Bun | Package manager and runtime commands | Local scripts, CI, Docker | `apps/storefront/package.json`, `apps/storefront/bun.lock`, `Dockerfile`, `.github/workflows/ci.yml` |
| Prisma 7 | ORM and generated database client | PostgreSQL queries, schema, seed | `apps/storefront/prisma/schema.prisma`, `apps/storefront/src/lib/prisma.ts`, `apps/storefront/prisma/seed.ts` |
| PostgreSQL | Relational database | Product, catalogue, blog, and legacy commerce models | `apps/storefront/prisma/schema.prisma` |
| `pg` and `@prisma/adapter-pg` | PostgreSQL connection pool and Prisma adapter | Prisma client initialization | `apps/storefront/src/lib/prisma.ts` |
| Tailwind CSS 4 | Utility-first responsive styling | Global styles and component class names | `apps/storefront/src/app/globals.css`, all page/component files |
| PostCSS | Tailwind build integration | CSS processing | `apps/storefront/postcss.config.js` |
| Radix UI | Accessible low-level UI primitives | Dialogs, navigation, popovers, selects, sheets, switches, labels, scroll areas | `apps/storefront/src/components/ui` |
| shadcn-style components | Local reusable UI wrappers | Cards, buttons, badges, command menus, and Radix wrappers | `apps/storefront/src/components/ui` |
| `next-mdx-remote` | Runtime MDX rendering | Blog detail pages | `src/app/(store)/(routes)/blog/[slug]/page.tsx` |
| Embla Carousel | Autoplay image carousels | Home banners and product images | `src/components/native/Carousel.tsx` |
| `next-themes` | Theme state and system theme support | Root provider and desktop theme control | `src/providers/theme-provider.tsx`, `src/components/native/nav/parent.tsx` |
| Vercel Analytics | Analytics integration | Root layout | `src/app/layout.tsx` |
| Vercel Speed Insights | Core Web Vitals/performance measurement | Root layout | `src/app/layout.tsx` |
| Google Analytics integration | Optional analytics script | Conditionally rendered from an environment variable | `src/app/layout.tsx` |
| `date-fns` | Date formatting | Blog cards and article pages | `src/components/native/BlogCard.tsx`, `src/app/(store)/(routes)/blog/[slug]/page.tsx` |
| `lucide-react` | Icons | Navigation, breadcrumbs, controls, MDX cards | `src/components`, `src/app` |
| `@persepolis/slugify` | Normalizing filter values and slug behavior in UI | Brand/category comboboxes | `src/app/(store)/(routes)/products/components/options.tsx` |
| Vercel | Documented production host/deployment target | Deployment configuration and project docs | `apps/storefront/vercel.json`, repository docs |
| GitHub Actions | Continuous integration | Install and TypeScript check on pushes/PRs | `.github/workflows/ci.yml` |

The root `packages/slugify` package is a separate small TypeScript package with its own build script. The storefront currently imports the published dependency `@persepolis/slugify`, not the local root package.

## 4. Project Directory Structure

Important files and folders are shown below. Generated files, dependency directories, and binary image contents are omitted.

```text
.
├── package.json                         # Root maintenance and formatting dependencies
├── README.md                            # Existing project README; not replaced
├── LICENSE.md
├── .github/
│   └── workflows/ci.yml                 # Storefront install and type-check CI
├── apps/
│   └── storefront/
│       ├── package.json                  # Application scripts and dependencies
│       ├── bun.lock                      # Bun lockfile
│       ├── .env.example                  # Environment variable names/placeholders
│       ├── next.config.js                # Next image and redirect configuration
│       ├── postcss.config.js             # Tailwind/PostCSS integration
│       ├── prisma.config.ts              # Prisma schema/datasource configuration
│       ├── prisma/
│       │   ├── schema.prisma             # PostgreSQL models and relations
│       │   └── seed.ts                    # Demo brands, categories, products, banners, blogs
│       ├── public/
│       │   ├── favicon.ico
│       │   └── images/                    # Local product, banner, and blog images
│       ├── src/
│       │   ├── proxy.ts                   # Legacy product-ID redirect
│       │   ├── app/
│       │   │   ├── layout.tsx             # Root metadata, JSON-LD, analytics, theme
│       │   │   ├── globals.css            # Tailwind v4 theme and global styles
│       │   │   ├── loading.tsx             # Loading UI
│       │   │   ├── not-found.tsx           # Branded 404 UI
│       │   │   ├── opengraph-image.tsx      # Generated OG image
│       │   │   ├── robots.ts                # robots.txt metadata route
│       │   │   ├── sitemap.ts               # Database-backed sitemap route
│       │   │   ├── api/products/            # Public product GET routes
│       │   │   └── (store)/                # Shared catalogue layout
│       │   │       ├── layout.tsx           # Notice, header, content container, footer
│       │   │       └── (routes)/            # Public page routes
│       │   ├── components/
│       │   │   ├── native/                  # Project-specific UI and navigation
│       │   │   ├── ui/                      # Local Radix/shadcn-style primitives
│       │   │   ├── composites/              # Composite client UI such as command menu
│       │   │   └── seo/json-ld.tsx           # Structured-data helpers
│       │   ├── config/
│       │   │   ├── site.ts                  # Name, URL, social links, description
│       │   │   └── docs.ts                  # Navigation item definitions
│       │   ├── lib/
│       │   │   ├── prisma.ts                # Singleton Prisma client and pg pool
│       │   │   └── utils.ts                 # Class merging and variable helper
│       │   ├── providers/theme-provider.tsx # next-themes wrapper
│       │   └── types/                       # Navigation and Prisma-derived types
│       ├── Dockerfile                       # Multi-stage Bun/Next production image
│       └── vercel.json                      # Vercel clean URL setting
├── packages/
│   └── slugify/                             # Separate local slugify package
└── docs/                                    # SEO, architecture, milestone, and deployment notes
```

The `(store)` and `(routes)` directory names are Next.js route groups. Parentheses keep folders organized without adding those names to the URL.

## 5. Frontend Explanation

### Entry point and shared layout

Next.js discovers pages under `apps/storefront/src/app`. `src/app/layout.tsx` is the root layout. It:

1. Sets global metadata and language.
2. Adds organization and website JSON-LD.
3. Wraps the application in `ThemeProvider`.
4. Renders Vercel Analytics and Speed Insights.
5. Conditionally renders Google Analytics when `NEXT_PUBLIC_GA_ID` is set.

The `(store)/layout.tsx` layout adds the prototype notice, shared header, responsive content container, and footer around all public catalogue routes.

### Pages and routing

| URL | Page responsibility |
|---|---|
| `/` | Home carousel, introduction, categories, featured products, and latest guides |
| `/products` | Full catalogue with server-side filtering, sorting, and pagination |
| `/products/[slug]` | Product detail, images, brand/category links, specs, price, JSON-LD |
| `/categories` | All categories with product counts |
| `/categories/[slug]` | Available products for one category |
| `/blog` | All database-backed buying guides |
| `/blog/[slug]` | MDX guide content, metadata, author/date, recommendations |
| `/about` | Prototype explanation |
| `/contact` | Static project contact guidance |
| `/privacy` | Static privacy-policy text |

The page files are predominantly React Server Components. They query Prisma directly on the server instead of calling the public HTTP API.

### Components

- `Product.tsx` owns product cards, grids, prices, discount labels, and skeleton cards.
- `BlogCard.tsx` owns guide cards, grids, and skeleton cards.
- `Carousel.tsx` is a client component using Embla autoplay and local selected-slide state.
- `nav/desktop.tsx` and `nav/mobile.tsx` provide responsive navigation.
- `Footer.tsx` provides legal/resource links and external social links.
- `DataSection` renders the product detail information.
- `components/ui` contains reusable presentational wrappers around Radix primitives.
- `components/seo/json-ld.tsx` centralizes structured-data script output and breadcrumb construction.

### State management

There is no global application store. State is local to interactive client components:

- The carousel stores the selected slide index.
- The mobile navigation stores whether its sheet is open.
- Product filters store selected values locally and synchronize them into the URL.
- `next-themes` manages theme state.

### Styling and responsive design

`globals.css` imports Tailwind CSS v4, defines light/dark CSS variables, sets the default font stack, and adds a small-screen container rule. Components use Tailwind utility classes for grids, spacing, colors, breakpoints, borders, and dark mode. The catalogue grid changes from one column to multiple columns at responsive breakpoints.

### Forms and validation

There are no user-submitted forms. Product filters are controls rather than data-entry forms. Query-string values are read and used in Prisma filters; the current code does not define a separate schema-validation library or explicit input-validation layer.

## 6. Backend Explanation

The project does not have a separate backend service. Next.js provides the server runtime, server-rendered page functions, metadata routes, and two read-only API route handlers.

### Server initialization

`src/lib/prisma.ts` creates a PostgreSQL `Pool`, wraps it in `PrismaPg`, and constructs a `PrismaClient`. During non-production development, the client is stored on `global` to reduce duplicate clients during hot reloads.

### Server-side page behavior

Page components call Prisma directly:

- Home queries featured products, categories, recent blogs, and banners.
- Products queries brands, categories, and filtered/paginated products.
- Product and category details query by slug.
- Blog pages query by slug and render stored MDX.
- Sitemap queries products, categories, and blogs.

### Middleware-like request handling

`src/proxy.ts` runs for `/products/:path*`. It identifies IDs matching the Prisma cuid pattern, calls the product API to obtain the corresponding slug, and returns a permanent 308 redirect to the slug URL. If the ID is not a match, the lookup fails, or the product has no slug, the request proceeds normally.

### Error behavior

- API route errors are logged with `console.error('[PRODUCT_GET]', error)` and return HTTP 500.
- Missing API product IDs return HTTP 400.
- Unknown product, category, and blog slugs call `notFound()`.
- `not-found.tsx` supplies a branded fallback page.
- The proxy intentionally falls through if its lookup fails.

## 7. API Documentation

Only the following API endpoints are verified in the source.

| Method | Route | Purpose | Request requirements | Response behavior | Authentication |
|---|---|---|---|---|---|
| `GET` | `/api/products` | Return all products with their brand and categories | No body or query parameters are used by the handler | JSON array on success; plain `Internal error` text with HTTP 500 on database/server error | None |
| `GET` | `/api/products/[productId]` | Return one product by Prisma `id`, including brand and categories | `productId` path parameter | JSON product on success; HTTP 400 if missing; plain `Product not found` with HTTP 404 if absent; plain `Internal error` with HTTP 500 on failure | None |

The API is public read-only data. No `POST`, `PUT`, `PATCH`, or `DELETE` handlers exist under `src/app/api`.

The product-ID endpoint is also used internally by `src/proxy.ts` to resolve legacy ID URLs before redirecting them to slug URLs.

## 8. Database Design

### Technology and configuration

The Prisma datasource provider is PostgreSQL. The runtime connection uses `DATABASE_URL` through `pg` and `@prisma/adapter-pg`. The schema is in `apps/storefront/prisma/schema.prisma`, and the seed script uses the same database variable.

### Active catalogue data

The seed script upserts or creates:

- `Brand`: product brand names and descriptions.
- `Category`: category titles, slugs, descriptions, and product relationships.
- `Product`: titles, slugs, descriptions, images, keywords, metadata JSON, prices, discount values, stock, availability, and featured state.
- `Banner`: home-page carousel labels/images and category relationships.
- `Author`: the demo guide author.
- `Blog`: guide title, image, description, MDX content, categories, keywords, and author relationship.

The seed uses upserts for repeatable demo data and deletes/recreates banners before inserting them. It contains fictional demo content and local `/images/...` asset references.

### Legacy/schema-capability models

The Prisma schema also contains `User`, `Cart`, `CartItem`, `Owner`, `ProductReview`, `Order`, `OrderItem`, `Address`, `Notification`, `DiscountCode`, `Refund`, `Payment`, `PaymentProvider`, `Error`, and `File`.

These models describe a more complete commerce system, but the inspected application has no corresponding account, cart, checkout, review, payment, order, file-upload, or administration routes/components. They should therefore be treated as legacy or future schema capability, not as implemented user workflows.

### Relationships

- A `Brand` has many `Product` records; each product has one brand.
- `Product` and `Category` are many-to-many.
- `Category` can have many `Banner` records through Prisma's implicit many-to-many relation.
- `Author` has many `Blog` records; each blog has one author.
- The legacy commerce models connect users to carts, orders, addresses, payments, reviews, notifications, and files.

### Data flow

1. A developer supplies `DATABASE_URL`.
2. Prisma generates the client during `postinstall` or `db:generate`.
3. The seed script inserts demo catalogue data.
4. Server components query Prisma during page rendering/building.
5. Next.js serializes the resulting data into HTML/React output.
6. Interactive controls update URL query parameters, causing the server page to query a new filtered result.
7. The public API returns selected product data as JSON.

## 9. Authentication and Security

### Authentication and authorization

No authentication or authorization flow is implemented in the inspected source:

- No login, registration, logout, session, OAuth callback, or protected route exists.
- No middleware checks a user identity.
- The two API routes are public.
- No role or permission checks are present.
- The `User`, `Owner`, OTP, subscription, and JWT-related schema/example entries are not connected to active UI or route logic.

### Verified security-related behavior

- Database access is server-side through Prisma and `DATABASE_URL`.
- Secrets are represented through environment variable names rather than committed values.
- External social links use `target="_blank"` with `rel="noreferrer"`.
- Legacy product redirect input is constrained by a cuid-shaped regular expression.
- API failures return generic error text rather than database details, while server logs receive the error.
- MDX rendering is configured with `blockJS: false` in the blog detail component.

This is not a security audit. The application has no visible authentication boundary, request schema-validation library, rate limiting, CSRF system, or security-header configuration in the inspected files.

## 10. External Services and Integrations

| Service/integration | Verified use |
|---|---|
| PostgreSQL | Database provider used by Prisma and the `pg` pool |
| Prisma | ORM/client and database schema management |
| Vercel Analytics | Rendered in the root layout |
| Vercel Speed Insights | Rendered in the root layout |
| Google Analytics | Optional; rendered only when `NEXT_PUBLIC_GA_ID` is non-empty |
| Google Search Console verification | Optional metadata verification from `NEXT_PUBLIC_GSC_VERIFICATION` |
| Vercel | Documented hosting/deployment target; `vercel.json` enables clean URLs |
| GitHub Actions | CI runs Bun installation and TypeScript checking |
| Embla | Browser-side carousel behavior |
| Google Fonts/remote image hosts | No Google font import was found; Next image configuration permits HTTPS remote hosts, but current seed assets are local |

The repository documentation identifies Neon Postgres and a custom domain as the production setup. The source itself only requires the PostgreSQL connection URL and does not contain a provider-specific client.

## 11. Environment Variables

Values are intentionally not included.

| Variable name | Purpose shown by the repository | Development/production status |
|---|---|---|
| `DATABASE_URL` | PostgreSQL connection string for Prisma/`pg` and seed operations | Required for database-backed development, build/prerendering, and production |
| `NEXT_PUBLIC_URL` | Canonical base URL for JSON-LD, sitemap, and robots output | Recommended in both; local fallback is used by sitemap/robots |
| `NEXT_PUBLIC_GA_ID` | Optional Google Analytics 4 ID | Optional; used when analytics should be enabled |
| `NEXT_PUBLIC_GSC_VERIFICATION` | Optional Google Search Console verification value | Optional; used for metadata verification |
| `NODE_ENV` | Standard Node environment; controls Prisma global-client behavior | Set by the runtime/build system |
| `NEON_AUTH_BASE_URL` | Placeholder in `.env.example` for an apparent Neon Auth integration | Not referenced by the inspected application source |
| `NEON_AUTH_COOKIE_SECRET` | Placeholder for an apparent Neon Auth cookie secret | Not referenced by the inspected application source |
| `NEXT_PUBLIC_GOOGLE_OAUTH_ID` | Placeholder for Google OAuth | Not referenced by the inspected application source |
| `GOOGLE_OAUTH_SECRET` | Placeholder for Google OAuth | Not referenced by the inspected application source |
| `MAIL_SMTP_SERVICE` | Placeholder for SMTP provider | Not referenced by the inspected application source |
| `MAIL_SMTP_PASS` | Placeholder for SMTP password | Not referenced by the inspected application source |
| `MAIL_SMTP_USER` | Placeholder for SMTP username | Not referenced by the inspected application source |
| `JWT_SECRET_KEY` | Placeholder for JWT signing | Not referenced by the inspected application source |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | Placeholder for Cloudinary media storage | Not referenced by the inspected application source |

Do not place real secrets in source control. The committed `.env.example` contains names/placeholders only; real values must be supplied through an appropriate local or hosting environment.

## 12. How the Project Works

A typical product-browsing workflow is:

1. A visitor opens `/`.
2. Next.js renders the root and store layouts.
3. The root layout adds metadata, structured data, theme support, analytics integrations, and performance measurement.
4. The home page queries featured products, categories, blogs, and banners through Prisma.
5. The visitor selects a category or product card using normal Next.js links.
6. The category/product server page queries PostgreSQL by slug and renders the result.
7. Product detail pages add product and breadcrumb JSON-LD, metadata, images, specifications, and stock/price text.
8. If an old product ID URL is used, `src/proxy.ts` calls `/api/products/[productId]`, finds its slug, and returns a 308 redirect.
9. On `/products`, the visitor changes a select, combobox, availability switch, or page query. The client control updates the URL, and the server component performs a new Prisma query.
10. On `/blog/[slug]`, the server reads the stored MDX string and renders it using the approved MDX component map.
11. Search engines can discover fixed, category, product, and blog URLs through the generated sitemap and internal links.

There is no purchase or account workflow after browsing.

## 13. Important Code Explained

### `apps/storefront/src/lib/prisma.ts`

Creates the shared database client:

```ts
const pool = new Pool({ connectionString: process.env.DATABASE_URL })
const adapter = new PrismaPg(pool)
const prisma = global.prisma ?? new PrismaClient({ adapter })
```

The development global prevents repeated clients during hot reloads. Pages import the default client and use Prisma model methods such as `findMany` and `findUnique`.

### `apps/storefront/src/app/(store)/(routes)/products/page.tsx`

This page converts `searchParams` into filters and ordering. It limits results to twelve rows:

```ts
skip: (pageNum - 1) * 12,
take: 12,
```

The query includes each product's brand and categories so the product grid does not need separate requests.

### `apps/storefront/src/app/(store)/(routes)/products/[slug]/page.tsx`

`generateStaticParams` obtains all non-null product slugs. `generateMetadata` creates product-specific titles, descriptions, keywords, canonicals, and Open Graph images. The page queries the product, calls `notFound()` when necessary, and generates Product and BreadcrumbList structured data.

### `apps/storefront/src/proxy.ts`

The proxy preserves old ID-based product links. It recognizes Prisma cuid-shaped segments, performs a no-store lookup through the public product endpoint, and redirects successful matches to `/products/<slug>` with status 308.

### `apps/storefront/src/components/native/Product.tsx`

`ProductGrid` maps database results to `Product` cards. The card calculates a discounted price and discount percentage locally and links to the product detail page. It does not expose a purchase button.

### `apps/storefront/src/app/(store)/(routes)/blog/[slug]/page.tsx`

The page fetches a blog and author, creates article metadata/JSON-LD, renders `blog.content` through `MDXRemote`, and queries up to three other blogs as recommendations.

### `apps/storefront/prisma/schema.prisma`

Defines the PostgreSQL database contract. For example, `Product` stores SEO fields (`slug`, `keywords`, `metadata`), catalogue fields (`title`, `description`, `images`), commerce-shaped fields (`price`, `discount`, `stock`), and relationships to `Brand` and `Category`.

### `apps/storefront/prisma/seed.ts`

Creates repeatable fictional demo records. It is the source to study for the actual sample brands, categories, products, banners, authors, and blog content.

## 14. Installation and Local Setup

The following commands are defined by the storefront package and existing README. They should be run from `apps/storefront`, and they were not executed as part of this analysis.

```sh
cd apps/storefront
bun install
```

Before database operations, create a local environment file from `.env.example` and provide a valid `DATABASE_URL`. Do not commit the real value.

```sh
bun --env-file=.env.local prisma/seed.ts
bun run dev
```

The development server script uses port `7777`, so the expected local URL is `http://localhost:7777`.

Other defined database commands are:

```sh
bun run db:generate
bun run db:push
bun run db:seed
bun run db:studio
```

`db:push` changes the database schema and therefore should only be run intentionally against the intended database. No migration directory or migration script was found.

## 15. Testing and Production Build

### Defined commands

The storefront package defines:

| Command | What it does |
|---|---|
| `bun run typecheck` | Runs `tsc --noEmit` |
| `bun run build` | Runs `next build` |
| `bun run start` | Starts the built Next.js application |
| `bun run dev` | Starts Next development mode on port 7777 |

The root package defines maintenance commands such as `prepare` and `update`, but no root application test runner.

### CI

`.github/workflows/ci.yml` runs for pushes to `master` and pull requests. In `apps/storefront`, it:

1. Checks out the repository.
2. Installs Bun.
3. Runs `bun install --frozen-lockfile`.
4. Runs `bun run typecheck`.

### Tests and linting

No storefront test script or test files were found in the inspected project tree. No storefront lint script is defined in its package manifest. The separate `packages/slugify` package has a `test` script that intentionally exits with `Error: no test specified`.

The build requires the database-backed pages to be able to query data during prerendering as described by the existing README and Dockerfile comments. These commands have not been tested during this documentation task.

## 16. Deployment Configuration

### Vercel

`apps/storefront/vercel.json` enables clean URLs and has no custom redirects. Existing repository documentation identifies Vercel as the production host with automatic deployment from `master`, a custom domain, and Neon/Postgres.

The hosting environment needs at least:

- A valid `DATABASE_URL`.
- The intended canonical `NEXT_PUBLIC_URL`.
- Any optional analytics/search verification variables that should be enabled.

### Docker

The `Dockerfile` has two stages:

1. A Bun builder installs the lockfile dependencies, copies the app, generates Prisma, and builds Next.js.
2. A slim Bun runner copies `.next`, `public`, `package.json`, Prisma files, and `node_modules`, exposes port `3000`, and runs `bun run start`.

The Dockerfile comments state that the build needs `DATABASE_URL` and `NEXT_PUBLIC_URL`. The runtime stage sets `NODE_ENV=production`.

### DNS and Cloudflare notes

`docs/06-cloudflare-runbook.md` is a runbook for a possible Cloudflare DNS/SSL migration. It is documentation, not application code, and it is not evidence that the migration has been performed. The architecture document describes the deployed stack as Vercel plus Vercel DNS rather than a VPS or WordPress deployment.

## 17. Existing Branding and Configuration

The current branding is **GreenDeskStudio**, with the intended canonical production URL `https://greendeskstudio.dev`.

| Item | Current value/reference | Path | Functional impact |
|---|---|---|---|
| Site name | `GreenDeskStudio` | `src/config/site.ts`, `src/app/layout.tsx` | Appears in navigation, metadata, JSON-LD, footer, and page titles |
| Application package name | `crawl-smart-catalogue` | `apps/storefront/package.json` | Used by package tooling and project identification |
| Author/team | `GreenDeskStudio` for active metadata and fallback branding; seeded `Crawl-Smart Team` author data is preserved | `src/app/layout.tsx`, `src/app/(store)/(routes)/blog/[slug]/page.tsx`, `prisma/seed.ts` | Active metadata and fallback identity use the new brand; existing seeded content remains unchanged |
| Canonical URL | `https://greendeskstudio.dev` in site config/metadata/JSON-LD fallbacks | `src/config/site.ts`, `src/app/layout.tsx`, `src/components/seo/json-ld.tsx` | Affects canonical URLs, structured data, and social/search identity |
| Configured public URL | `NEXT_PUBLIC_URL` with local fallbacks | `.env.example`, `src/app/sitemap.ts`, `src/app/robots.ts`, JSON-LD helper | Affects sitemap, robots, and structured-data URLs |
| Live URL | `https://greendeskstudio.dev` | `README.md`, deployment documentation | Documentation/deployment reference for the intended production identity |
| Page title template | `%s | GreenDeskStudio` | `src/app/layout.tsx` | Affects browser/search titles |
| Description and keywords | Sustainable desk-accessory text | `src/app/layout.tsx`, route metadata | Affects search/social metadata |
| Open Graph image | Generated `/opengraph-image` | `src/app/opengraph-image.tsx`, `src/config/site.ts` | Affects social previews |
| Favicon | `favicon.ico` | `apps/storefront/public/favicon.ico` | Browser tab/site icon |
| Footer links | Privacy, Blog, About, Contact; Instagram, X, GitHub | `src/components/native/Footer.tsx` | Visible navigation and external destinations |
| Navigation | Products, Categories, Blog, About | `src/components/native/nav`, `src/config/docs.ts` | Controls primary user navigation |
| Product imagery | Local JPG files | `apps/storefront/public/images` | Used by seeded product/banner/blog records |
| Social config | Twitter and GitHub URLs in config; footer also uses Instagram/X/GitHub | `src/config/site.ts`, `src/components/native/Footer.tsx` | External links and future branding surface |
| Redirects | `/product` → `/products`; legacy IDs → slugs | `apps/storefront/next.config.js`, `src/proxy.ts` | URL compatibility and SEO status codes |

Changing names, URLs, metadata, JSON-LD, seed records, or generated images can affect search indexing, social previews, canonical identity, links, and deployment behavior.

## 18. Beginner-Friendly Glossary

- **App Router**: Next.js's file-based routing system under `src/app`; folders and `page.tsx` files define URLs.
- **API route**: A server endpoint that returns data. Here, the two API routes return product JSON for public reads.
- **Canonical URL**: The preferred URL search engines should index for a page.
- **Client component**: A React component marked with `'use client'` that can use browser state and event handlers.
- **Component**: A reusable piece of UI, such as a product card or navigation menu.
- **Database**: Persistent storage. This project uses PostgreSQL.
- **Dynamic route**: A route with a variable segment, such as `/products/[slug]`.
- **Environment variable**: A configuration value supplied outside source code, commonly used for database URLs and secrets.
- **JSON-LD**: JSON placed in a script tag to describe page content to search engines.
- **MDX**: Markdown that can contain JSX-like components. Blog content is stored in the database and rendered as MDX.
- **Metadata**: Title, description, canonical, Open Graph, and related information attached to a page.
- **Middleware/proxy**: Request-time code that can inspect or redirect a request before the page is rendered. This project uses `src/proxy.ts` for legacy product IDs.
- **ORM**: Object-relational mapper. Prisma lets TypeScript code query PostgreSQL models.
- **Prerendering/static generation**: Building known pages ahead of a request. `generateStaticParams` supplies known product/category/blog slugs.
- **Prisma schema**: The model and relationship definition used to generate the database client.
- **Query string**: The part after `?` in a URL. Product filters use values such as `?brand=...&isAvailable=true`.
- **Radix primitive**: An accessible low-level UI behavior component that local wrappers style for this application.
- **React Server Component**: A component rendered on the server and able to query server-side data without shipping that query code to the browser.
- **Route group**: A parenthesized Next.js folder such as `(store)` that organizes files without changing the URL.
- **Slug**: A readable URL identifier made from a title, such as `laptop-stands`.
- **Structured data**: Machine-readable page information such as Product or BlogPosting JSON-LD.
- **Tailwind CSS**: A utility-class CSS framework used throughout the JSX.
- **TypeScript**: JavaScript with types and compile-time checking.
- **Vercel**: The documented hosting platform and the provider of the analytics/performance integrations used here.

## 19. Known Limitations and Missing Information

The following findings are important because they distinguish implemented behavior from schema or documentation intent:

1. Transactions are disabled. There is no cart, checkout, payment, order, or customer account workflow.
2. There is no active authentication or authorization implementation.
3. The database schema contains many legacy commerce/auth models that are not used by current pages or API routes.
4. The public API is read-only and unauthenticated.
5. There are no application write endpoints.
6. No test suite or storefront test command is present.
7. No storefront lint script is present, although ESLint configuration files exist.
8. No migration history was found; `db:push` is the defined schema-sync command.
9. `NEXT_PUBLIC_URL` is used by several SEO outputs, while root metadata and site configuration now default to `https://greendeskstudio.dev`.
10. The package identifier remains `crawl-smart-catalogue`, and the seeded demo author email/name remains `team@crawl-smart.example` / `Crawl-Smart Team` to preserve application data and package architecture.
11. The `.env.example` lists auth, SMTP, Cloudinary, and OAuth variables that are not referenced by the inspected application source.
12. The privacy page describes account, shipping, cart, and order information even though those workflows are not implemented in the visible application.
13. Some TypeScript files use loose or inferred types, and `tsconfig.json` has `strict: false` and `strictNullChecks: false`.
14. The database, external analytics, production deployment, and real environment values were not accessed or validated during this analysis.
15. The repository contains `.DS_Store` files and binary assets; these were not analyzed beyond their paths.
16. The project docs mention planned i18n and other future SEO work; those items are not implemented in the inspected application.

## 20. Summary

GreenDeskStudio is a Next.js 16/React 19 storefront prototype backed by PostgreSQL through Prisma. It provides a server-rendered, SEO-oriented catalogue of fictional sustainable desk accessories, plus database-backed MDX buying guides. Users can browse home, product, category, blog, about, contact, and privacy pages; filter and sort products with URL parameters; and view responsive product and guide cards.

The main technologies work together as follows:

- Next.js App Router defines pages, server rendering, metadata, sitemap/robots routes, and read APIs.
- React and Tailwind render the responsive interface.
- Radix/shadcn-style components provide interactive controls.
- Prisma and PostgreSQL supply products, categories, brands, banners, authors, and blogs.
- MDX renders rich guide content.
- JSON-LD, canonical metadata, static parameters, internal links, sitemap, and robots support SEO.
- Vercel Analytics and Speed Insights measure usage/performance.

To study the codebase efficiently, start with:

1. [`apps/storefront/package.json`](apps/storefront/package.json) for scripts and dependencies.
2. [`apps/storefront/src/app/layout.tsx`](apps/storefront/src/app/layout.tsx) and [`apps/storefront/src/app/(store)/layout.tsx`](apps/storefront/src/app/(store)/layout.tsx) for the application shell.
3. [`apps/storefront/src/app/(store)/(routes)/page.tsx`](apps/storefront/src/app/(store)/(routes)/page.tsx) for the home data flow.
4. [`apps/storefront/src/app/(store)/(routes)/products/page.tsx`](apps/storefront/src/app/(store)/(routes)/products/page.tsx) for filtering and pagination.
5. [`apps/storefront/src/app/(store)/(routes)/products/[slug]/page.tsx`](apps/storefront/src/app/(store)/(routes)/products/[slug]/page.tsx) for static product pages and SEO.
6. [`apps/storefront/prisma/schema.prisma`](apps/storefront/prisma/schema.prisma) and [`apps/storefront/prisma/seed.ts`](apps/storefront/prisma/seed.ts) for the data model and demo data.
7. [`apps/storefront/src/lib/prisma.ts`](apps/storefront/src/lib/prisma.ts) for database connectivity.
8. [`apps/storefront/src/components/native/Product.tsx`](apps/storefront/src/components/native/Product.tsx) and [`apps/storefront/src/components/native/BlogCard.tsx`](apps/storefront/src/components/native/BlogCard.tsx) for reusable display components.
9. [`apps/storefront/src/components/seo/json-ld.tsx`](apps/storefront/src/components/seo/json-ld.tsx), [`apps/storefront/src/app/sitemap.ts`](apps/storefront/src/app/sitemap.ts), and [`apps/storefront/src/app/robots.ts`](apps/storefront/src/app/robots.ts) for the SEO layer.
10. [`apps/storefront/Dockerfile`](apps/storefront/Dockerfile), [`apps/storefront/vercel.json`](apps/storefront/vercel.json), and [`.github/workflows/ci.yml`](.github/workflows/ci.yml) for deployment and CI.
