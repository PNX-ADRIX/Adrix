# Adrix: agency website

The website of **Adrix**, a creative and performance marketing agency in Nagpur, India. Social media, YouTube growth, performance marketing, websites and SEO.

- **Live site:** the Next.js version in [`web/`](web/), deployed on Vercel from the `version-2` branch
- **Business facts** (team, clients, prices, accounts): [`docs/business-context.md`](docs/business-context.md)
- **Still needed from the owner:** [`docs/remaining-content.md`](docs/remaining-content.md)
- **Analytics and monitoring guide:** [`docs/analytics-and-monitoring.md`](docs/analytics-and-monitoring.md)

---

## Run it

```powershell
cd web
npm install
npm run dev          # http://localhost:3000
```

| Command (inside `web/`) | What it does |
|---|---|
| `npm run dev` | Development server with hot reload at http://localhost:3000 |
| `npm run build` | Static export to `web/out/`, the folder that gets deployed |
| `npm run start` | Serves the built `out/` folder at http://localhost:3001 |
| `npm run typecheck` | TypeScript check, no output means no errors |

**Deploy (Vercel):**
- **Settings:** Root Directory `web` · Build Command `npm run build` · Output Directory `out` · Production Branch `version-2`.
- **Other static hosts:** Netlify, Cloudflare Pages or plain hosting also work; upload `web/out/`.

---

## Pages and what's on them

Every page shares the same header (logo, menu), footer (newsletter, page links, services, socials, Privacy · Terms) and motion: smooth scrolling, page-transition wipe, custom cursor, text reveals.

| URL | File | Sections and content |
|---|---|---|
| `/` **Home** | `web/app/page.tsx` | **Hero**: 3D particle logo, "Est. 2025", headline, "Start a project" button · **Fly into the A**: scroll-driven zoom through the logo · **Client strip**: Krishi Saathi, Shetkari Gyaan, PNX, Nursing Level Up, Teravolt Solar, Mahalaxmi Infra, Rahul Deluxe · **Who we are**: manifesto and 4 stats (15+ brands, 2.8x ROAS, ₹40K revenue, 86% renew) · **What we do**: 6 service cards · **Selected work**: 4 stacked case studies (Krishi Saathi & Shetkari Gyaan, PNX, Nursing Level Up, Rahul Deluxe) · **How we work**: process steps · **Client love**: testimonials (_sample, to replace_) · **Insights**: 3 latest blog articles · **Let's talk**: glass "A" and call to action |
| `/services/` **Services** | `web/app/services/page.tsx` | Hero · **9 services** in an accordion (social media, YouTube growth, performance marketing, lead generation, websites, SEO, influencer marketing, branding, video), each with a description and 5 inclusions. Links like `/services/#seo` open that item · **Tools strip** (Canva, Figma, Photoshop, Premiere Pro, CapCut, Meta Ads Manager, Google Ads, WordPress, Next.js, Semrush…) · **Ways to work together**: project, retainer, embedded team · **Industries**: agriculture & AI content, real estate & solar, hospitality & travel, education · FAQ · CTA |
| `/work/` **Work** | `web/app/work/page.tsx` | Hero ("7 projects · 2025–2026") · **Featured case**: Krishi Saathi & Shetkari Gyaan (43k + 58.9k subscribers, 100k+ combined, 2 monetised) · **Results chart**: subscriber bars that grow as you scroll, from YouTube Studio data · **Project list** with filters (Social, Web, SEO, Video, Performance) and a grid/index view toggle: 7 real projects · **Fly through the work**: 3D tunnel of the 7 project cards ending on "Your brand, next." · CTA |
| `/about/` **About** | `web/app/about/page.tsx` | Hero ("Since 2025") · **Our story** · **Stats**: 8+ specialists in Nagpur, 15+ brands, 86% renew, 2025 founded · **What we believe**: 4 values · **Team**: 6 people (Animesh Tajne with photo, others with initials until photos arrive) · **Milestones**: 2025 founded, Now · CTA |
| `/testimonials/` **Testimonials** | `web/app/testimonials/page.tsx` | Rating badge, featured video quote, 3D quote ring, "wall of love". **All sample content: replace with real quotes or hide** (see `docs/remaining-content.md`) |
| `/pricing/` **Pricing** | `web/app/pricing/page.tsx` | Monthly/yearly toggle (−15% yearly) · **3 plans**: Starter ₹15,000, Growth ₹40,000, Scale Custom · comparison table · **6 one-off services** (website from ₹30,000, performance marketing from ₹20,000/mo, SEO from ₹15,000/mo, brand identity, landing page, YouTube growth) · pricing FAQ · CTA. Prices in INR, excluding GST |
| `/blog/` **Insights** | `web/app/blog/page.tsx` | Featured article, filters (YouTube, Social, Web, SEO, Performance), grid of the other articles, newsletter signup |
| `/blog/<slug>/` **Article** | `web/app/blog/[slug]/page.tsx` | One page per article in `web/lib/posts.ts`: 7 client stories (Krishi Saathi, Shetkari Gyaan, PNX, Nursing Level Up, Rahul Deluxe, Teravolt Solar, Mahalaxmi Infra). Reading-progress bar, WhatsApp link, 3 "keep reading" cards |
| `/post/` | `web/app/post/page.tsx` | Old article address; shows the newest article |
| `/contact/` **Contact** | `web/app/contact/page.tsx` | Enquiry form (name, email, company, services, monthly budget ₹15k–25k / ₹25k–40k / ₹40k+ / not sure, message), sent by Web3Forms to work.adrix@gmail.com · email link · **Book a call on WhatsApp** (+91 7620 320 213) · social links · "avg. reply time: 4 hours" · "What happens next?" FAQ |
| `/privacy/` **Privacy Policy** | `web/app/privacy/page.tsx` | 13 numbered sections with a contents list, written for India's DPDP Act 2023: data collected, purposes, consent, processors (Web3Forms, Mailchimp, Google, WhatsApp), cookies & analytics, retention, security, your rights, children, Grievance Officer (Animesh Tajne) |
| `/terms/` **Terms of Use** | `web/app/terms/page.tsx` | 12 sections: client work agreed separately, prices in INR excl. GST, acceptable use, IP, results disclaimer, liability, Indian law (Nagpur courts) |
| 404 | `web/app/not-found.tsx` | Not-found page |

