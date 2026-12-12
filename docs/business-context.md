# Adrix: business context

The single source of truth about the business. Anyone working on the website, or Claude, reads this first. **Update it whenever something about the business changes**, then update the site to match.

_Last updated: 12 December 2026_

---

## 1. The basics

| | |
|---|---|
| **Name** | Adrix |
| **What it is** | Creative and performance marketing agency |
| **Founded** | 2025 |
| **Based in** | Nagpur, Maharashtra, India |
| **Works with** | Clients across India (remote-first, clients worldwide) |
| **Team size** | 8–9 people |
| **Business email** | work.adrix@gmail.com |
| **WhatsApp** | +91 7620 320 213 (used for "Book a call") |
| **Studio hours** | Mon–Fri, 9:00–18:00 |
| **Average reply time** | 4 hours |
| **Domain** | Not bought yet (site runs on its Vercel address) |

## 2. Online accounts

| Account | Value |
|---|---|
| Instagram | https://www.instagram.com/adrix.creatives/ |
| LinkedIn | https://www.linkedin.com/company/adrix.creation/ |
| Behance | https://www.behance.net/adrixtajne |
| X / Twitter | None |
| Web3Forms (contact form) | Access key in `web/app/contact/page.tsx`; messages go to work.adrix@gmail.com |
| Mailchimp (newsletter) | Audience form URL in `MAILCHIMP_URL`, `web/lib/brand.ts` |
| Google Tag Manager | Container `GTM-P2PL4HHK` (`GTM_ID` in `web/lib/brand.ts`) |
| Google Analytics 4 | To be connected inside Tag Manager (see `docs/analytics-and-monitoring.md`) |
| Hosting | Vercel, Root Directory `web`, Production Branch `version-2` |

## 3. Team

| Name | Role | Photo |
|---|---|---|
| Animesh Tajne | Founder & CEO (also Grievance Officer for the Privacy Policy) | ✅ `web/public/assets/team/animesh-tajne.jpg` |
| Vaishnav Raut | Co-founder | pending |
| Ayush Bisen | Chief Operating Officer | pending |
| Sanket Kharche | Business Development Manager | pending |
| Anshul Uparikar | Technology Lead | pending |
| Dhanesh Wahane | SEO Specialist | pending |

## 4. Headline numbers (as shown on the site)

| Number | Meaning |
|---|---|
| 15+ | Brands launched, rebuilt or scaled / partnered with |
| 2.8x | Average return on ad spend across retainers |
| ₹40K | Client revenue driven by campaigns |
| 86% | Clients who renew after their first year |
| 8+ | Specialists based in Nagpur |

No awards or press mentions yet. Do not add any until they are real.

## 5. Clients and results

Only these facts may be used on the site. Do not invent numbers.

| Client | What Adrix did | Results |
|---|---|---|
| **Krishi Saathi** | Social content and strategy for a faceless YouTube channel on agriculture and AI | 43.0k subscribers, 379 videos, monetised (YouTube Studio, Dec 2026) |
| **Shetkari Gyaan** | Same as above, a second faceless agri/AI channel | 58.9k subscribers, 190 videos, 4.0M views and 1.7M unique viewers in 90 days, 44.8k watch hours, 64.5% returning viewers, monetised. 101.9k combined with Krishi Saathi |
| **PNX** (pnx.services) | Instagram growth. PNX offers multiple services and runs a solar business | 1K+ followers in 3 days; 700K–800K views on the dashboard |
| **Nursing Level Up** | Designed and built a course and daily-test website | 800+ daily users |
| **Rahul Deluxe** | Hotel website plus SEO for the site and business | More customers; ranking among the city's best hotels (no numbers) |
| **Teravolt Solar** | Instagram growth, UP and Maharashtra | Ongoing, no numbers yet |
| **Mahalaxmi Infra** | Real estate marketing, working with their sales manager | Ongoing, no numbers yet |
| Tours and travels agency | Mentioned; name not given | Not on the site |

Featured case study on the site: **Krishi Saathi & Shetkari Gyaan**.

## 6. Services

1. Social media management
2. YouTube channel growth (faceless and creator-led)
3. Performance marketing (Meta and Google Ads)
4. Lead generation (real estate, solar)
5. Website design and development (WordPress, Next.js)
6. SEO and local search
7. Influencer marketing
8. Branding and design
9. Video production and editing

**Industries:** agriculture and AI content; real estate and solar; hospitality and travel; education.

**Tools:** Canva, Figma, Photoshop, Premiere Pro, CapCut, Meta Ads Manager, Google Ads, Meta Business Suite, WordPress, Next.js, Semrush, Google Search Console, Google Analytics, Google Business Profile, Buffer.

## 7. Pricing (INR, excluding GST)

| Plan | Monthly | Yearly (−15%) | Includes |
|---|---|---|---|
| Starter (social media) | ₹15,000 | ₹12,750/mo | 2 platforms, 12 posts + 4 reels, calendar, captions, monthly report, 48h response |
| Growth (most popular) | ₹40,000 | ₹34,000/mo | Starter + 20 posts + 8 reels, Meta & Google Ads, 10 ad creatives, lead tracking, fortnightly reports, 24h response |
| Scale | Custom | Custom | Everything + all platforms & YouTube, SEO, video shoots, account manager |

**One-off / add-ons:** Website from ₹30,000 (domain, hosting, deployment and third-party tools billed at cost) · Performance marketing from ₹20,000/mo (ad spend separate) · SEO from ₹15,000/mo · Brand identity from ₹25,000 · Landing page from ₹15,000 · YouTube growth from ₹20,000/mo.

**Rules:** every price ≥ ₹10,000; social media starts at ₹15,000/mo; websites start at ₹30,000; yearly discount is **15%** (not 50%).

**Contact-form budgets:** ₹15k–25k · ₹25k–40k · ₹40k+ · Not sure yet.

## 8. Brand

- **Logo:** traced vector in `web/public/assets/logo.svg`; the A mark is `favicon.svg`; paths in `LOGO_PATHS`, `web/lib/brand.ts`.
- **Colours:** cyan `#22e4f2` → blue `#4f9cf7` → violet `#8b5cf6` → magenta `#d946ef` gradient, on near-black `#0a0812`.
- **Fonts:** Inter Tight (text), Instrument Serif italic (accent words), JetBrains Mono (labels).
- **Voice:** plain, confident, specific. Real numbers only. No hype words, no invented results or reviews.
- **Share image:** `web/public/share.jpg` (PNX × Adrix artwork, 1200×630).

## 9. Content rules

- Never invent testimonials, reviews, ratings, awards, client names or results.
- Ongoing work is described as ongoing, without numbers.
- Blog articles live in `web/lib/posts.ts` and use only the facts in section 5.
- Legal pages (`/privacy/`, `/terms/`) are a plain starting version, not legal advice; have a lawyer review before scaling ads.

## 10. Open decisions

See `docs/remaining-content.md` for everything still needed from the owner.
