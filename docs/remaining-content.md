# Adrix website: what's still needed

Everything the website still needs from you, in one list. Gather it all, put the files in the folders below, then send one message with the answers.

_Last updated: 12 December 2026_

## How to send it

1. Create these folders (any that don't exist yet):
   ```
   D:\Adrix\content\team\
   D:\Adrix\content\work\
   D:\Adrix\content\testimonials\
   D:\Adrix\content\clients\
   ```
2. Name every file after the person or client, lowercase with hyphens, for example `vaishnav-raut.jpg` or `nursing-level-up-1.png`.
3. Copy the **Answer sheet** at the bottom of this file, fill it in, and paste it into the chat.

**Any image format works** (JPG, PNG, WEBP, HEIC). Claude crops, resizes and compresses everything, so send the largest original you have.

---

## 1. Team photos (5 needed) · **About page**

Animesh Tajne's photo is done. The others show coloured initials until you send theirs.

| Person | File name |
|---|---|
| Vaishnav Raut (Co-founder) | `content/team/vaishnav-raut.jpg` |
| Ayush Bisen (COO) | `content/team/ayush-bisen.jpg` |
| Sanket Kharche (Business Development Manager) | `content/team/sanket-kharche.jpg` |
| Anshul Uparikar (Technology Lead) | `content/team/anshul-uparikar.jpg` |
| Dhanesh Wahane (SEO Specialist) | `content/team/dhanesh-wahane.jpg` |

**Photo tips**
- **Shape:** portrait (taller than wide), at least 1200 × 1500 px.
- **Framing:** head and shoulders to waist, face roughly in the upper third.
- **Matching:** similar light and background for everyone looks most professional. A plain wall or the office works well.
- **Quality:** no heavy filters, no group crops.

**Also tell us:** there are 8–9 people but only 6 are named. Should the others appear (name + role)?

## 2. Project images (7 projects) · **Home, Work page and blog**

Every project card currently shows a colour gradient with the client name. One strong image per project replaces it, and 2–3 per project let us build a gallery later.

| Project | What to send | Files |
|---|---|---|
| Krishi Saathi | Channel page screenshot (with subscriber count) + 1–2 best thumbnails | `content/work/krishi-saathi-1.png` … |
| Shetkari Gyaan | Channel page screenshot + 1–2 thumbnails | `content/work/shetkari-gyaan-1.png` … |
| PNX | Instagram profile screenshot + the dashboard screenshot showing 700K+ views | `content/work/pnx-1.png` … |
| Nursing Level Up | Website screenshots: home page, a test screen, a results screen | `content/work/nursing-level-up-1.png` … |
| Rahul Deluxe | Website screenshots (home, rooms) + Google search result showing the ranking, if possible | `content/work/rahul-deluxe-1.png` … |
| Teravolt Solar | Instagram profile screenshot + 2–3 of your best posts | `content/work/teravolt-solar-1.png` … |
| Mahalaxmi Infra | 2–3 ad creatives or posts you made | `content/work/mahalaxmi-infra-1.png` … |

**Image tips**
- **Screenshots:** desktop at full width (1440 px+). Phone screenshots are fine for Instagram/YouTube.
- **Privacy:** hide private data first (other people's names, phone numbers, emails, revenue figures the client didn't approve).
- **Permission:** only send work the client is happy to show publicly.

## 3. Client logos (optional) · **Home page client strip**

The strip shows names in text right now, which looks fine. Logos look more premium.

- **Clients:** Krishi Saathi, Shetkari Gyaan, PNX, Nursing Level Up, Teravolt Solar, Mahalaxmi Infra, Rahul Deluxe
- **Format:** SVG best, or PNG with a transparent background, at least 400 px wide
- **Where:** `content/clients/<client-name>.svg`
- **Tours and travels agency:** what is its name, and should it be added?

## 4. Real testimonials · **Home page and Testimonials page**

**The site still shows sample quotes from made-up people** (Aria Mendes, Daniel Kerr, Priya Shah and others) and a "4.9 ★ from 120+ reviews" badge. These must be replaced or hidden before you promote the site, because fake reviews can break advertising rules and consumer law.

For each client who agrees, send:
- **The quote** in their words: a WhatsApp message, email or Google review is fine, and can be shortened
- **Name and role**, for example "Rajesh Kumar, Sales Manager, Mahalaxmi Infra"
- **Photo** (optional): `content/testimonials/<name>.jpg`
- **Result** (optional), for example "1K followers in 3 days"

**Rating badge:** if you have Google reviews, send your Google Business Profile link and current rating. The badge will show your real rating and count. Without one, the badge is removed.

**If you have fewer than 3 testimonials:** say so. The Testimonials page will be simplified (or hidden) and the home section will show the ones you have.

## 5. A growth chart for one client (optional) · **Work page**

The animated "results that draw themselves" chart was removed because it used sample data. It can come back for one client if you have **week-by-week or month-by-month numbers**, for example Krishi Saathi subscribers each month since you started (from YouTube Studio → Analytics → Subscribers).

- **Numbers:** 8–15 data points (date + value)
- **Milestones:** 2–4 things that happened along the way, for example "First video past 100K views"

## 6. About page story · **About page**

Check these sections and send corrections if they don't sound like you:

- **"Our story":** "Adrix began as two people, a laptop and one stubborn belief…". Is that how it started? Who were the two people?
- **"What we believe":** four values. Keep them or send your own.
- **"Join the team":** should this button link to the contact page, or do you have a careers email or form?

## 7. Domain · **everywhere**

Not bought yet. When you buy one (for example `adrix.in` or `adrixcreatives.com`):

- **Tell Claude:** the domain name, so the share links and sitemap can use it.
- **Add it in Vercel:** Project → Settings → Domains.
- **Then:** consider a matching email such as `hello@yourdomain`. It looks more professional than Gmail.

## 8. Neutral share image (optional)

The current link preview shows **PNX × Adrix**, which reads like a partnership announcement on every page. An **Adrix-only** version of the same artwork (1200 × 630) would suit the whole site better. Keep the PNX one for the PNX case study.

## 9. Things only you can do (accounts)

| Task | Guide |
|---|---|
| Connect Google Analytics 4 inside Tag Manager | `docs/analytics-and-monitoring.md`, Part 2 |
| Verify the site in Google Search Console | same guide, Part 4 |
| Set Vercel Production Branch to `version-2` and Root Directory to `web` | Vercel → Settings → Git / General |
| Send yourself a test contact form and newsletter signup on the live site | Check that both arrive |
| Ask a lawyer to review `/privacy/` and `/terms/` | Before running paid ads at scale |

---

## Answer sheet (copy, fill in, paste into the chat)

```
TEAM
- Extra team members to show (name – role), or "none":
- Photos added to content/team: yes / not yet

PROJECTS
- Images added to content/work: yes / not yet
- Any client who does NOT want to be shown:
- Tours and travels agency name (or "skip"):

CLIENT LOGOS
- Added to content/clients: yes / not yet / skip

TESTIMONIALS (repeat per client)
- Quote:
- Name, role, company:
- Photo file (optional):
- Google rating + review count + profile link (or "none"):

GROWTH CHART (optional)
- Client:
- Data points (date: value):
- Milestones:

ABOUT PAGE
- How Adrix started (2–3 sentences):
- Values: keep / replace with:
- "Join the team" goes to: contact page / email / form link:

DOMAIN
- Domain (or "not yet"):

SHARE IMAGE
- Adrix-only image added: yes / not yet / keep PNX one
```
