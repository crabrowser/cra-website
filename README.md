# Cra website

The code for [crabrowser.app](https://crabrowser.app), the website of the Cra browser. The browser itself is at
[crabrowser/cra](https://github.com/crabrowser/cra).

Want to help? [CONTRIBUTING.md](CONTRIBUTING.md) says what fits and how to send a change; comment `/take` on an
issue to claim it.

The site is built with Next.js 16 (App Router, Turbopack), React 19, Tailwind CSS 4, TypeScript, shadcn/ui on Base UI, Motion for reveals.

The page follows the structure and measurements of diabrowser.com (pill nav, full-bleed hero with a serif wordmark behind the app window, a sticky download pill that rides the bottom of the viewport and settles on the closing arc, sticky two-column steps, hairline feature cards, dashed privacy block with a toggle marquee, mono footer) in Cra's own cobalt palette.

Two pieces are scripted:

- `sections/download-dock.tsx` — the white curve plus pill. Placed right after the hero and `position: sticky` on desktop, it stays at the viewport bottom until its wrapper (hero through closing) ends. A scroll handler sets `--arc`, `--note` and `--float` so the curve folds away mid-page and the pill lands on the closing arc. The hero's negative bottom margin (190px phone, 140px desktop) and the closing arc's offset share these numbers.
- `sections/hero-canvas.tsx` — a WebGL fragment shader (domain-warped noise) that animates the hero colour. Renders at reduced resolution, pauses off screen, freezes under reduced motion, and falls back to the CSS dapple behind it. Colours are the `base`, `deep` and `light` props.

```sh
pnpm install
pnpm dev      # http://localhost:3000
pnpm build
pnpm lint
```

## Pages

`/` landing · `/download` · `/release-notes` (+ `/release-notes/feed.xml` RSS) · `/changelog` · `/shortcuts` · `/help` · `/build` · `/privacy` · `/design-notes` · `/roadmap` · `/brand`, plus a styled 404, error boundaries, `robots.txt`, `sitemap.xml`, `manifest.webmanifest`, PNG icons (`/icon-192.png`, `/icon-512.png`, Apple touch icon) and a generated Open Graph image. Every page is static.

SEO: each page sets title, description, canonical and Open Graph through `pageMetadata()` in `src/lib/seo.ts`, and renders schema.org JSON-LD (Organization, WebSite, SoftwareApplication, BreadcrumbList, FAQPage, HowTo, TechArticle) through `<JsonLd>`. Old or guessed paths redirect in `next.config.ts`.

## Before launch

- Set `NEXT_PUBLIC_SITE_URL` (see `.env.example`); it feeds canonical URLs, the sitemap, the feed and social cards. Optionally set `GOOGLE_SITE_VERIFICATION` from Search Console, then submit `/sitemap.xml` there.
- Set `contactEmail` in `src/content/site.ts`; the GitHub links already point at crabrowser/cra.
- Add each release to `src/content/releases.ts`; the release notes, changelog, download page and sitemap read from it.
- Security headers are set in `next.config.ts`.
- Analytics: Phantom (website "Cra", id in `src/app/layout.tsx`). Set `NEXT_PUBLIC_PHANTOM_HOST`; the script is served first-party from `/phantom.js` and its events go through `/api/collect`. Off in `pnpm dev` and wherever the variable is unset.

## Layout

- `src/content/` — all copy and data: `site.ts` (landing page, nav, footer, URLs), `releases.ts`, `shortcuts.ts` (mirrors `Sources/Cra/App/KeyBindings.swift`), `help.ts`, `roadmap.ts`.
- `src/app/globals.css` — design tokens and type roles (`h2-display`, `h3-serif`, `p1-body`, `p2-body`, `caption`). The hero colour is `--hero`; swap it and the toggle colours to retheme.
- `src/components/ui/` — shadcn primitives (`pnpm dlx shadcn@latest add <name>` to add more).
- `src/components/site/` — reusable pieces: `PageShell` (frame for every subpage), `Section`, `Container`, `Reveal`, `Marquee`, `Kbd`, header, footer, download pill, logo and brand marks.
- `src/components/mockups/` — the browser "screenshots", drawn in CSS from shared sidebar primitives.
- `src/components/sections/` — one file per landing-page section, composed in `src/app/page.tsx`.

Fonts: Instrument Serif for headings, Italiana for the hero wordmark, Geist and Geist Mono for text.

Brand: the logo geometry lives in `src/components/site/brand-marks.ts`; `node scripts/gen-brand.mjs` regenerates the SVGs in `public/brand/`. The app repo keeps its own copies under `brand/` and `resources/brand/`.

## Licence

The code is MIT, see [LICENSE](LICENSE). That covers the code only: the Cra name and logo aren't licensed for
naming or branding anything else, and the screenshots, videos and photos in `public/` are © Victor Kildahl
(use them to write about Cra). Arc and Dia are trademarks of The Browser Company. Cra is an independent project
and is not affiliated with it.
