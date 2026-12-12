# Analytics and monitoring for the Adrix website

A step-by-step guide to seeing who visits the site, where they come from, what they do, and whether the site is healthy. Follow the parts in order; each takes 5–15 minutes.

_Last updated: 12 December 2026_

| Part | Tool | What it tells you | Cost |
|---|---|---|---|
| 1 | Google Tag Manager | The container that loads all tracking (**already installed**) | Free |
| 2 | Google Analytics 4 | Visitors, sources, pages, devices, cities | Free |
| 3 | Conversion events | How many people send the contact form, click WhatsApp, subscribe | Free |
| 4 | Google Search Console | Which Google searches show your site, and indexing problems | Free |
| 5 | Microsoft Clarity | Heatmaps and screen recordings of real visits | Free |
| 6 | Vercel Analytics & Speed Insights | Simple visitor count and real-world speed | Free tier |
| 7 | Uptime monitoring | An alert if the site goes down | Free |
| 8 | Meta Pixel and Google Ads tags | Needed before you run ads to the site | Free |
| 9 | Google Business Profile | Your listing on Google Maps and search | Free |
| 10 | Weekly routine | What to check, and how often | – |

---

## Before you start

- **Google account:** use one you will keep for the business, ideally work.adrix@gmail.com, and add your partners as users later rather than sharing the password.
- **Live site:** the site must be deployed. Tracking does not count visits to localhost reliably.
- **Container ID:** your Tag Manager container is **GTM-P2PL4HHK**. It is already in the website code (`GTM_ID` in `web/lib/brand.ts`), so nothing needs to change in the code for Parts 2, 3, 5 and 8.

---

## Part 1 · Google Tag Manager (already installed)

Tag Manager is an empty box that sits on every page. You add "tags" (Analytics, Clarity, Meta Pixel…) inside it from the Tag Manager website, then press **Publish**, with no code changes. **Nothing reaches Analytics until you add a tag and publish.**

**Check it's working:**
1. Open https://tagmanager.google.com and click your container **GTM-P2PL4HHK**.
2. Click **Preview** (top right), enter your live site address and click **Connect**.
3. Your site opens in a new tab with a "Tag Assistant connected" badge. Back in the Tag Assistant tab you should see **Container Loaded**. That proves the installation is correct.

---

## Part 2 · Google Analytics 4 (visitor numbers)

### 2a. Create the GA4 property
1. Go to https://analytics.google.com and sign in.
2. Click **Start measuring**, or **Admin (gear, bottom left) → Create → Property** if you already have an account.
3. **Account name:** `Adrix`. Leave the data-sharing boxes as you like and click **Next**.
4. Fill in the property details:
   - **Property name:** `Adrix website`
   - **Reporting time zone:** India (GMT+05:30)
   - **Currency:** Indian Rupee (₹)
5. **Business details:** Industry *Business & Industrial Markets* (or *Marketing*), size *Small*. Objectives: tick **Generate leads** and **Understand web and/or app traffic**.
6. **Platform:** choose **Web**.
7. **Website URL:** your live address (for now the `….vercel.app` address). **Stream name:** `Adrix website`. Leave **Enhanced measurement** ON. It tracks scrolls, outbound clicks (WhatsApp, Instagram), file downloads and site search automatically.
8. Click **Create stream**. Copy the **Measurement ID**, which looks like `G-AB12CD34EF`.
9. If Google shows "installation instructions", close them. Tag Manager handles installation.

### 2b. Connect GA4 through Tag Manager
1. In https://tagmanager.google.com, open **GTM-P2PL4HHK → Workspace → Tags → New**.
2. **Tag configuration → Google Tag**.
3. **Tag ID:** paste your `G-…` Measurement ID.
4. **Triggering → Initialization – All Pages** (or **All Pages**).
5. Name it `GA4 – Google Tag` and click **Save**.
6. Click **Preview**, open your site and check that **GA4 – Google Tag** appears under **Tags Fired**.
7. Click **Submit → Publish**. Version name: `GA4 installed`. **Visits only start counting after you publish.**

