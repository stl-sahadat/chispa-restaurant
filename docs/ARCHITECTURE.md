# Architecture Overview

Chispa combines a high-frame-rate editorial restaurant storefront with an integrated e-commerce CRM and content studio, built on Next.js 16 App Router (`output: 'export'`) and hosted on Cloudflare Pages with edge API functions.

---

## System Topology

```mermaid
flowchart LR
  Visitor["Browser Client"] -->|"Static Pages / Media"| EdgeAssets["Cloudflare Pages Static Edge"]
  Visitor -->|"Analytics / Orders / Enquiries"| EdgeWorker["Pages Functions (_worker.js)"]
  Admin["Admin CRM (/admin)"] -->|"Content Updates & Status Mutations"| EdgeWorker
  EdgeWorker <-->|"Read / Write JSON State"| KV["Cloudflare Workers KV"]
  Visitor <-.->|"Instant Cache + Cross-Tab Sync"| LocalSync["localStorage + BroadcastChannel"]
```

---

## Frontend Subsystems

### 1. Application Shell (`components/AppShell.tsx`)
`AppShell` inspects the active route via `usePathname()`:
- **Public Routes (`/`, `/menu`, `/catering`, `/visit`)**: Mounts `AnalyticsTracker`, `ScrollFix`, `Loader`, `PageTransition`, `StickerCursor`, `CookieNotice`, `OrderModal`, `SiteHeader`, `EndTape`, and `Footer` inside `SiteDataProvider`.
- **Admin Route (`/admin`)**: Isolates the public chrome and renders `AdminStudio` on a dedicated `#fff8ee` canvas wrapped in `SiteDataProvider`.

### 2. Editorial Storefront & Animation Pipeline
- **Design System (`app/globals.css`)**: Self-hosted `Shrikhand` display type and `Bricolage Grotesque` UI sans configured via Tailwind CSS v4 `@theme` tokens (`--color-masa`, `--color-tinta`, `--color-rosa`, `--color-maiz`, `--color-verde`, `--color-chile`).
- **Scroll Choreography**:
  - `Day`: 420vh sticky showcase transitioning background, ink, and pill tones across four service stages.
  - `Bite`: Sticky 200svh clip-path frame expansion synced to scroll progress.
  - `Favourites`: Horizontal scroll strip with dynamic card rotation and hover micro-interactions.
  - `Wall`: Draggable Polaroid card deck using Framer Motion spring constraints.
- **Live Store Logic**:
  - `OpenSticker` evaluates real-time store opening hours using configured timezone windows.
  - `OrderModal` intercepts any `#order` trigger globally, calculates BDT (`৳`) subtotals with 5% VAT, tracks dish additions, and submits orders to `/api/orders`.

### 3. CRM & Operations Studio (`components/AdminStudio.tsx`)
- **Slide-Over Navigation Drawer**: A top-right drawer trigger opens the section menu (`Dashboard`, `Orders`, `Products & Clicks`, `Customers & Catering`, `Visitor Analytics`, `Edit Website`, `Number Passcode`).
- **Live Telemetry Aggregation**: Merges page visit counts, unique visitor IDs, device breakdown, product click counts, and pickup order totals directly inside `CrmViews`.
- **Dynamic Website Editor (`SiteContentEditor`)**: Edits restaurant metadata, menu items, pricing, dietary badges, timelines, catering tiers, and custom images compressed to WebP on the client before saving.

---

## Edge API Layer (`functions/api/`)

All dynamic operations execute inside stateless Cloudflare Pages endpoints:

| Endpoint | Methods | Responsibility |
| --- | --- | --- |
| `/api/cms` | `GET`, `PUT`, `DELETE` | Load, persist, and reset the site content snapshot |
| `/api/crm` | `GET` | Aggregate pickup orders, catering enquiries, and traffic telemetry |
| `/api/orders` | `POST`, `PATCH` | Record customer pickup orders and update kitchen statuses |
| `/api/enquiries` | `POST`, `PATCH` | Store event catering requests and update booking status |
| `/api/analytics` | `POST` | Record public route visits, device type, and dish click counters |
| `/api/auth` | `POST` | Verify or update administrative access requests server-side |

When running purely on a local static server without Cloudflare Functions, `SiteDataProvider` and `lib/crm.ts` fall back to browser `localStorage` and `BroadcastChannel` synchronization so local UI edits remain testable offline.

---

## Technology Stack Matrix

| Layer | Technology | Version |
| --- | --- | --- |
| Framework | Next.js (App Router + Static Export) | `^16.4.6` |
| UI Runtime | React / React DOM | `^19.3.1` |
| Language | TypeScript | `^7.0.2` |
| Styling | Tailwind CSS v4 (`@tailwindcss/postcss`) | `^4.3.5` |
| Animation | Framer Motion | `^14.14.0` |
| Icons | Lucide React | `^1.79.0` |
| Edge Runtime | Cloudflare Pages + Workers KV | Cloud Edge |
