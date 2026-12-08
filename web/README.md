# Adrix — Next.js + React Three Fiber version

The rebuild of the Adrix site. The original static site in the folder above keeps working unchanged.

## Run it

```bash
cd web
npm install
npm run dev        # http://localhost:3000
npm run build      # static export → web/out/ (upload that folder to any static host)
```

## What lives where

| Path | What it is |
|---|---|
| `app/*/page.tsx` | One file per page. Generated from the old `.html` pages by `scripts/html2jsx.mjs`; edit them directly from now on (re-running the script overwrites them). |
| `app/layout.tsx` | Fonts, the boot script (preloader on first visit, column wipe after), the site shell. |
| `app/template.tsx` | Remounts on every navigation so each page gets fresh motion. |
| `components/SiteShell.tsx` | Header, menu, footer, cursor, Lenis smooth scroll and the page-transition wipe. |
| `lib/engine.ts` | The motion engine: every `data-*` behaviour from the old `js/main.js` (split text, reveals, counters, marquees, pinned scroll, stacked cards, ring, filters, forms…), scoped and cleaned up per page. |
| `lib/brand.ts` | Logo paths, nav, socials, email, `MAILCHIMP_URL`. |
| `components/three/HeroScene.tsx` | Home hero: up to 262k GPU-simulated particles forming the logo, cursor scatter, scroll tear-away, bloom. Drops quality automatically on slow GPUs. |
| `components/three/GlassA.tsx` | The glass “A” in the home call-to-action. |
| `components/three/ShaderBackdrop.tsx` | Flowing shader behind interior page heroes. |

The contact form key (Web3Forms) is the hidden `access_key` input in `app/contact/page.tsx`.
Not ported yet: the internal motion lab (`lab.html`), which still runs on the static site.
