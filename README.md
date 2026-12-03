# Blue Orange Tech — IT Solutions Company Website

A complete, production-ready company website for an IT solutions & technology services
business, built with **Next.js 15 + TypeScript + Tailwind CSS v4**.

- **9 public pages** (Home, About, Services + 6 detail pages, Industries, Projects, Support, Contact, **Products**)
- **Product catalogue with quotation flow** — visitors add products to a quote list and submit one quote request
- **Working contact, support-ticket and quote-request forms** with server-side validation
- **Cloudflare D1 (SQLite) database** for form submissions, deployed with the Worker
- **Admin dashboard** to review quote requests, enquiries and tickets
- **SEO**: per-page metadata, Open Graph, `sitemap.xml`, `robots.txt`, JSON-LD organization schema
- **Fully responsive** (desktop / tablet / mobile), sticky header with services dropdown, WhatsApp float button

---

## Quick start

**Prerequisite:** [Node.js](https://nodejs.org/) 20+.

```bash
npm install
npm run dev        # http://localhost:3000 (D1 bindings via initOpenNextCloudflareForDev)
```

Useful database command (after authenticating Wrangler):

```bash
npm run db:init    # apply db/schema.sql to the remote D1 database
```

Production:

```bash
npm run deploy     # build + deploy the Worker to Cloudflare
```

### Admin dashboard

- URL: `/admin` (redirects to `/admin/login` when signed out)
- Default password: `technova-admin`
- Change it by copying `.env.example` to `.env` and setting `ADMIN_PASSWORD`

> The admin dashboard is a minimal demo (8-hour signed cookie). Replace with Auth.js +
> role-based access before real production use (see roadmap below).

---

## Rebranding — edit ONE file

All branding and content live in **`src/config/site.ts`**:

| What                    | Where in `site.ts`                        |
| ----------------------- | ----------------------------------------- |
| Company name / tagline  | `site.name`, `site.tagline`, `site.legalName` |
| Phone / email / address | `site.contact`                            |
| WhatsApp number         | `site.contact.whatsapp` (digits, intl format) |
| Services & features     | `services[]`                              |
| **Products catalogue**  | `products[]` + `productCategories[]`      |
| Industries, projects, plans, FAQs, testimonials, stats | `industries[]`, `projects[]`, `supportPlans[]`, `faqs[]`, `testimonials[]`, `stats[]` |

Also update:

- `src/app/icon.svg` — the favicon / logo mark (a "T" built from network nodes)
- `src/components/ui.tsx` → `Logo` — the wordmark text
- Colors — the design tokens in `src/app/globals.css` (`--color-navy-*`, `--color-brand-*`)

> **Note:** phone, email, address, stats, testimonials and case studies are
> **placeholders/sample content** — replace them with your real details before launch.

---

## Database — Cloudflare D1

Submissions are stored in **Cloudflare D1** (SQLite), accessed by the Worker through the
`DB` binding declared in `wrangler.jsonc`. Tables — `enquiries`, `tickets`, `quotes` —
are defined in `db/schema.sql`.

All database access is isolated in one module — `src/lib/store.ts` — so the API routes
and admin dashboard never talk to D1 directly:

```
POST /api/contact   → validate → src/lib/store.ts → enquiries table
POST /api/support   → validate → src/lib/store.ts → tickets table
POST /api/quote     → validate → src/lib/store.ts → quotes table
POST /api/admin/login → cookie session (src/lib/admin-auth.ts)
```

Apply the schema to an environment with:

```bash
npm run db:init
```

`initOpenNextCloudflareForDev()` in `next.config.ts` exposes the same D1 binding to
`next dev`. The database is created in the Cloudflare dashboard (Storage & databases →
D1) and its id is stored in `wrangler.jsonc`.

### How the quotation flow works

1. Visitor browses `/products` (catalogue in `src/config/site.ts` → `products[]`)
   and taps **Add to Quote** — items are kept in `localStorage`
   (`src/components/site/quote-cart.tsx`).
2. A badge appears in the header and a floating **Request quotation** pill leads
   to `/quote`.
3. The visitor submits their details; product items are re-validated against the
   catalogue server-side, stored, and shown in the admin dashboard.
   Forms include a honeypot field for basic spam protection.

---

## Architecture

| Layer      | This project                                   | Production upgrade path            |
| ---------- | ---------------------------------------------- | ---------------------------------- |
| Frontend   | Next.js 15 (App Router) + React 19 + TypeScript | —                                  |
| Styling    | Tailwind CSS v4 (design tokens in `globals.css`) | —                                 |
| Icons      | lucide-react                                   | —                                  |
| Backend    | Next.js API routes (Cloudflare Workers)        | —                                  |
| Database   | Cloudflare D1 (SQLite)                         | Managed Postgres if you outgrow D1 |
| Auth       | Signed-cookie demo (`src/lib/admin-auth.ts`)   | Auth.js with roles                 |
| Email      | none yet                                       | Resend / SMTP on form submission   |
| Storage    | none yet                                       | Cloudinary / S3 for case-study media |
| Hosting    | Cloudflare Workers (OpenNext)                  | —                                  |
| Analytics  | none yet                                       | GA4 / Plausible snippet in layout  |

### Project layout

```
src/
├── app/
│   ├── page.tsx                # Home
│   ├── about/                  # About Us
│   ├── services/               # Services index
│   │   └── [slug]/             # 6 service detail pages (SSG)
│   ├── industries/             # Industries served
│   ├── projects/               # Portfolio / case studies
│   ├── products/               # Product catalogue + add-to-quote
│   ├── quote/                  # Quote list + quotation request form
│   ├── support/                # Support plans + ticket form + FAQ
│   ├── contact/                # Contact form + details
│   ├── admin/                  # Dashboard (auth-gated) + login
│   ├── api/                    # contact, support, quote, admin login/logout
│   ├── sitemap.ts, robots.ts, icon.svg, not-found.tsx
├── components/
│   ├── ui.tsx                  # buttons, cards, section heading, logo
│   ├── icon.tsx                # string → lucide icon map (used by config data)
│   └── site/                   # header, footer, hero, forms, FAQ, CTA band…
├── config/site.ts              # ★ ALL branding + content lives here
├── lib/                        # store.ts (D1 data access), admin-auth.ts
├── types.ts
db/schema.sql                   # D1 tables: enquiries, tickets, quotes
wrangler.jsonc                  # Worker config, D1 binding, custom domain
```

---

## Roadmap to production

1. **Database** — the site ships on Cloudflare D1. If you outgrow it, move the three
   tables to Postgres and update `src/lib/store.ts` (only that module touches storage).
2. **Email notifications** — send enquiry/ticket alerts with Resend or SMTP inside the
   two API routes.
3. **Auth** — swap `admin-auth.ts` for Auth.js; add roles (admin/editor) and content
   management for services/projects.
4. **Analytics** — add GA4 or Plausible to `src/app/layout.tsx`.
5. **Deploy** — push to GitHub; Cloudflare Workers Builds deploys on every push to
   `main`. Set `ADMIN_PASSWORD` as a Worker secret and keep `COOKIE_SECURE=true`.
6. **Content** — replace sample testimonials, case studies, stats, the product
   catalogue and the placeholder phone/email/address in `src/config/site.ts`.