---

## Folder structure

```
D:\Adrix
├── README.md                    ← this file
├── CLAUDE.md                    ← rules and context for Claude when editing this project
├── docs/
│   ├── business-context.md      ← all business facts (keep up to date)
│   ├── remaining-content.md     ← assets and answers still needed from the owner
│   └── analytics-and-monitoring.md ← GA4, Tag Manager, Search Console, Clarity… step by step
├── content/                     ← (create it) raw photos and screenshots you hand over; not used by the site directly
│
├── web/                         ← ★ THE LIVE WEBSITE (Next.js 16 + React Three Fiber)
│   ├── app/                     ← one folder per page (URL = folder name)
│   │   ├── layout.tsx           ← <head>, fonts, share image, Google Tag Manager, site shell
│   │   ├── template.tsx         ← remounts per navigation so each page's motion restarts
│   │   ├── globals.css          ← all styles: tokens, components, page sections
│   │   ├── page.tsx             ← Home
│   │   ├── about/ services/ work/ pricing/ contact/ testimonials/
│   │   ├── blog/page.tsx        ← blog index
│   │   ├── blog/[slug]/page.tsx ← one static page per article
│   │   ├── post/                ← old article URL
│   │   ├── privacy/ terms/      ← legal pages
│   │   └── not-found.tsx        ← 404 page
│   ├── components/
│   │   ├── SiteShell.tsx        ← header, menu, footer, cursor, smooth scroll, page wipe
│   │   ├── PageFrame.tsx        ← starts the motion engine for each page
│   │   ├── Logo.tsx             ← the Adrix logo as SVG
│   │   ├── PostView.tsx         ← article layout + PostCard used on Home and Blog
│   │   ├── LegalPage.tsx        ← layout for Privacy/Terms (summary, contents, numbered sections)
│   │   ├── motion/
│   │   │   ├── FlyIntoA.tsx     ← Home "fly into the A" scroll scene
│   │   │   └── ResultsChart.tsx ← animated results chart (currently unused: needs real data)
│   │   └── three/               ← WebGL
│   │       ├── HeroScene.tsx    ← Home particle-logo hero
│   │       ├── GlassA.tsx       ← glass "A" in the Home CTA
│   │       ├── ShaderBackdrop.tsx ← flowing background behind inner page heroes (plain WebGL)
│   │       ├── WorkTunnel.tsx   ← Work page 3D project tunnel
│   │       ├── LazyCanvas.tsx, quality.ts, glsl.ts, logoPoints.ts ← helpers
│   ├── lib/
│   │   ├── brand.ts             ← ★ EMAIL, WHATSAPP, SOCIALS, MAILCHIMP_URL, GTM_ID, logo paths, nav
│   │   ├── posts.ts             ← ★ all blog articles (edit text here)
│   │   ├── engine.ts            ← motion engine for every data-* behaviour (reveals, counters, filters, forms, newsletter…)
│   │   └── runtime.ts           ← GSAP, ScrollTrigger, Lenis setup and helpers
│   ├── public/                  ← files served as-is
│   │   ├── share.jpg            ← link-preview image (1200×630)
│   │   └── assets/ logo.svg, favicon.svg, team/<name>.jpg
│   ├── scripts/html2jsx.mjs     ← one-time converter from the old HTML pages (don't re-run: it overwrites pages)
│   ├── next.config.ts           ← static export settings
│   └── package.json
│
└── (old static site, kept for reference; not deployed)
    ├── index.html about.html services.html work.html pricing.html
    ├── blog.html post.html contact.html testimonials.html 404.html
    ├── lab.html                 ← motion lab: experimental scenes, the source of FlyIntoA/ResultsChart/WorkTunnel
    ├── css/ style.css, lab.css
    ├── js/  main.js, hero-particles.js, shader-bg.js, lab.js
    └── assets/ logo.svg, favicon.svg
```

