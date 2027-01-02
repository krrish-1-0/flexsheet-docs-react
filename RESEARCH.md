# Phase 2: Research — FlexSheet Docs (`flexsheet-docs-react`)

**Date:** 2027-01-02  
**Category:** Deep Productivity Tools — Auto-Expanding Spreadsheet & Rich Document Workspace

## 1. Domain UX & Accessibility Best Practices
- **Data-Dense Clarity & Visual Restraint:** Enterprise and spreadsheet web apps succeed when decorative chrome never competes with cells and formulas. One clear primary action per bar, crisp hairline gridlines, `tabular-nums` alignment, and predictable keyboard navigation reduce cognitive load during long sessions.  
  *Sources:* [AcmeMinds — UI/UX Design Best Practices Guide 2026](https://www.acmeminds.com/blogs/ui-ux-design-best-practices-for-enterprise-software-in-2026/), [EasyWork Solutions — UI/UX Best Practices for Web Apps (2026)](https://easyworksolutions.com/blog/ui-ux-best-practices-web-apps/)
- **Accessible Controls & Contrast:** Every toolbar icon button requires an explicit `aria-label`, visible focus ring, and WCAG AA contrast (`>= 4.5:1` for text, `>= 3:1` for UI borders and indicators) across both light and dark modes, never relying on color alone for status.  
  *Sources:* [Innowink — UI/UX Accessibility Best Practices for 2026](https://innowinkagency.com/blog/ui-ux-accessibility-best-practices-2026), [EqualWeb — Accessible Navigation Design Best Practices](https://www.equalweb.com/blog/accessible-navigation-design-best-practices-for-2025/)

## 2. Visual Identity Direction (Full Redesign)
Per `design-contract.md` (**Deep Productivity Tools** — distinct per-site identity):
- The current FlexSheet theme uses cool gray (`#f6f7f9`) + teal (`#0f766e`), overlapping visually with `kaptan-workspace-os`.
- **New Signature Identity — Editorial Forest-Spruce & Warm Linen Paper (Light) / Deep Pine-Obsidian & Mint-Emerald (Dark):**
  - **Light Mode (Default):** Warm Archival Linen Canvas (`#f5f4ef`), Pure Crisp Paper Sheet (`#ffffff`), Subtle Warm Ledger Borders (`#dcd9ce`), Deep Forest-Ink (`#141916`), Muted Olive-Slate (`#4c5650`, > 7.2:1 contrast), Signature **British Racing Forest Green** (`#166534` / hover `#14532d`, > 7.1:1 WCAG AAA contrast with `#ffffff`).
  - **Dark Mode (`html.dark`):** Deep Pine-Carbon (`#0b0f0d`), Elevated Slate-Pine (`#131916`), Crisp Hairlines (`#222c27`), Bright Mint-Emerald Accent (`#34d399` / hover `#6ee7b7` with `#07130e` ink, > 10:1 AAA contrast).

## 3. Performance, SEO & Security Upgrades
- Non-blocking Google Fonts (`Inter`, `JetBrains Mono` with `display=optional` and async `media="print"` swap) to eliminate render-blocking requests and guarantee `CLS = 0`.
- Explicit `canonical`, `og:image` (`og-card.svg`), `twitter:image`, `mobile-web-app-capable`, `public/robots.txt`, and `public/sitemap.xml` so SEO reaches `100`.
- Hardened `vercel.json` with HSTS (`max-age=63072000; includeSubDomains; preload`), `Permissions-Policy`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, immutable caching on `/assets/*`, and clean SPA rewrite skipping static files.
