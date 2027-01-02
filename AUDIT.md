# Phase 1: Audit — FlexSheet Docs (`flexsheet-docs-react`)

**Date:** 2027-01-02  
**Audited URL:** `http://127.0.0.1:4187/`  
**Baseline Screenshots:** `_audit/before/mobile-360.png`, `_audit/before/tablet-768.png`, `_audit/before/desktop-1440.png`

## 1. Tech Stack & Bundle (Before)
- **Framework:** React `18.3.1` + Vite `6.0.0` + Tailwind CSS `3.4.17` + `lucide-react` `^0.460.0`.
- **Production Bundle:** `dist/index.html` (`1.74 kB`), `dist/assets/index-*.css` (`26.90 kB`), `dist/assets/index-*.js` (`271.09 kB` / `78.65 kB` gzip).

## 2. Complete Feature, Storage & API Inventory (Must Preserve 100%)
- **Storage & Sync (DO NOT ALTER):**
  - `localStorage`: `flexsheet_docs_workbook_v2`, `flexsheet_docs_dark_mode_v1`, `flexsheet_docs_prefs_v1`
  - `BroadcastChannel('flexsheet_docs_live_sync_v1')`
  - Share API middleware (`/api/share` GET/POST/PUT in `vite.config.js` + base64url share codes)
- **Core Features:** Auto-expanding spreadsheet grid with formula evaluation (`SUM`, `AVERAGE`, `COUNT`, `MIN`, `MAX`, etc.), cell formatting (bold, italic, underline, strikethrough, alignment, text/fill color, currency/percent/number formats), nested cell rich docs, standalone Doc sheets with block editor (H1, H2, checklist, quote, code, divider), Undo/Redo, Find & Replace, Column/Row insert/delete/sort, Dark/Light theme toggle, CSV/JSON/HTML/Markdown export & import, Print view, Share modal, Return to Profiles Hub link (`https://my-website-profiles.vercel.app`).

## 3. Baseline Lighthouse Scores & Core Web Vitals
| Category / Metric | Baseline | Target | Status |
|---|---|---|---|
| Performance | **75** | 90+ | **FAIL** |
| Accessibility | **100** | 95+ | Pass |
| Best Practices | **100** | 95+ | Pass |
| SEO | **92** | 95+ | **FAIL (`robots-txt`)** |
| FCP | `1.5 s` | < 1.8 s | Pass |
| LCP | **`2.8 s`** | < 2.5 s | **FAIL** |
| TBT | **`890 ms`** | < 200 ms | **FAIL** |
| CLS | `0` | < 0.1 | Pass |
| Console Errors | `0` | `0` | Pass |

## 4. Defects Identified
1. **Render-Blocking Fonts & LCP (`2.8 s`):** Synchronous Google Fonts stylesheet in `<head>` blocks first paint (`render-blocking-insight` fail).
2. **SEO Failure (`92`):** Missing `public/robots.txt`, `public/sitemap.xml`, `canonical`, `og:image`, `twitter:image`, and `mobile-web-app-capable`.
3. **Visual Overlap with `kaptan-workspace-os`:** Uses cool gray + teal (`#0f766e`), needing a full distinct visual identity (**Editorial Forest-Spruce & Warm Linen Paper**).
4. **Security & Cache Headers (`vercel.json`):** Missing HSTS, `Permissions-Policy`, immutable `/assets/*` caching, and static-file exclusion in SPA rewrite.
5. **Accessibility Polish:** 4 buttons in `src/App.jsx` have `title=` without explicit `aria-label=`.