### 2c. Check it's counting
1. Open your live site on your phone (not in incognito, and with ad-blocker off).
2. In Analytics go to **Reports → Realtime**. You should appear within about 30 seconds.
3. Full reports fill in after 24–48 hours.

### 2d. Settings worth changing once
In **Admin**:
- **Data collection and modification → Data retention:** set to **14 months** (the default is 2).
- **Data streams → your stream → Configure tag settings → Define internal traffic:** add your office IP (search "what is my IP" on Google) so your own team's visits aren't counted. Then go to **Data settings → Data filters** and set the *Internal traffic* filter to **Active**.
- **Property access management:** add partners with the **Viewer** or **Analyst** role.
- **Product links → Search Console links:** link it after Part 4.

### 2e. Where to find what you need

| Question | Where in GA4 |
|---|---|
| How many people visited? | **Reports → Snapshot**, card "Users" |
| Where did they come from? (Instagram, Google, WhatsApp, direct) | **Reports → Acquisition → Traffic acquisition** (by *Session source / medium*) |
| Which pages are read most? | **Reports → Engagement → Pages and screens** |
| Which cities and countries? | **Reports → User attributes → Demographic details** (switch to *City*) |
| Phone or desktop? | **Reports → Tech → Tech details** (switch to *Device category*) |
| How long do people stay? | **Pages and screens**, column "Average engagement time" |
| Who is on the site right now? | **Reports → Realtime** |
| How many enquiries? | **Reports → Engagement → Events / Key events**, after Part 3 |

**Tip:** when you share the site link in Instagram bios, ads or WhatsApp campaigns, add UTM tags so GA4 shows exactly which post worked. Build them with https://ga-dev-tools.google/campaign-url-builder/, for example `…/contact/?utm_source=instagram&utm_medium=bio&utm_campaign=dec2026`.

---

## Part 3 · Track enquiries as "key events" (conversions)

Visitors are nice, but leads pay the bills. Track the three actions that matter:

| Action | How to track it |
|---|---|
| WhatsApp click ("Book a call on WhatsApp") | A click on a link containing `wa.me` |
| Email click | A click on a link starting with `mailto:` |
| Contact form sent | Website code change, see 3c |

### 3a. Turn on the built-in variables
In Tag Manager go to **Variables → Configure**, tick **Click URL**, **Click Text** and **Page Path**, and close.

### 3b. WhatsApp and email clicks
1. **Triggers → New → Click – Just Links**, then select **Some Link Clicks**.
2. **Click URL → contains → `wa.me`**. Name the trigger `Click – WhatsApp` and save.
3. **Tags → New → Google Analytics: GA4 Event.**
   - **Measurement ID:** your `G-…`
   - **Event name:** `whatsapp_click`
   - **Event parameters:** `link_url` = `{{Click URL}}`, `page` = `{{Page Path}}`
   - **Trigger:** `Click – WhatsApp`. Save.
4. Repeat for email: trigger **Click URL starts with `mailto:`**, event name `email_click`.
5. Click **Preview** to test, then **Submit → Publish**.
6. In GA4, go to **Admin → Data display → Events**. When `whatsapp_click` appears (it can take up to 24 h), click the **star / "Mark as key event"**. Do the same for `email_click`.

### 3c. Contact form submissions and newsletter signups
These are sent by the website code, not a link, so the site needs a small change: after a successful send it pushes `{ event: 'generate_lead' }` (or `newsletter_signup`) into `dataLayer`. **Ask Claude:** "Add dataLayer events for the contact form and newsletter." Then in Tag Manager:
1. **Triggers → New → Custom Event**, Event name `generate_lead`.
2. **Tags → New → GA4 Event**, event name `generate_lead`, using that trigger.
3. Publish, then mark `generate_lead` as a key event in GA4.

---

## Part 4 · Google Search Console (Google search performance)

Shows which searches your site appears for, how many clicks you get from Google, and pages Google can't index.

1. Go to https://search.google.com/search-console and click **Add property**.
2. **Without your own domain yet:** choose **URL prefix**, enter the full `https://….vercel.app/` address and click **Continue**.
   - **Verification:** choose **Google Tag Manager**. Since GTM is installed and you own the container, click **Verify**.
