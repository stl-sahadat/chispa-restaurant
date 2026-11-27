# Deployment Guide

Chispa builds as a static Next.js 16 bundle (`out/`) paired with Cloudflare Pages Functions (`/api/*`) and a Workers KV binding for stateful storage.

---

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Verify TypeScript types and build static output
npm run typecheck
npm run build
```

Generated static HTML, JavaScript chunks, CSS, fonts, and media assets are written to `out/`.

---

## Cloudflare Pages Deployment

### 1. Create a Workers KV Namespace
Create a KV namespace named `CHISPA_CMS` in your Cloudflare dashboard or via Wrangler CLI:

```bash
npx wrangler kv namespace create CHISPA_CMS
```

Note the generated namespace ID (`<YOUR_KV_NAMESPACE_ID>`).

### 2. Bind the KV Namespace to Your Pages Project
In **Cloudflare Dashboard -> Workers & Pages -> Your Project -> Settings -> Bindings**:
- Variable name: `CHISPA_CMS`
- Namespace: Select the KV namespace created in Step 1 (`<YOUR_KV_NAMESPACE_ID>`)
- Configure both **Production** and **Preview** environments so all `/api/*` endpoints persist data reliably.

### 3. Build Configuration (Git Integration)
When connecting this repository directly inside Cloudflare Pages:
- **Framework preset**: `Next.js (Static HTML Export)`
- **Build command**: `npm run build`
- **Build output directory**: `out`
- **Node.js version**: `22`

### 4. Direct Upload via Wrangler CLI

```bash
npm run build
npx wrangler pages deploy out --project-name <YOUR_PROJECT_NAME>
```

---

## Post-Deployment Verification

After publishing, confirm the following endpoints respond cleanly:
1. `/` — Storefront loads with fonts and WebP assets.
2. `/menu`, `/catering`, `/visit` — Client and direct static routes resolve with HTTP `200`.
3. `/api/cms` & `/api/crm` — Return valid JSON responses with `Cache-Control: no-store`.
4. `/admin` — Admin CRM renders and persists edits across reloads.
