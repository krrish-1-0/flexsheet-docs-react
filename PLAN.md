# Phase 3: Plan — FlexSheet Docs (`flexsheet-docs-react`)

**Date:** 2027-01-02  
**Branch Strategy:** Backup on `backup-before-redesign`, build on `redesign-2027`.

## 1. Visual Identity & Design System Redesign
Full visual shift to **Editorial Forest-Spruce & Warm Linen Paper** (Light) / **Deep Pine-Obsidian & Mint-Emerald** (Dark):
- **Light Mode:** `--fs-canvas: #f5f4ef`, `--fs-chrome: #faf9f5`, `--fs-surface: #ffffff`, `--fs-border: #dcd9ce`, `--fs-ink: #141916`, `--fs-muted: #4c5650`, `--fs-accent: #166534`, `--fs-accent-hover: #14532d`, `--fs-accent-contrast: #ffffff`.
- **Dark Mode:** `--fs-canvas: #0b0f0d`, `--fs-chrome: #111714`, `--fs-surface: #0e1411`, `--fs-elevated: #161f1b`, `--fs-border: #222c27`, `--fs-ink: #ecf2ee`, `--fs-muted: #93a39b`, `--fs-accent: #34d399`, `--fs-accent-hover: #6ee7b7`, `--fs-accent-contrast: #06130e`.
- **Logo (`public/logo.svg`):** Updated to match the new British Racing Forest Green + Crisp Ledger Grid mark.
- **No decorative gradients or blur clutter:** Razor-sharp 1px ledger borders, `tabular-nums`, crisp focus rings.

## 2. Prioritized Improvements
1. **Full Visual System & Logo Redesign (`src/index.css`, `public/logo.svg`):** Distinct Forest-Spruce & Warm Linen editorial ledger aesthetic with WCAG AAA primary contrast.
2. **Non-Blocking Fonts & Build Optimization (`index.html`, `vite.config.js`):** Async `display=optional` Google Fonts + `react` vendor chunk split.
3. **SEO, Open Graph & Security (`index.html`, `public/robots.txt`, `public/sitemap.xml`, `public/og-card.svg`, `vercel.json`):** Fix missing `robots.txt`/`sitemap.xml`/`og:image`/`canonical`, harden security headers + immutable `/assets/*` cache.
4. **Accessibility Audit & Fixes (`src/App.jsx`):** Ensure every icon-only toolbar button has an explicit `aria-label` (matching any `title`), ensure `<main>` landmark & Return to Profiles Hub link are present, and verify WCAG AA contrast.

## 3. Data & Feature Preservation Guarantee
- **Zero changes** to `localStorage` keys (`flexsheet_docs_workbook_v2`, `flexsheet_docs_dark_mode_v1`, `flexsheet_docs_prefs_v1`), `BroadcastChannel('flexsheet_docs_live_sync_v1')`, `/api/share` Vite plugin/API, formula engine, nested cell docs, CSV/JSON/HTML/Markdown export & import, or undo/redo history.