---

## Where to change common things

| To change… | Edit |
|---|---|
| Email, WhatsApp number, social links | `web/lib/brand.ts` (`EMAIL`, `WHATSAPP`, `SOCIALS`) |
| Newsletter (Mailchimp) | `MAILCHIMP_URL` in `web/lib/brand.ts` |
| Analytics container | `GTM_ID` in `web/lib/brand.ts` (empty string turns tracking off) |
| Contact form key (Web3Forms) | hidden `access_key` input in `web/app/contact/page.tsx` |
| Blog articles | `web/lib/posts.ts` (add an object to `POSTS`; the page is created automatically) |
| Prices | `web/app/pricing/page.tsx` (`data-monthly` / `data-yearly` on each plan) |
| Team | the `team-grid` in `web/app/about/page.tsx`; photos in `web/public/assets/team/` (3:4, 900×1200) |
| Projects | Work: `web/app/work/page.tsx` (grid + index rows) and `WORK` in `web/components/three/WorkTunnel.tsx`; Home: the `stack` in `web/app/page.tsx` |
| Share image | replace `web/public/share.jpg` (1200×630) |
| Colours and fonts | `:root` in `web/app/globals.css` |

## Tech stack

- **Framework:** Next.js 16 (App Router, `output: 'export'`) and React 19
- **3D:** three.js r187 with @react-three/fiber, drei and postprocessing; the page-hero shader is plain WebGL
- **Motion:** GSAP 3.15 (ScrollTrigger, SplitText, Flip) and Lenis smooth scrolling
- **Services:** Web3Forms (contact form), Mailchimp (newsletter), Google Tag Manager (analytics)
- **Reduced motion:** respects `prefers-reduced-motion`; WebGL falls back to CSS gradients when unavailable