3. **Once you buy a domain:** add a **Domain** property instead (for example `adrix.in`). Google gives a **TXT record**; add it at your domain registrar's DNS settings (or in Vercel → Domains if Vercel manages DNS), wait a few minutes and click **Verify**. This covers every version of the site.
4. **Sitemaps:** enter `sitemap.xml`. **Ask Claude:** "Add a sitemap and robots.txt", because the site needs one first.
5. **URL inspection** (top bar): paste your home page URL and click **Request indexing**. Repeat for the Services and Work pages.
6. In GA4, go to **Admin → Product links → Search Console links → Link** and choose this property. GA4 then shows search queries too.

**What to look at, monthly:**
- **Performance:** total clicks, impressions and top queries. Are people finding you for "digital marketing agency Nagpur"?
- **Pages → Why pages aren't indexed:** fix anything listed.
- **Experience → Core Web Vitals:** should be "Good".

---

## Part 5 · Microsoft Clarity (heatmaps and session recordings)

Watch anonymous recordings of real visits and see heatmaps of where people click and how far they scroll. Ideal for improving the home and contact pages.

1. Go to https://clarity.microsoft.com and sign in with Google.
2. Click **New project**. Name `Adrix website`, your site URL, category *Services*.
3. When asked how to install, choose **Google Tag Manager**, sign in and pick container **GTM-P2PL4HHK**. Clarity adds and publishes the tag for you.
   - **Manual alternative:** in Tag Manager add **Tags → New → Community Template Gallery → "Microsoft Clarity – Official"**, paste the Clarity Project ID, trigger **All Pages**, then publish.
4. **Settings → Setup → Google Analytics integration:** connect it, so you can jump from GA4 numbers to matching recordings.
5. Recordings appear within about 2 hours.

**Privacy:** Clarity masks text that people type by default. Keep that on. The Privacy Policy already says you use analytics cookies; mention Clarity by name there (ask Claude to add it) once installed.

---

## Part 6 · Vercel Analytics and Speed Insights (optional, simplest)

A privacy-friendly visitor counter and real-user speed scores inside your Vercel dashboard. Good as a cross-check on GA4, because ad-blockers block GA4 but not Vercel.

1. In https://vercel.com, open the Adrix project.
2. Go to the **Analytics** tab and click **Enable**. Then do the same on the **Speed Insights** tab.
3. These need a small package in the site. **Ask Claude:** "Add Vercel Analytics and Speed Insights." It's two lines in `app/layout.tsx`. Then redeploy.

The free Hobby plan includes a monthly limit that is plenty for an agency site.

---

## Part 7 · Uptime monitoring (alerts if the site goes down)

1. Sign up free at https://uptimerobot.com (or https://betterstack.com/uptime).
2. Go to **Add New Monitor**:
   - **Type:** HTTP(s)
   - **URL:** your live home page
   - **Interval:** 5 minutes
3. **Alert contacts:** work.adrix@gmail.com (the mobile app adds push alerts).
4. Optional: add a second monitor for `/contact/`.

---

## Part 8 · Ad tracking (do this before running ads to the site)

### Meta Pixel (Facebook and Instagram ads)
1. Open **Meta Events Manager** (business.facebook.com/events_manager), click **Connect data sources → Web**, name it `Adrix website` and create a **Pixel / dataset**. Copy the **Pixel ID**.
2. In Tag Manager, add **Tags → New → Community Template Gallery → "Facebook Pixel"** (by facebookarchive or Stape), paste the Pixel ID, event **PageView**, trigger **All Pages**.
3. Add a second Meta tag with event **Lead**, fired on the `Click – WhatsApp` trigger and the `generate_lead` custom event.
4. Publish, then check in Events Manager → **Test events**.
5. **Privacy Policy:** ask Claude to add Meta Pixel to the "Who we share it with" list.

### Google Ads conversion tracking
1. In Google Ads, go to **Goals → Conversions → New conversion action → Website**, enter your URL and choose **Set up manually** (or **Import from Google Analytics** once key events exist; this is the easiest route).
2. If you import: link GA4 and Ads (**GA4 Admin → Product links → Google Ads links**), then in Ads go to **Conversions → Import → Google Analytics 4** and pick `generate_lead` and `whatsapp_click`.
3. **Manual alternative:** in Tag Manager add a **Google Ads Conversion Tracking** tag with the Conversion ID and Label, on the same triggers, plus a **Conversion Linker** tag on All Pages.

