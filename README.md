# Adrix — agency website

A static, multi-page, motion-heavy site. No build step: plain HTML/CSS/JS, with libraries loaded from a CDN.

## Run it

```powershell
python -m http.server 5173
```

Then open http://localhost:5173. Double-clicking `index.html` also works, but a local server is closer to production.

## Pages

| File | Page |
|---|---|
| `index.html` | Home: particle wordmark hero, manifesto, stats, pinned horizontal services, stacked case studies, process, 3D testimonial ring, insights, CTA |
| `services.html` | Services accordion (deep links such as `services.html#seo` open the matching item), engagement models, industries, FAQ |
| `work.html` | Featured case, Flip-animated filters, grid/index toggle with a cursor-following preview |
| `about.html` | Story, values, team, timeline, awards |
| `testimonials.html` | Rating, featured video quote, 3D ring, masonry wall of love |
| `pricing.html` | Monthly/yearly toggle, plans, comparison table, one-off projects, FAQ |
| `blog.html` / `post.html` | Insights index with filters, plus an article template with a reading-progress bar |
| `contact.html` | Enquiry form with chips and floating labels, next-steps FAQ |
| `404.html` | Not-found page |

## Motion stack

- **GSAP 3.13**: ScrollTrigger, SplitText and Flip (all free).
- **Lenis**: smooth scrolling, synced to ScrollTrigger.
- **three.js r149**: the particle hero (`js/hero-particles.js`) and the topographic shader backgrounds (`js/shader-bg.js`).
- `js/main.js` holds the engine: preloader, page transitions, cursor, magnetic buttons, text reveals, marquees and every other component.
- Respects `prefers-reduced-motion`. If the CDN fails, the page falls back to static content.

## Before you launch: replace the placeholders

Search the HTML for `PLACEHOLDER`.

1. **Testimonials, client names, stats, case studies, team and awards** are sample content. Replace them with real ones. Don't publish invented reviews or results.
2. **Email and socials**: set `EMAIL` and `SOCIALS` at the top of `js/main.js`. The header, menu and footer read from there.
3. **Contact form** (Web3Forms, free up to 250 messages a month):
   1. Go to https://web3forms.com, enter the inbox that should receive enquiries, and copy the access key they email you.
   2. In `contact.html`, replace `YOUR_WEB3FORMS_ACCESS_KEY` with that key. It is safe to leave in the page source.
   3. Send yourself a test enquiry from the live or local site.

   Until the key is set, visitors see a "form is being set up, please email us" message instead of a false success. Each email's subject reads "New enquiry from {name} ({company})", the selected services arrive as one line, and replying goes straight to the sender. A hidden honeypot field filters basic bots.
4. **Newsletter** (Mailchimp; covers the footer form on every page and the Insights sign-up):
   1. In Mailchimp go to **Audience → Signup forms → Embedded forms** and find the `<form action="https://….list-manage.com/subscribe/post?u=…&id=…">` line in the generated code.
   2. Paste that URL into `MAILCHIMP_URL` near the top of `js/main.js`.
   3. Subscribe with a test address. Mailchimp sends a confirmation email by default (double opt-in), and the site tells the visitor to check their inbox.

   Until the URL is set, the form says "Sign-ups open soon" instead of a false confirmation. People who are already subscribed see "You're already on the list", and Mailchimp's own errors (for example an invalid address) are shown inline.
5. **Prices** in `pricing.html`.
6. **Logo**: traced from the original logo artwork into SVG paths: `assets/logo.svg`, `assets/favicon.svg` (the A mark), and `LOGO_PATHS` / `LOGO_GRADIENT` in `js/main.js`. The header, preloader, page transitions, footer and particle hero all use those paths. If you get the designer's original vector file, swap its paths in at those places for perfect curves.

## Brand colors

These live in `css/style.css` under `:root` (`--cyan`, `--blue`, `--violet`, `--magenta`, `--grad`), taken from the logo. The particle and shader colors are set at the top of `js/hero-particles.js` and `js/shader-bg.js`.
