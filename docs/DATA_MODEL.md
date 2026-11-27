# Data Model & Storage Schema

All storefront copy, menu catalogs, customer orders, catering enquiries, and site analytics are structured around strict TypeScript interfaces shared across the Next.js frontend and Cloudflare Workers runtime.

---

## Persistence Keys

| Store | Key Name | Description |
| --- | --- | --- |
| Workers KV | `site-data` | Serialized `FullSiteData` object overriding `DEFAULT_SITE_DATA` |
| Workers KV | `crm-orders` | Array of up to 200 most recent `CrmOrder` records |
| Workers KV | `crm-enquiries` | Array of up to 200 most recent `CrmEnquiry` records |
| Workers KV | `crm-analytics` | Aggregated `AnalyticsState` telemetry object |
| Browser `localStorage` | `chispa-cms-v2` | Offline / instant-paint mirror of `FullSiteData` |
| Browser `localStorage` | `chispa-crm-v1` | Local mirror of `CrmBundle` when `/api/*` is unavailable |

---

## Entity Definitions

### 1. Storefront Content (`data/site.ts`)
- **`FullSiteData`**:
  - `brand`: Restaurant name, founder credit, SEO title/description, phone/email, address object, Google Maps link, opening hours schedule array, header/footer labels, and artwork URLs.
  - `home`: Hero headlines/badges/photos, `onTheMenuTop`, `onTheMenuBottom`, `dayStages` (4 timeline entries with color hex tokens and dual photos), `bite` poster/video config, `favouritesTitle`, `wallSnaps`, and `endTapeItems`.
  - `menuPage`: Category sections (`tacos`, `platos`, `mesa`, `drinks`), `salsaBarItems`, and `favouriteNames` mapping displayed on Home.
  - `cateringPage`: Event tiers (`CateringPackage[]` with `perGuest`, `minGuests`, `includes`, `tone`), 3-step guide, and FAQs.
  - `visitPage`: Window hero photo, directions button label, location info rows, and busy-hours intro copy.

> **Currency Encoding**: Menu item prices (`price` and `perGuest`) are stored as numeric units multiplied by `100` when rendered through `formatPrice()` in BDT (`৳`). In the CRM Content Editor, inputs accept direct BDT integers and convert automatically.

### 2. Customer Pickup Order (`lib/crm.ts`)

```ts
export interface CrmOrder {
  id: string;
  customerName: string;
  customerPhone: string;
  items: {
    id: string;
    name: string;
    category: string;
    price: number;
    qty: number;
  }[];
  totalBdt: number;
  notes?: string;
  status: 'pending' | 'preparing' | 'ready' | 'completed' | 'cancelled';
  createdAt: string;
}
```

### 3. Catering Enquiry (`lib/crm.ts`)

```ts
export interface CrmEnquiry {
  id: string;
  name: string;
  email: string;
  phone?: string;
  date: string;
  guests: number;
  packageName: string;
  notes?: string;
  status: 'new' | 'contacted' | 'booked';
  createdAt: string;
}
```

### 4. Store Analytics (`lib/crm.ts`)

```ts
export interface AnalyticsState {
  totalVisits: number;
  uniqueVisitorIds: string[];
  pageViews: Record<string, number>;
  dailyVisits: Record<string, number>;
  devices: {
    mobile: number;
    desktop: number;
  };
  productClicks: Record<string, {
    name: string;
    category: string;
    clicks: number;
    lastClickedAt: string;
  }>;
  recentEvents: {
    type: 'visit' | 'click' | 'order' | 'enquiry';
    label: string;
    detail?: string;
    at: string;
  }[];
}
```

---

## Cross-Tab & Hydration Lifecycle

1. Initial SSR/static render uses `DEFAULT_SITE_DATA` for zero layout shift.
2. On client mount, `SiteDataProvider` reads local cache for instant updates, then fetches `GET /api/cms` with `cache: 'no-store'`.
3. Updates saved through `/admin` write to `/api/cms`, update `localStorage`, and broadcast via `BroadcastChannel('chispa-cms-sync')` so open tabs reflect updates without a hard refresh.