---

## Part 9 · Google Business Profile (local search and Maps)

The biggest free lead source for a local agency. It shows Adrix on Google Maps and in "marketing agency near me" searches, and it is where real Google reviews come from (which can later power the site's rating badge).

1. Go to https://business.google.com and click **Add business**.
2. **Name:** `Adrix`. **Category:** *Marketing agency* (add *Internet marketing service* and *Social media agency* as extra categories).
3. **Location:** if clients visit an office, add the address. If not, choose **"I deliver goods and services to my customers"**, hide the address and set service areas (Nagpur, Maharashtra, India).
4. Add the phone/WhatsApp, the website URL, hours (Mon–Fri 9:00–18:00), the logo and 5–10 photos (team, office, work).
5. **Verify:** Google offers video, phone or postcard. Follow the steps.
6. Then ask every happy client for a Google review (Profile → **Ask for reviews** gives a link to send on WhatsApp).
7. Post an update weekly (a project, a tip). Active profiles rank higher.

---

## Part 10 · A simple monitoring routine

| When | Check | Where |
|---|---|---|
| **Weekly** (10 min) | Users, top sources, top pages, WhatsApp clicks and enquiries | GA4 → Snapshot, Traffic acquisition, Key events |
| | 3–5 session recordings of contact-page visitors | Clarity → Recordings, filtered by page `/contact/` |
| | New Google reviews; reply to each | Google Business Profile |
| **Monthly** (30 min) | Search clicks, impressions and new queries; indexing errors | Search Console → Performance, Pages |
| | Heatmap of the home page: are people reaching the case studies? | Clarity → Heatmaps |
| | Speed scores | Vercel → Speed Insights, or https://pagespeed.web.dev |
| | Compare enquiries with last month and note what changed | GA4 key events |
| **When something changes** | After a big post or campaign, check that day's traffic sources | GA4 → Realtime / Traffic acquisition |

**Numbers worth tracking in a sheet each month:** users · sessions from Instagram · sessions from Google search · WhatsApp clicks · form enquiries · newsletter signups · enquiry rate (enquiries ÷ users).

---

## More you can add to the website

Ideas ranked roughly by value for an agency. Ask Claude for any of them.

**More leads**
1. **Floating WhatsApp button** on every page (bottom corner), tracked as `whatsapp_click`.
2. **Real case-study pages:** `/work/krishi-saathi/` and so on, with screenshots, the challenge, what you did and results. They help clients and SEO.
3. **Free audit offer:** "Get a free Instagram audit", a short form that collects the handle and WhatsApp number.
4. **Booking calendar:** a free Calendly or Cal.com link for discovery calls, as well as WhatsApp.
5. **Exit or scroll prompt** on the pricing page: "Not sure which plan? Message us."
6. **Lead magnet:** a downloadable PDF (e.g. "30 reel ideas for local businesses") in exchange for an email, which feeds Mailchimp.

**SEO and visibility**
7. **Sitemap + robots.txt**, so Google finds every page quickly (needed for Part 4).
8. **Structured data (schema):** Organization, LocalBusiness and Article markup, for richer Google results.
9. **Service landing pages for local searches:** "Social media marketing in Nagpur", "Website development in Nagpur".
10. **Regular blog posts:** one a month from new client work; articles live in `web/lib/posts.ts`.
11. **Hindi / Marathi version** of key pages for regional clients.

**Trust**
12. **Real testimonials and Google rating badge** (see `docs/remaining-content.md`).
13. **Client logos** in the home strip.
14. **Team photos** for everyone.
15. **Short video intro** from the founder on the About page.

**Operations**
16. **Own domain + business email** (e.g. hello@adrix.in via Google Workspace or Zoho Mail).
17. **Form notifications to WhatsApp/Slack** as well as email, so the 4-hour reply promise is easy to keep.
18. **Cookie consent banner**, needed if you later serve visitors in the EU/UK or add more ad trackers.
19. **Careers page** for the "Join the team" button.
