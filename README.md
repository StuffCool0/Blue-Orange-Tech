# Blue Orange Tech — IT Solutions Company Website

A complete, production-ready company website for an IT solutions & technology services
business, built with **Next.js 15 + TypeScript + Tailwind CSS v4**.

- **9 public pages** (Home, About, Services + 6 detail pages, Industries, Projects, Support, Contact, **Products**)
- **Product catalogue with quotation flow** — visitors add products to a quote list and submit one quote request
- **Working contact, support-ticket and quote-request forms** with server-side validation
- **PostgreSQL database** via Prisma ORM, running in Docker for local development
- **Admin dashboard** to review quote requests, enquiries and tickets
- **SEO**: per-page metadata, Open Graph, `sitemap.xml`, `robots.txt`, JSON-LD organization schema
- **Fully responsive** (desktop / tablet / mobile), sticky header with services dropdown, WhatsApp float button

---

## Quick start

**Prerequisite:** [Docker Desktop](https://www.docker.com/products/docker-desktop/) running (it hosts the PostgreSQL database).

```bash
npm install
npm run dev        # auto-starts the DB container if needed → http://localhost:3000
```

Useful database commands:

```bash
npm run db:up      # start the PostgreSQL container
npm run db:down    # stop it
npm run db:push    # apply prisma/schema.prisma changes to the database
npm run db:studio  # browse the data in Prisma Studio
```

Production:

```bash
npm run build
npm start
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

## Database — PostgreSQL via Prisma

Submissions are stored in **PostgreSQL** (official `postgres:17-alpine` container via
`docker-compose.yml`) through **Prisma**. The schema — `Enquiry`, `Ticket`, `Quote`
models — lives in `prisma/schema.prisma`; tables are `enquiries`, `tickets`, `quotes`.

All database access is isolated in one module — `src/lib/store.ts` — so the API routes
and admin dashboard don't touch Prisma directly:

```
POST /api/contact   → validate → src/lib/store.ts → enquiries table
POST /api/support   → validate → src/lib/store.ts → tickets table
POST /api/quote     → validate → src/lib/store.ts → quotes table
POST /api/admin/login → cookie session (src/lib/admin-auth.ts)
```

Connection details come from `DATABASE_URL` in `.env`:

```
DATABASE_URL="postgresql://technova:technova@127.0.0.1:5434/technova_it"
```

> **Port note:** this machine already runs a PostgreSQL service on 5432 and another
> container on 5433, so the project's container maps to host port **5434**. Change the
> port in `docker-compose.yml` + `.env` if those conflicts ever disappear. Use
> `127.0.0.1`, not `localhost` (the Docker IPv6 proxy is unreliable on this host).

**Switching to a managed Postgres in production** (Neon, Supabase, RDS…): change
`DATABASE_URL` and run `npm run db:push` — no code changes needed.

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
| Backend    | Next.js API routes (Node runtime)              | —                                  |
| Database   | PostgreSQL 17 (Docker) + Prisma ORM            | Managed Postgres (Neon/Supabase/RDS) |
| Auth       | Signed-cookie demo (`src/lib/admin-auth.ts`)   | Auth.js with roles                 |
| Email      | none yet                                       | Resend / SMTP on form submission   |
| Storage    | none yet                                       | Cloudinary / S3 for case-study media |
| Hosting    | runs anywhere Node + Docker run                | Vercel or your cloud               |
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
├── lib/                        # store.ts (Prisma data access), admin-auth.ts
├── types.ts
prisma/schema.prisma            # DB models: Enquiry, Ticket, Quote
docker-compose.yml              # local PostgreSQL container (port 5434)
scripts/ensure-db.mjs           # auto-starts the DB before dev/start
```

---

## Roadmap to production

1. **Managed database** — point `DATABASE_URL` at Neon/Supabase/RDS, run
   `npm run db:push`, and drop the local Docker container.
2. **Email notifications** — send enquiry/ticket alerts with Resend or SMTP inside the
   two API routes.
3. **Auth** — swap `admin-auth.ts` for Auth.js; add roles (admin/editor) and content
   management for services/projects.
4. **Analytics** — add GA4 or Plausible to `src/app/layout.tsx`.
5. **Deploy** — push to GitHub, import to Vercel; set `DATABASE_URL`,
   `ADMIN_PASSWORD`, `NEXT_PUBLIC_SITE_URL`, `COOKIE_SECURE=true` in project env vars.
6. **Content** — replace sample testimonials, case studies, stats, the product
   catalogue and the placeholder phone/email/address in `src/config/site.ts`.
