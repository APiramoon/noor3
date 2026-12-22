# Noor Energy Corporate — Solar EPC Engineering Platform

Bilingual (Persian `fa` primary RTL + English `en` secondary LTR) corporate engineering site for **Noor Energy Corporate (نور انرژی)** — utility-scale & commercial solar power plant EPC, piling, upper-structure assembly, civil works, O&M rapid response, and equipment/personnel provisioning.

Inspired by the section cadence and authority of utility solar EPC portals, rebuilt in a disciplined Swiss-industrial editorial aesthetic with crisp hairline borders, tabular MWp engineering metrics, self-hosted fonts, and full light/dark theming.

## Key Architectural Decisions & Assumptions

- **Default Locale**: Persian (`fa`, `dir="rtl"`) at `/`. Explicit routes `/fa` and `/en` are also supported; locale preference persists via both the `noor_locale` cookie and `localStorage`. `src/middleware.ts` sets `x-noor-locale` on incoming requests so the initial SSR HTML arrives with the correct `lang` and `dir` attributes.
- **Theme System**: Light (`#F6F5F0` warm architectural alabaster) and Dark (`#0B0E11` basalt obsidian) managed by `next-themes` (`attribute="data-theme"`), honoring OS preference with a zero-flash inline `<head>` script and explicit header toggle.
- **Self-Hosted Typography (Zero External Font CDN)**:
  - Persian (`fa`, RTL): Prioritizes **IRANSansX** (`"IRANSansX", "IRANSansXFaNum"`) with self-hosted `@fontsource/ibm-plex-sans-arabic` and `@fontsource/noto-naskh-arabic` as open-source fallbacks. IRANSansX is a commercial typeface (FontIran) and is **not** bundled without a license; see [Enabling Licensed IRANSansX](#enabling-licensed-iransansx) below.
  - English (`en`, LTR): `@fontsource/ibm-plex-sans` paired with `@fontsource/jetbrains-mono` for project codes, MWp tags, tolerances, and coordinates.
  - All numeric telemetry and engineering specifications use `tabular-nums`.
- **Single Accent System**: Solar Amber (`#D97706` light / `#F59E0B` dark) reserved for primary CTAs, active filters, schematic focal paths, and telemetry indicators.
- **Strict Typed i18n**: All UI chrome, navigation, filters, tables, forms, SEO metadata, and placeholder copy live in `src/i18n/fa.ts` and `src/i18n/en.ts` adhering to `src/i18n/types.ts`.
- **Placeholder Data & Mock Inquiry Endpoint**: Corporate metrics, regional breakdowns, fleet inventory, projects, certificates, and contact details are structured engineering placeholders in `src/data/placeholders.ts` and the i18n dictionaries. Set `NEXT_PUBLIC_SHOW_PLACEHOLDER_BADGE=true` to display the subtle placeholder indicator badge. Form submissions validate with Zod on both client and server (`POST /api/inquiry`) and return a structured confirmation reference ID (`NR-RFQ-YYYYMMDD-XXXX`). Wire `/api/inquiry` to your SMTP relay or CRM in production.
- **Image Assets**: Bespoke architectural solar photography is stored under `public/images/` alongside the reference engineering schematic (`schematic-layout.svg`). Because `images.unoptimized: true` is configured in `next.config.ts`, containers require no sharp runtime dependency on Alpine Linux.

## Dropping In the Final Noor Energy Logo (Zero CLS)

`src/components/BrandLogo.tsx` reads from `src/config/brand.ts` and locks its slot height (`36px`) and mark/wordmark widths with `shrink-0` so swapping in brand artwork causes zero header or footer layout shift.

1. Place your assets in `public/images/`:
   - `public/images/noor-logo-light.svg` (or `.png`) — displayed in light mode
   - `public/images/noor-logo-dark.svg` (or `.png`) — displayed in dark mode
2. Configure environment variables (or edit `src/config/brand.ts` directly):

```env
NEXT_PUBLIC_BRAND_LOGO_LIGHT=/images/noor-logo-light.svg
NEXT_PUBLIC_BRAND_LOGO_DARK=/images/noor-logo-dark.svg
```

Until those values are provided, `BrandLogo` renders a minimal geometric sun-aperture mark and bilingual wordmark lockup.

## Enabling Licensed IRANSansX

Because **IRANSansX** is a proprietary FontIran typeface, licensed font files are not committed to this repository. The CSS stack (`--font-fa` / `--font-fa-quote`) already prioritizes `"IRANSansX"`, and `src/app/layout.tsx` auto-loads `/fonts/iransansx/iransansx.css` when present (avoiding 404s until you add your files).

1. Place your licensed WOFF2 files in `public/fonts/iransansx/`:
   - `IRANSansX-Regular.woff2` (400)
   - `IRANSansX-Medium.woff2` (500)
   - `IRANSansX-DemiBold.woff2` (600)
   - `IRANSansX-Bold.woff2` (700)
2. Copy the stylesheet template:

```bash
cp public/fonts/iransansx/iransansx.css.example public/fonts/iransansx/iransansx.css
```

Rebuild/restart the server (or mount `public/fonts/iransansx` into the container) to serve IRANSansX immediately with zero source changes.

## Local Development

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000` (Persian RTL default), `http://localhost:3000/fa`, or `http://localhost:3000/en`.

## Verification Commands

```bash
npm run typecheck   # tsc --noEmit
npm run lint        # eslint .
npm run build       # next build (standalone output)
```

## VM Deployment (Docker Compose + Nginx)

Build and start the production container:

```bash
cp .env.example .env
# Edit .env (set NEXT_PUBLIC_SITE_URL and NEXT_PUBLIC_SHOW_PLACEHOLDER_BADGE=false for production)
docker compose up -d --build
```

Verify container health:

```bash
docker compose ps
curl -s http://127.0.0.1:3000/api/health
```

For production TLS termination and static asset caching, copy `deploy/nginx.conf.example` to `/etc/nginx/sites-available/noor-energy.conf`, update `server_name`, enable TLS, and reload Nginx:

```bash
sudo nginx -t && sudo systemctl reload nginx
```

## Project Structure

```
src/
├── app/
│   ├── [locale]/page.tsx       # Explicit /fa and /en routes
│   ├── api/health/route.ts     # Container healthcheck endpoint
│   ├── api/inquiry/route.ts    # Zod-validated RFQ mock submission endpoint
│   ├── globals.css             # Tokens, @fontsource imports, drafting grid, motion
│   ├── layout.tsx              # Dynamic lang/dir SSR root + zero-flash theme script
│   └── page.tsx                # Root route (defaults to Persian RTL)
├── components/                 # Modular Swiss-industrial UI & section components
├── config/brand.ts             # Centralized brand, logo slot & contact configuration
├── data/placeholders.ts        # Typed portfolio projects, service assets & region stats
├── i18n/                       # Strict typed FA/EN dictionaries & formatting helpers
├── lib/                        # Shared Zod inquiry schema & utility helpers
└── middleware.ts               # Locale detection, cookie sync & header forwarding
```
