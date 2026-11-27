# Changelog

All notable changes to the Chispa Taqueria storefront and CRM platform are documented in this file.

## [1.2.0] - 2026-11-26

### Added
- E-Commerce & Store Operations CRM dashboard at `/admin` with right-side slide-over navigation drawer.
- Real-time website analytics telemetry tracking page visits (`/`, `/menu`, `/catering`, `/visit`), unique visitors, device split, and dish click popularity.
- Live pickup order persistence (`/api/orders`) and catering enquiry management (`/api/enquiries`) backed by Cloudflare Workers KV with local fallback support.
- Product performance table aggregating clicks, sold units, and BDT (`৳`) revenue per menu item.
- Integrated website content editor inside the CRM (`SiteContentEditor`) for brand metadata, opening hours, dishes, catering tiers, and WebP image uploads.

### Changed
- Standardized currency display in Bangladeshi Taka (`৳`) across menu cards, checkout totals, and CRM analytics.
- Refined responsive spacing across mobile viewports (`390x844`) for order filter pills, `TacoBoard` highlights, and `/visit` layout charts.

## [1.1.0] - 2026-11-26

### Added
- Static export configuration (`output: 'export'`) for zero-cold-start edge hosting on Cloudflare Pages.
- Interactive pickup order checkout modal (`OrderModal`) triggered cleanly from any `#order` link.

## [1.0.0] - 2026-11-25

### Added
- Initial storefront built with Next.js 16 App Router, TypeScript, Tailwind CSS v4, and Framer Motion.
- Editorial sections: `Hero`, `OnTheMenu`, `Day` (420vh sticky timeline), `Bite` (expanding clip-path mask), `Favourites`, `Wall` (draggable Polaroid cards), `EndTape`, and `Footer`.
- Dedicated routes for `/menu`, `/catering`, and `/visit` including interactive `BusyChart` and live timezone `OpenSticker`.
