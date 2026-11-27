![Chispa Storefront Preview](https://raw.githubusercontent.com/stl-sahadat/chispa-restaurant/main/assets/chispa-storefront-preview.png)

# Chispa — Craft Taqueria Storefront & E-Commerce CRM

Modern editorial restaurant web application paired with a full-stack e-commerce analytics and store management CRM. Built with Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, Framer Motion, and Cloudflare Pages Functions + Workers KV.

- **Live Storefront:** https://chispa-restaurant.pages.dev
- **CRM & Content Studio:** https://chispa-restaurant.pages.dev/admin
- **Menu Showcase:** https://chispa-restaurant.pages.dev/menu
- **Catering & Events:** https://chispa-restaurant.pages.dev/catering
- **Visit & Hours:** https://chispa-restaurant.pages.dev/visit

![Chispa CRM Dashboard Preview](https://raw.githubusercontent.com/stl-sahadat/chispa-restaurant/main/assets/chispa-crm-preview.png)

---

## Key Capabilities

- **Editorial Restaurant Experience**: Sticky 420vh kitchen timeline (`Day`), scroll-expanding video mask (`Bite`), horizontal taco carousel (`Favourites`), draggable Polaroid wall (`Wall`), organic SVG wave transitions, and real-time timezone open status (`OpenSticker`).
- **Interactive Menu & Pickup Ordering**: Category scroll navigation (`MenuNav`), interactive taco highlight board (`TacoBoard`), dietary & spice heat indicators, and a full cart-based pickup checkout modal (`OrderModal`) priced in Bangladeshi Taka (`৳`) with VAT calculation.
- **E-Commerce Analytics & Store CRM (`/admin`)**:
  - **Dashboard Overview**: Live metrics for total website visits, unique visitors, product clicks, active pickup orders, and Taka revenue.
  - **Order Management**: Real-time incoming order feed with customer contacts, itemized baskets, and kitchen status updates (`Pending`, `Preparing`, `Ready`, `Completed`, `Cancelled`).
  - **Product Click & Sales Tracking**: Identifies the most-clicked menu items and top-selling dishes by units sold and total sales revenue.
  - **Customer & Catering CRM**: Aggregates repeat pickup customers and manages event catering requests (`/catering`).
  - **Website Content Editor**: Right-side drawer editor to customize restaurant copy, hours, dish pricing, gallery or compressed WebP image uploads, and JSON backups.
- **Zero-Cold-Start Edge Hosting**: Static Next.js export (`output: 'export'`) deployed to Cloudflare Pages with lightweight Pages Functions (`_worker.js`) backed by Workers KV.

---

## Quick Start

Install dependencies and run the development server locally (requires Node.js 20+):

```sh
git clone https://github.com/stl-sahadat/chispa-restaurant.git
cd chispa-restaurant
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

To run TypeScript verification and produce the production static bundle (`out/`):

```sh
npm run typecheck
npm run build
```

---

## Repository Structure

```text
├── .github/                  # Issue forms, PR template, and CI workflow
│   ├── ISSUE_TEMPLATE/
│   └── workflows/
├── app/                      # Next.js App Router pages & Tailwind v4 globals
│   ├── admin/                # /admin CRM & Content Studio route
│   ├── catering/             # /catering packages & event enquiry route
│   ├── menu/                 # /menu full catalog & Salsa Bar route
│   └── visit/                # /visit hours, location & busy chart route
├── assets/                   # Repository showcase screenshots
├── components/               # Reusable UI, motion sections, and CRM views
│   ├── admin/                # SpotlightCard, ImageField, CRM views, Editor
│   ├── AppShell.tsx          # Route-isolated public & admin layout shell
│   ├── AnalyticsTracker.tsx  # Real-time public visit & click reporter
│   ├── OrderModal.tsx        # Pickup cart drawer & order submission
│   └── SiteDataProvider.tsx  # CMS hydration & cross-tab sync provider
├── data/                     # Strongly typed default menu, hours & site data
├── docs/                     # Modular engineering documentation
├── functions/api/            # Cloudflare Pages serverless API endpoints
├── lib/                      # Class helpers & CRM telemetry client
└── public/                   # Fonts (WOFF2), WebP photography, and media
```

---

## Documentation

- [Architecture Overview](docs/ARCHITECTURE.md) — Component isolation, animation pipeline, edge API routing, and tech stack matrix
- [Data Model & Storage Schema](docs/DATA_MODEL.md) — TypeScript entities, Workers KV keys, and client synchronization lifecycle
- [Deployment Guide](docs/DEPLOYMENT_GUIDE.md) — Static export build settings and Cloudflare Pages + KV binding setup
- [Contributing Guide](CONTRIBUTING.md) — Setup workflow, pull request checklist, and code conventions

---

## Architecture Highlights

- **Frontend Stack**: Next.js `16.4.6` (App Router with `output: 'export'`), React `19.3.1`, TypeScript, Tailwind CSS v4, Framer Motion, and Lucide React.
- **Typography**: Self-hosted `Shrikhand` (display) and `Bricolage Grotesque` (UI/body).
- **Edge API Endpoints (`functions/api/`)**:
  - `GET/PUT/DELETE /api/cms` — Dynamic website content persistence
  - `GET /api/crm` — Aggregated orders, enquiries, and visitor telemetry
  - `POST/PATCH /api/orders` & `/api/enquiries` — Customer checkout & catering requests
  - `POST /api/analytics` — Page views, device distribution, and dish click counters

---

## Contributing

Contributions, bug reports, and feature proposals are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) and our [Code of Conduct](CODE_OF_CONDUCT.md) before opening a pull request.

---

## License

This project is open source and licensed under the [MIT License](LICENSE.md).
