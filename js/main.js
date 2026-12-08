/* =========================================================
   ADRIX — Motion engine
   GSAP + ScrollTrigger + SplitText (+ Flip on some pages) + Lenis
   ========================================================= */
(() => {
  'use strict';

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = matchMedia('(hover: none), (pointer: coarse)').matches;
  window.__adrix = true;

  /* ---------------------------------------------------------
     Brand + navigation data (edit here, applies to every page)
     --------------------------------------------------------- */
  // Adrix logo, traced from the original logo artwork. Each instance gets its own gradient id.
  const LOGO_VIEWBOX = '4.4 3.1 760.2 212.8';
  const LOGO_PATHS = ["M100.4 84.1 65.1 98.6 5.4 212.1 54.1 212.1 110.9 108.9 111.4 106.1Z", "M137.4 5.1 135.1 4.1 77.1 27.1 55.4 79.1 110.4 56.6 133.6 99.4 135.4 99.9 157.6 43.6Z", "M167.4 62.9 164.1 66.9 144.4 117.9 167.4 164.9 106.4 166.1 82.6 211.9 243.1 211.6Z", "M397.6 7.1 359.6 6.9 357.6 7.1 356.9 7.9 356.9 80.9 356.1 82.1 355.1 81.9 351.9 78.1 345.4 73.1 339.6 70.1 332.9 67.6 326.9 66.1 324.1 66.1 323.1 65.6 318.6 65.1 310.6 65.1 302.6 65.9 296.4 67.1 289.9 69.1 277.1 75.1 268.1 81.9 261.1 88.9 256.1 95.1 250.4 105.4 247.4 112.1 244.1 124.1 242.9 134.4 243.1 149.9 244.6 158.9 246.1 164.4 250.1 175.4 257.1 187.1 266.4 197.1 268.9 198.9 271.9 201.9 277.4 205.6 284.1 209.1 290.4 211.6 297.9 213.6 306.4 214.9 321.9 214.6 330.9 212.6 339.6 209.1 348.9 202.6 353.9 197.1 354.9 195.1 356.4 194.1 357.1 196.1 357.1 210.9 358.1 211.9 396.4 212.1 397.9 211.6 398.4 8.1ZM318.1 101.1 325.9 101.4 333.1 103.1 338.6 105.6 345.6 110.6 349.1 114.1 351.9 118.1 353.6 121.6 355.9 127.9 357.4 135.9 357.4 144.9 356.1 151.1 353.9 157.6 352.1 161.1 348.9 165.6 343.6 170.9 336.6 175.1 331.9 177.1 324.6 178.4 315.1 178.1 309.6 177.1 302.4 173.9 298.4 171.1 291.9 164.4 288.1 158.9 285.1 150.6 284.1 145.1 283.9 139.1 284.9 129.9 285.6 128.6 286.1 125.9 287.6 121.9 291.6 115.4 297.4 109.1 298.6 108.6 300.4 106.9 305.4 104.1 310.4 102.4Z", "M521.9 66.6 515.9 65.6 505.9 65.4 499.6 66.4 489.9 70.1 486.4 72.4 479.6 78.4 476.1 82.6 471.4 90.9 470.6 90.4 469.9 68.9 468.6 68.4 430.9 68.4 429.6 69.1 429.1 208.9 429.4 211.4 430.1 212.1 469.1 212.4 470.6 211.4 470.6 137.1 470.9 134.1 471.6 132.4 472.1 129.1 474.9 122.1 478.9 116.6 484.1 111.9 489.6 108.9 495.4 107.1 499.9 106.4 509.6 106.4 514.9 106.9 519.6 108.1 520.9 107.6 521.4 104.9 521.4 96.1 522.9 70.1 522.6 67.4Z", "M563.4 4.4 556.4 6.4 551.4 9.6 547.4 14.1 545.1 18.4 544.1 21.9 543.6 25.9 543.9 30.9 545.1 35.1 547.6 39.9 549.1 41.9 553.6 45.9 559.6 48.9 564.9 49.9 569.4 49.9 574.6 48.6 578.9 46.6 582.4 43.9 584.6 41.4 588.6 33.1 589.1 28.6 588.9 23.6 587.1 17.4 585.9 15.9 585.4 14.4 581.6 10.1 577.6 7.1 573.6 5.4 567.9 4.4ZM585.9 68.4 546.4 68.4 545.4 69.6 545.4 211.1 546.4 212.1 585.4 212.1 586.9 211.6 587.1 211.1 586.6 108.4 586.9 69.1Z", "M611.4 68.6 611.4 69.6 618.1 78.1 619.9 81.1 621.1 82.1 631.1 96.6 634.9 101.1 636.1 103.4 637.1 104.1 640.1 108.9 642.1 110.9 642.4 111.9 648.9 120.4 650.1 122.9 659.1 134.6 661.1 137.9 661.1 139.1 653.9 149.6 637.4 171.4 635.4 174.9 632.4 178.1 631.9 179.4 628.1 183.9 627.1 185.9 624.6 188.6 621.1 193.9 617.4 198.1 616.9 199.4 608.1 210.4 608.1 211.6 645.6 212.1 655.4 211.9 658.9 207.9 659.9 205.6 660.9 204.9 667.9 194.1 670.6 191.1 684.1 171.4 685.4 170.4 686.6 170.9 688.1 172.4 695.4 182.6 699.1 187.1 711.9 205.9 713.1 208.4 715.9 211.9 762.9 211.9 763.6 211.4 763.4 210.1 750.1 192.9 748.6 190.1 746.9 188.4 736.9 174.9 728.1 162.4 723.9 157.4 722.9 155.4 716.9 147.1 713.9 143.9 710.6 138.6 711.1 136.6 720.4 123.4 722.6 120.9 723.9 118.4 728.9 112.4 731.1 108.4 732.9 106.6 741.1 94.4 748.9 84.6 752.9 78.4 756.9 73.6 759.6 69.4 759.4 68.4 714.4 68.1 713.4 68.6 702.6 84.6 701.1 86.1 700.9 87.1 698.1 90.4 696.9 92.9 692.1 99.1 691.1 101.1 686.4 107.1 685.4 106.9 682.1 102.9 680.9 100.4 677.1 95.6 671.9 87.4 671.1 86.9 659.6 69.1 658.6 68.4 611.9 68.1Z"]; // A (3 pieces), d, r, i, x
  const LOGO_GRADIENT = { x1: 13.9, y1: 48.4, x2: 110.0, y2: 383.5, stops: [[0.0, "#21f0f9"], [0.125, "#2adef5"], [0.25, "#39b2ed"], [0.375, "#4596ea"], [0.5, "#557ce3"], [0.625, "#686ade"], [0.75, "#805edc"], [0.875, "#a152df"], [1.0, "#b944e0"]] };
  const logoSVG = (id) => `<svg viewBox="${LOGO_VIEWBOX}" fill="none" aria-hidden="true"><defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${LOGO_GRADIENT.x1}" y1="${LOGO_GRADIENT.y1}" x2="${LOGO_GRADIENT.x2}" y2="${LOGO_GRADIENT.y2}">${LOGO_GRADIENT.stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient></defs><g fill="url(#${id})">${LOGO_PATHS.map((d) => `<path fill-rule="evenodd" d="${d}"/>`).join('')}</g></svg>`;
  window.__adrixLogo = { viewBox: LOGO_VIEWBOX, paths: LOGO_PATHS, gradient: LOGO_GRADIENT };
  const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 18 18 6M18 6H8.5M18 6v9.5"/></svg>';
  const EMAIL = 'hello@adrix.agency'; // PLACEHOLDER — replace with the real address

  // NEWSLETTER: paste your Mailchimp embedded-form action URL between the quotes.
  // Mailchimp → Audience → Signup forms → Embedded forms → copy the <form action="..."> URL,
  // e.g. 'https://yourname.us21.list-manage.com/subscribe/post?u=abc123&id=def456&f_id=00a1b2'
  const MAILCHIMP_URL = '';

  const NAV = [
    { href: 'services.html', label: 'Services', key: 'services' },
    { href: 'work.html', label: 'Work', key: 'work' },
    { href: 'about.html', label: 'About', key: 'about' },
    { href: 'testimonials.html', label: 'Clients', key: 'testimonials' },
    { href: 'pricing.html', label: 'Pricing', key: 'pricing' },
    { href: 'blog.html', label: 'Insights', key: 'blog' },
  ];
  const SOCIALS = [
    { href: 'https://instagram.com/', label: 'Instagram' },
    { href: 'https://linkedin.com/', label: 'LinkedIn' },
    { href: 'https://x.com/', label: 'X' },
    { href: 'https://behance.net/', label: 'Behance' },
  ];

  const page = document.body.dataset.page || '';

  /* ---------------------------------------------------------
     Layout injection
     --------------------------------------------------------- */
  function upgradeButtons(scope = document) {
    $$('[data-btn]', scope).forEach((el) => {
      if (el.dataset.upgraded) return;
      const label = el.textContent.trim();
      el.classList.add('btn');
      el.innerHTML = `<span class="btn__label"><span data-text="${label}">${label}</span></span><span class="btn__icon">${ARROW}</span>`;
      el.dataset.upgraded = '1';
    });
  }

  function renderLayout() {
    const navLinks = NAV.map((n) => `<a href="${n.href}"${n.key === page ? ' aria-current="page"' : ''}>${n.label}</a>`).join('');
    const menuLinks = [{ href: 'index.html', label: 'Home', key: 'home' }, ...NAV, { href: 'contact.html', label: 'Contact', key: 'contact' }]
      .map((n, i) => `<a href="${n.href}"${n.key === page ? ' aria-current="page"' : ''}><span>${n.label}</span><small>0${i + 1}</small></a>`).join('');
    const socials = SOCIALS.map((s) => `<a href="${s.href}" target="_blank" rel="noopener">${s.label}</a>`).join('');

    const header = $('#site-header');
    if (header) {
      header.outerHTML = `
      <a class="skip-link" href="#main">Skip to content</a>
      <header class="site-header" id="header">
        <div class="container">
          <a class="logo" href="index.html" aria-label="Adrix — home">${logoSVG('lg-h')}</a>
          <nav class="nav" aria-label="Primary"><span class="nav__pill" aria-hidden="true"></span>${navLinks}</nav>
          <div class="header-actions">
            <span data-magnetic><a class="btn btn--primary btn--sm" data-btn href="contact.html">Start a project</a></span>
            <button class="menu-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="menu"><span></span><span></span></button>
          </div>
        </div>
      </header>
      <div class="menu" id="menu" aria-hidden="true">
        <nav class="menu__links" aria-label="Mobile">${menuLinks}</nav>
        <div class="menu__foot"><a href="mailto:${EMAIL}">${EMAIL}</a><div class="socials">${socials}</div></div>
      </div>`;
    }

    const footer = $('#site-footer');
    if (footer) {
      footer.outerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer__grid">
            <div class="footer__col footer__news">
              <h4>The Adrix Dispatch</h4>
              <p>One sharp email a month: growth experiments, creative teardowns and what's working in paid right now.</p>
              <form class="newsletter" data-newsletter>
                <label class="visually-hidden" for="nl-email">Email address</label>
                <input id="nl-email" type="email" name="email" placeholder="you@brand.com" required>
                <button type="submit" aria-label="Subscribe">${ARROW}</button>
              </form>
            </div>
            <div class="footer__col"><h4>Sitemap</h4><ul>
              <li><a href="index.html">Home</a></li>${NAV.map((n) => `<li><a href="${n.href}">${n.label}</a></li>`).join('')}<li><a href="contact.html">Contact</a></li>
            </ul></div>
            <div class="footer__col"><h4>Services</h4><ul>
              <li><a href="services.html#brand">Brand strategy</a></li>
              <li><a href="services.html#performance">Performance media</a></li>
              <li><a href="services.html#social">Social &amp; content</a></li>
              <li><a href="services.html#web">Web &amp; CRO</a></li>
              <li><a href="services.html#seo">SEO</a></li>
              <li><a href="services.html#video">Video &amp; motion</a></li>
            </ul></div>
            <div class="footer__col"><h4>Say hello</h4><ul>
              <li><a href="mailto:${EMAIL}">${EMAIL}</a></li>
              <li><a href="contact.html">Book a discovery call</a></li>
              ${SOCIALS.map((s) => `<li><a href="${s.href}" target="_blank" rel="noopener">${s.label}</a></li>`).join('')}
            </ul></div>
          </div>
        </div>
        <div class="footer__wordmark" aria-hidden="true">${logoSVG('lg-f')}</div>
        <div class="container footer__bottom">
          <span>© <span data-year></span> Adrix. All rights reserved.</span>
          <span>Brand · Performance · Content</span>
          <a href="#main" data-scroll-top>Back to top ↑</a>
        </div>
      </footer>`;
    }

    // Global overlays
    const firstVisit = !sessionStorage.getItem('adrix-visited');
    const usePreloader = firstVisit && !reduce;
    const overlays = document.createElement('div');
    overlays.innerHTML = `
      <div class="preloader${usePreloader ? ' is-active' : ''}" aria-hidden="true">
        <div class="preloader__logo">${logoSVG('lg-p')}</div>
        <div class="preloader__meta mono muted">Brand · Performance · Content</div>
        <div class="preloader__count">0</div>
        <div class="preloader__bar"></div>
      </div>
      <div class="transition${usePreloader || reduce ? '' : ' is-covering'}" aria-hidden="true">${'<div class="transition__col"></div>'.repeat(5)}</div>
      <div class="transition__logo" aria-hidden="true">${logoSVG('lg-t')}</div>
      <div class="cursor" aria-hidden="true"></div>
      <div class="cursor-follower" aria-hidden="true"><span class="cursor-follower__label"></span></div>`;
    while (overlays.firstElementChild) document.body.appendChild(overlays.firstElementChild);
    sessionStorage.setItem('adrix-visited', '1');

    $$('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));
    return usePreloader;
  }

  upgradeButtons();
  const usePreloader = renderLayout();
  upgradeButtons();
  root.classList.add('ready');

  if (!window.gsap) {
    // Library failed to load — show the static site.
    root.classList.remove('js');
    return;
  }

  const { gsap } = window;
  const plugins = [window.ScrollTrigger, window.SplitText, window.Flip].filter(Boolean);
  gsap.registerPlugin(...plugins);
  const ST = window.ScrollTrigger;
  gsap.defaults({ ease: 'expo.out', duration: 1.1 });

  /* ---------------------------------------------------------
     Smooth scroll (Lenis) synced to GSAP
     --------------------------------------------------------- */
  let lenis = null;
  if (window.Lenis && !reduce) {
    lenis = new window.Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    window.__lenis = lenis;
    lenis.on('scroll', ST.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  const scrollTo = (target) => (lenis ? lenis.scrollTo(target, { offset: -90, duration: 1.4 }) : (typeof target === 'number' ? window.scrollTo({ top: target, behavior: 'smooth' }) : target.scrollIntoView({ behavior: 'smooth' })));

  /* ---------------------------------------------------------
     Enter queue (runs after preloader / page transition)
     --------------------------------------------------------- */
  let entered = false;
  const enterQueue = [];
  const whenEntered = (fn) => (entered ? fn() : enterQueue.push(fn));
  function enter() {
    entered = true;
    window.__adrixEntered = true;
    document.dispatchEvent(new CustomEvent('adrix:enter'));
    enterQueue.splice(0).forEach((fn) => fn());
    if (lenis) lenis.start();
  }
  const fontsReady = Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(), new Promise((r) => setTimeout(r, 1800))]);

  /* ---------------------------------------------------------
     Preloader & page transitions
     --------------------------------------------------------- */
  function runPreloader() {
    const pre = $('.preloader');
    const count = $('.preloader__count', pre);
    const letters = $$('.preloader__logo svg path, .preloader__logo svg text', pre);
    const counter = { v: 0 };
    if (lenis) lenis.stop();
    const tl = gsap.timeline();
    tl.from(letters, { yPercent: 120, opacity: 0, stagger: 0.07, duration: 1.2, ease: 'expo.out' })
      .to(counter, { v: 100, duration: 1.8, ease: 'power2.inOut', onUpdate: () => (count.textContent = Math.round(counter.v)) }, 0)
      .to('.preloader__bar', { scaleX: 1, duration: 1.8, ease: 'power2.inOut' }, 0)
      .to(letters, { yPercent: -110, stagger: 0.04, duration: 0.7, ease: 'expo.in' }, '+=0.1')
      .to([count, '.preloader__meta'], { opacity: 0, duration: 0.4 }, '<')
      .to(pre, { clipPath: 'inset(0 0 100% 0)', duration: 1.1, ease: 'expo.inOut' }, '-=0.15')
      .add(enter, '-=0.6')
      .set(pre, { display: 'none' });
  }

  function revealPage() {
    const tr = $('.transition');
    if (!tr.classList.contains('is-covering')) return fontsReady.then(enter);
    const cols = $$('.transition__col', tr);
    gsap.set(cols, { scaleY: 1 });
    tr.classList.remove('is-covering');
    fontsReady.then(() => {
      gsap.timeline()
        .to(cols, { scaleY: 0, transformOrigin: 'top', duration: 0.8, ease: 'expo.inOut', stagger: 0.05 })
        .add(enter, 0.35);
    });
  }

  function setupLinkTransitions() {
    const tr = $('.transition');
    const cols = $$('.transition__col', tr);
    const logo = $('.transition__logo');
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href]');
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      if (a.target === '_blank' || a.hasAttribute('download')) return;
      const href = a.getAttribute('href');
      if (!href || href.startsWith('mailto:') || href.startsWith('tel:')) return;
      const url = new URL(a.href, location.href);
      if (url.protocol !== location.protocol || url.host !== location.host) return;
      // Same-page hash links → smooth scroll
      if (url.pathname === location.pathname && url.hash) {
        const t = url.hash.length > 1 ? $(url.hash) : null;
        e.preventDefault();
        if (url.hash === '#main' || !t) scrollTo(0); else scrollTo(t);
        closeMenu();
        return;
      }
      if (url.pathname === location.pathname) return;
      e.preventDefault();
      if (reduce) { location.href = url.href; return; }
      gsap.timeline({ onComplete: () => (location.href = url.href) })
        .set(cols, { transformOrigin: 'bottom' })
        .to(cols, { scaleY: 1, duration: 0.7, ease: 'expo.inOut', stagger: 0.05 })
        .to(logo, { opacity: 1, duration: 0.3 }, '-=0.25');
    });
    window.addEventListener('pageshow', (e) => {
      if (e.persisted) { gsap.set(cols, { scaleY: 0 }); gsap.set(logo, { opacity: 0 }); }
    });
  }

  /* ---------------------------------------------------------
     Header, nav pill, menu
     --------------------------------------------------------- */
  let menuOpen = false;
  let menuTl = null;
  function closeMenu() { if (menuOpen) toggleMenu(false); }
  function toggleMenu(force) {
    const open = typeof force === 'boolean' ? force : !menuOpen;
    if (open === menuOpen) return;
    menuOpen = open;
    const menu = $('#menu');
    const btn = $('.menu-toggle');
    root.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', open);
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.setAttribute('aria-hidden', !open);
    if (menuTl) menuTl.kill();
    if (open) {
      $('#header').classList.remove('is-hidden');
      if (lenis) lenis.stop();
      menuTl = gsap.timeline()
        .set(menu, { visibility: 'visible' })
        .to(menu, { clipPath: 'inset(0 0 0% 0)', duration: 0.9, ease: 'expo.inOut' })
        .fromTo($$('.menu__links a span', menu), { yPercent: 110 }, { yPercent: 0, stagger: 0.05, duration: 1 }, '-=0.45')
        .fromTo('.menu__foot', { opacity: 0 }, { opacity: 1, duration: 0.6 }, '-=0.7');
    } else {
      if (lenis) lenis.start();
      menuTl = gsap.timeline()
        .to(menu, { clipPath: 'inset(0 0 100% 0)', duration: 0.8, ease: 'expo.inOut' })
        .set(menu, { visibility: 'hidden' });
    }
  }

  function setupHeader() {
    const header = $('#header');
    if (!header) return;
    ST.create({
      start: 0, end: 'max',
      onUpdate(self) {
        const y = self.scroll();
        header.classList.toggle('is-scrolled', y > 40);
        if (!menuOpen) header.classList.toggle('is-hidden', self.direction === 1 && y > 320);
      },
    });
    const nav = $('.nav', header);
    const pill = $('.nav__pill', header);
    if (nav && pill) {
      $$('a', nav).forEach((a) => a.addEventListener('mouseenter', () => {
        gsap.to(pill, { x: a.offsetLeft, width: a.offsetWidth, duration: 0.5, ease: 'expo.out' });
      }));
      const first = $('a', nav);
      gsap.set(pill, { x: first.offsetLeft, width: first.offsetWidth });
    }
    $('.menu-toggle').addEventListener('click', () => toggleMenu());
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });
    $$('[data-scroll-top]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); scrollTo(0); }));
  }

  /* ---------------------------------------------------------
     Cursor, magnetic, spotlight, tilt
     --------------------------------------------------------- */
  function setupCursor() {
    if (isTouch || reduce) return;
    const dot = $('.cursor');
    const fol = $('.cursor-follower');
    const label = $('.cursor-follower__label');
    const dx = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3' });
    const dy = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3' });
    const fx = gsap.quickTo(fol, 'x', { duration: 0.55, ease: 'power3' });
    const fy = gsap.quickTo(fol, 'y', { duration: 0.55, ease: 'power3' });
    gsap.set([dot, fol], { x: innerWidth / 2, y: innerHeight / 2 });
    window.addEventListener('pointermove', (e) => { dx(e.clientX); dy(e.clientY); fx(e.clientX); fy(e.clientY); });
    document.addEventListener('pointerover', (e) => {
      const lab = e.target.closest('[data-cursor-label]');
      if (lab) { label.textContent = lab.dataset.cursorLabel; fol.classList.add('is-label'); fol.classList.remove('is-hover'); return; }
      if (e.target.closest('a, button, [data-cursor], label, input, textarea')) fol.classList.add('is-hover');
    });
    document.addEventListener('pointerout', (e) => {
      const to = e.relatedTarget;
      if (!to || !to.closest || !to.closest('[data-cursor-label]')) fol.classList.remove('is-label');
      if (!to || !to.closest || !to.closest('a, button, [data-cursor], label, input, textarea')) fol.classList.remove('is-hover');
    });
    document.addEventListener('mouseleave', () => gsap.to([dot, fol], { opacity: 0, duration: 0.3 }));
    document.addEventListener('mouseenter', () => gsap.to([dot, fol], { opacity: 1, duration: 0.3 }));
  }

  function setupMagnetic() {
    if (isTouch || reduce) return;
    $$('[data-magnetic]').forEach((el) => {
      const strength = parseFloat(el.dataset.magnetic) || 0.35;
      const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3' });
      const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3' });
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - r.left - r.width / 2) * strength);
        yTo((e.clientY - r.top - r.height / 2) * strength);
      });
      el.addEventListener('pointerleave', () => {
        gsap.to(el, { x: 0, y: 0, duration: 1.2, ease: 'elastic.out(1, 0.35)' });
      });
    });
  }

  function setupSpotlight() {
    $$('.spotlight').forEach((el) => el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    }));
  }

  function setupTilt() {
    if (isTouch || reduce) return;
    $$('[data-tilt]').forEach((el) => {
      gsap.set(el, { transformPerspective: 900 });
      const rx = gsap.quickTo(el, 'rotationX', { duration: 0.8, ease: 'power3' });
      const ry = gsap.quickTo(el, 'rotationY', { duration: 0.8, ease: 'power3' });
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        ry(((e.clientX - r.left) / r.width - 0.5) * 8);
        rx(-((e.clientY - r.top) / r.height - 0.5) * 8);
      });
      el.addEventListener('pointerleave', () => { rx(0); ry(0); });
    });
  }

  /* ---------------------------------------------------------
     Text: split reveals, scrub words, scramble
     --------------------------------------------------------- */
  const SCRAMBLE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+/';
  function scramble(el, dur = 800) {
    const final = el.dataset.final || (el.dataset.final = el.textContent);
    const start = performance.now();
    cancelAnimationFrame(el._raf);
    const tick = (now) => {
      const p = Math.min((now - start) / dur, 1);
      const shown = Math.floor(p * final.length);
      let out = '';
      for (let i = 0; i < final.length; i++) {
        const c = final[i];
        out += i < shown || c === ' ' ? c : SCRAMBLE[(Math.random() * SCRAMBLE.length) | 0];
      }
      el.textContent = out;
      if (p < 1) el._raf = requestAnimationFrame(tick);
    };
    el._raf = requestAnimationFrame(tick);
  }

  function setupText() {
    const SplitText = window.SplitText;

    // Hero titles: animate after the page has entered
    $$('[data-hero-split]').forEach((el) => {
      if (!SplitText || reduce) return;
      SplitText.create(el, {
        type: 'lines', mask: 'lines', linesClass: 'split-line', autoSplit: true,
        onSplit(self) {
          if (el._introDone) return;
          gsap.set(self.lines, { yPercent: 115 });
          whenEntered(() => {
            el._introDone = true;
            gsap.to(self.lines, { yPercent: 0, duration: 1.5, ease: 'expo.out', stagger: 0.1, delay: 0.05 });
          });
        },
      });
    });

    // Scroll-in line reveals
    $$('[data-split]').forEach((el) => {
      if (!SplitText || reduce) return;
      SplitText.create(el, {
        type: 'lines', mask: 'lines', linesClass: 'split-line', autoSplit: true,
        onSplit(self) {
          return gsap.from(self.lines, {
            yPercent: 115, duration: 1.3, ease: 'expo.out', stagger: 0.09,
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          });
        },
      });
    });

    // Word-by-word scrub (manifesto)
    $$('[data-scrub-words]').forEach((el) => {
      if (!SplitText || reduce) return;
      SplitText.create(el, {
        type: 'words', autoSplit: true,
        onSplit(self) {
          return gsap.fromTo(self.words, { opacity: 0.12 }, {
            opacity: 1, stagger: 0.1, ease: 'none',
            scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 40%', scrub: true },
          });
        },
      });
    });

    // Hero fades
    const heroFades = $$('[data-hero-fade]');
    if (heroFades.length && !reduce) {
      gsap.set(heroFades, { y: 30, opacity: 0 });
      whenEntered(() => gsap.to(heroFades, { y: 0, opacity: 1, duration: 1.3, stagger: 0.08, delay: 0.35, clearProps: 'transform' }));
    }

    // Scramble: eyebrows on view, [data-scramble] on hover
    if (!reduce) {
      $$('.eyebrow').forEach((el) => {
        ST.create({ trigger: el, start: 'top 92%', once: true, onEnter: () => (entered ? scramble(el) : whenEntered(() => scramble(el))) });
      });
      $$('[data-scramble]').forEach((el) => el.addEventListener('mouseenter', () => scramble(el, 500)));
    }
  }

  /* ---------------------------------------------------------
     Generic reveals, parallax, counters
     --------------------------------------------------------- */
  function setupReveals() {
    if (reduce) return;
    $$('[data-reveal]').forEach((el) => {
      gsap.from(el, { y: 50, opacity: 0, duration: 1.3, delay: parseFloat(el.dataset.reveal) || 0, clearProps: 'transform,opacity', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
    });
    $$('[data-reveal-group]').forEach((group) => {
      const items = Array.from(group.children);
      gsap.from(items, { y: 60, opacity: 0, duration: 1.3, stagger: 0.09, clearProps: 'transform,opacity', scrollTrigger: { trigger: group, start: 'top 88%', once: true } });
    });
    $$('[data-clip-reveal]').forEach((el) => {
      gsap.fromTo(el, { clipPath: 'inset(18% 12% 18% 12% round 28px)' }, { clipPath: 'inset(0% 0% 0% 0% round 22px)', ease: 'none', scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 35%', scrub: true } });
    });
    $$('[data-parallax]').forEach((el) => {
      const amt = parseFloat(el.dataset.parallax) || 10;
      gsap.fromTo(el, { yPercent: -amt }, { yPercent: amt, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
  }

  function setupCounters() {
    $$('[data-count]').forEach((el) => {
      const target = parseFloat(el.dataset.count);
      const dec = parseInt(el.dataset.decimals || '0', 10);
      const fmt = (v) => v.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });
      if (reduce) { el.textContent = fmt(target); return; }
      const o = { v: 0 };
      el.textContent = fmt(0);
      gsap.to(o, { v: target, duration: 2.2, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true }, onUpdate: () => (el.textContent = fmt(o.v)) });
    });
  }

  /* ---------------------------------------------------------
     Velocity marquees
     --------------------------------------------------------- */
  function setupMarquees() {
    $$('.marquee').forEach((m) => {
      const track = $('.marquee__track', m);
      const group = $('.marquee__group', track);
      if (!group) return;
      const w0 = group.offsetWidth || 1;
      const copies = Math.max(2, Math.ceil((innerWidth * 2) / w0) + 1);
      for (let i = 1; i < copies; i++) { const c = group.cloneNode(true); c.setAttribute('aria-hidden', 'true'); track.appendChild(c); }
      if (reduce) return;
      const rowDir = m.dataset.reverse !== undefined ? -1 : 1;
      const speed = parseFloat(m.dataset.speed) || 0.6;
      let x = rowDir === 1 ? 0 : -w0;
      let w = w0;
      let vel = 0;
      let dir = 1;
      let visible = false;
      new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(m);
      window.addEventListener('resize', () => (w = group.offsetWidth || w));
      gsap.ticker.add((t, dt) => {
        if (!visible) return;
        const f = dt / 16.67;
        x -= speed * f * rowDir * dir * (1 + Math.abs(vel));
        x = gsap.utils.wrap(-w, 0, x);
        track.style.transform = `translate3d(${x}px,0,0)`;
        vel *= 0.93;
      });
      ST.create({
        trigger: m, start: 'top bottom', end: 'bottom top',
        onUpdate(self) { vel = gsap.utils.clamp(-8, 8, self.getVelocity() / 250); dir = self.direction; },
      });
    });
  }

  /* ---------------------------------------------------------
     Pinned horizontal services
     --------------------------------------------------------- */
  function setupHScroll() {
    const sec = $('[data-hscroll]');
    if (!sec || reduce) return;
    const track = $('.hscroll__track', sec);
    const bar = $('.hscroll__progress span', sec);
    const mm = gsap.matchMedia();
    mm.add('(min-width: 901px)', () => {
      const dist = () => Math.max(0, track.scrollWidth - innerWidth);
      const tween = gsap.to(track, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: {
          trigger: sec, start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: 1, invalidateOnRefresh: true,
          onUpdate: (s) => bar && gsap.set(bar, { scaleX: s.progress }),
        },
      });
      $$('.svc-card', track).forEach((card, i) => {
        if (i < 2) return;
        gsap.from(card, { rotate: 5, yPercent: 12, opacity: 0.4, ease: 'none', scrollTrigger: { containerAnimation: tween, trigger: card, start: 'left 105%', end: 'left 60%', scrub: true } });
      });
    });
  }

  /* ---------------------------------------------------------
     Stacked cards
     --------------------------------------------------------- */
  function setupStack() {
    const cards = $$('.stack-card');
    if (!cards.length || reduce) return;
    cards.forEach((card, i) => {
      const next = cards[i + 1];
      if (!next) return;
      const inner = $('.stack-card__inner', card);
      const shade = $('.stack-card__shade', card);
      gsap.to(inner, { scale: 0.9, rotationX: 6, transformPerspective: 1400, ease: 'none', scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 15%', scrub: true } });
      if (shade) gsap.to(shade, { opacity: 0.55, ease: 'none', scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 15%', scrub: true } });
    });
  }

  /* ---------------------------------------------------------
     Process rail
     --------------------------------------------------------- */
  function setupProcess() {
    $$('.process__list').forEach((list) => {
      const rail = $('.process__rail span', list);
      if (rail) gsap.to(rail, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: list, start: 'top 60%', end: 'bottom 60%', scrub: true } });
      $$('.process__step', list).forEach((step) => {
        ST.create({ trigger: step, start: 'top 62%', onEnter: () => step.classList.add('is-active'), onLeaveBack: () => step.classList.remove('is-active') });
      });
    });
  }

  /* ---------------------------------------------------------
     Draggable 3D testimonial ring
     --------------------------------------------------------- */
  function setupRing() {
    $$('[data-ring]').forEach((el) => {
      const track = $('.ring__track', el);
      const cards = $$('.quote-card', track);
      const n = cards.length;
      if (!n) return;
      const step = 360 / n;
      let radius = 500;
      let rot = 0;
      let vel = 0;
      let dragging = false;
      let lastX = 0;
      let visible = false;
      const layout = () => {
        const w = cards[0].offsetWidth;
        radius = Math.round((n * (w + 40)) / (2 * Math.PI));
        cards.forEach((c, i) => (c.style.transform = `rotateY(${i * step}deg) translateZ(${radius}px)`));
      };
      const render = () => {
        track.style.transform = `translateZ(${-radius}px) rotateY(${rot}deg)`;
        cards.forEach((c, i) => {
          const a = (((i * step + rot) % 360) + 360) % 360;
          const d = Math.min(a, 360 - a) / 180;
          c.style.opacity = (1 - d * 0.85).toFixed(3);
        });
      };
      layout(); render();
      window.addEventListener('resize', () => { layout(); render(); });
      new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(el);
      el.addEventListener('pointerdown', (e) => { dragging = true; lastX = e.clientX; vel = 0; el.setPointerCapture(e.pointerId); });
      el.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const dx = e.clientX - lastX; lastX = e.clientX;
        rot += dx * 0.18; vel = dx * 0.18; render();
      });
      const release = () => (dragging = false);
      el.addEventListener('pointerup', release);
      el.addEventListener('pointercancel', release);
      el.setAttribute('tabindex', '0');
      el.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') { vel = 2.6; e.preventDefault(); }
        if (e.key === 'ArrowRight') { vel = -2.6; e.preventDefault(); }
      });
      gsap.ticker.add((t, dt) => {
        if (!visible || dragging) return;
        const f = dt / 16.67;
        rot += vel * f;
        vel *= Math.pow(0.95, f);
        if (Math.abs(vel) < 0.05 && !reduce) rot -= 0.06 * f;
        render();
      });
    });
  }

  /* ---------------------------------------------------------
     Accordions (services list, FAQ)
     --------------------------------------------------------- */
  function setupAccordions() {
    $$('[data-acc-item]').forEach((item) => {
      const btn = $('[data-acc-trigger]', item);
      const body = $('[data-acc-body]', item);
      if (!btn || !body) return;
      btn.setAttribute('aria-expanded', 'false');
      if (item.hasAttribute('data-open')) { item.classList.add('is-open'); body.style.height = 'auto'; btn.setAttribute('aria-expanded', 'true'); }
      btn.addEventListener('click', () => {
        const open = !item.classList.contains('is-open');
        const group = item.closest('[data-accordion]');
        if (open && group && group.dataset.accordion === 'single') {
          $$('[data-acc-item].is-open', group).forEach((o) => { if (o !== item) $('[data-acc-trigger]', o).click(); });
        }
        item.classList.toggle('is-open', open);
        btn.setAttribute('aria-expanded', open);
        gsap.to(body, { height: open ? 'auto' : 0, duration: 0.8, ease: 'expo.inOut', onComplete: () => ST.refresh() });
        if (open) gsap.from($$('li, p', body), { y: 20, opacity: 0, stagger: 0.04, duration: 0.9, delay: 0.2, clearProps: 'transform,opacity' });
      });
    });
    // Deep links like services.html#seo open + scroll to that item
    const target = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    if (target && target.hasAttribute('data-acc-item')) {
      whenEntered(() => setTimeout(() => {
        if (!target.classList.contains('is-open')) $('[data-acc-trigger]', target).click();
        setTimeout(() => scrollTo(target), 300);
      }, 400));
    }
  }

  /* ---------------------------------------------------------
     Filters with Flip (work, blog)
     --------------------------------------------------------- */
  function setupFilters() {
    $$('[data-filter-group]').forEach((group) => {
      const scope = group.closest('[data-filter-scope]') || document;
      const items = $$('[data-cats]', scope);
      const chips = $$('[data-filter]', group);
      chips.forEach((chip) => {
        const f = chip.dataset.filter;
        const countable = items.filter((it) => !it.closest('.work-index'));
        const count = f === 'all' ? countable.length : countable.filter((it) => it.dataset.cats.split(' ').includes(f)).length;
        const sup = document.createElement('sup'); sup.textContent = count; chip.appendChild(sup);
        chip.setAttribute('aria-pressed', chip.classList.contains('is-active'));
        chip.addEventListener('click', () => {
          chips.forEach((c) => { c.classList.toggle('is-active', c === chip); c.setAttribute('aria-pressed', c === chip); });
          gsap.killTweensOf(items);
          gsap.set(items, { clearProps: 'transform,opacity' });
          const state = window.Flip ? window.Flip.getState(items) : null;
          items.forEach((it) => { it.style.display = f === 'all' || it.dataset.cats.split(' ').includes(f) ? '' : 'none'; });
          if (state && !reduce) {
            window.Flip.from(state, {
              duration: 0.8, ease: 'expo.inOut', scale: true, absolute: true, nested: true,
              onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.8 }),
              onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.85, duration: 0.5 }),
              onComplete: () => ST.refresh(),
            });
          } else ST.refresh();
        });
      });
    });

    // Grid / index view toggle
    const toggle = $('[data-view-toggle]');
    if (toggle) {
      const grid = $('.work-grid');
      const index = $('.work-index');
      $$('button', toggle).forEach((b) => b.addEventListener('click', () => {
        $$('button', toggle).forEach((x) => x.classList.toggle('is-active', x === b));
        const showIndex = b.dataset.view === 'index';
        grid.style.display = showIndex ? 'none' : '';
        index.classList.toggle('is-visible', showIndex);
        const targets = (showIndex ? $$('.work-row', index) : $$('.work-card', grid)).filter((c) => c.style.display !== 'none');
        const prev = $('.hover-preview');
        if (prev) gsap.to(prev, { opacity: 0, scale: 0.6, duration: 0.3 });
        gsap.killTweensOf(targets);
        if (!reduce) gsap.fromTo(targets, { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.05, duration: 1, clearProps: 'transform,opacity' });
        ST.refresh();
      }));
    }
  }

  /* ---------------------------------------------------------
     Cursor-following hover preview (work index)
     --------------------------------------------------------- */
  function setupHoverPreview() {
    const prev = $('.hover-preview');
    if (!prev || isTouch) return;
    const xTo = gsap.quickTo(prev, 'x', { duration: 0.7, ease: 'power3' });
    const yTo = gsap.quickTo(prev, 'y', { duration: 0.7, ease: 'power3' });
    const rTo = gsap.quickTo(prev, 'rotation', { duration: 0.8, ease: 'power3' });
    let lastX = 0;
    window.addEventListener('pointermove', (e) => { xTo(e.clientX); yTo(e.clientY); rTo(gsap.utils.clamp(-12, 12, (e.clientX - lastX) * 0.6)); lastX = e.clientX; });
    $$('[data-preview]').forEach((row) => {
      row.addEventListener('pointerenter', () => {
        $$('.art', prev).forEach((a) => a.classList.toggle('is-active', a.dataset.art === row.dataset.preview));
        gsap.to(prev, { opacity: 1, scale: 1, duration: 0.6, ease: 'expo.out' });
      });
      row.addEventListener('pointerleave', () => gsap.to(prev, { opacity: 0, scale: 0.6, duration: 0.5, ease: 'expo.out' }));
    });
    gsap.set(prev, { xPercent: -50, yPercent: -50 });
  }

  /* ---------------------------------------------------------
     Pricing toggle
     --------------------------------------------------------- */
  function setupBilling() {
    const wrap = $('[data-billing]');
    if (!wrap) return;
    const btns = $$('button', wrap);
    const pill = $('.billing__pill', wrap);
    const move = (b) => gsap.to(pill, { x: b.offsetLeft - btns[0].offsetLeft, width: b.offsetWidth, duration: 0.6, ease: 'expo.out' });
    gsap.set(pill, { width: btns[0].offsetWidth });
    btns.forEach((b) => b.addEventListener('click', () => {
      btns.forEach((x) => x.classList.toggle('is-active', x === b));
      move(b);
      const mode = b.dataset.mode;
      $$('[data-price]').forEach((el) => {
        const to = parseFloat(el.dataset[mode]);
        const o = { v: parseFloat(el.textContent.replace(/,/g, '')) || 0 };
        gsap.to(o, { v: to, duration: 0.9, ease: 'expo.out', onUpdate: () => (el.textContent = Math.round(o.v).toLocaleString('en-US')) });
      });
      $$('[data-period]').forEach((el) => (el.textContent = el.dataset[mode]));
    }));
  }

  /* ---------------------------------------------------------
     Forms
     --------------------------------------------------------- */
  function setupForms() {
    // Contact form → Web3Forms (https://web3forms.com). The access key lives in a hidden
    // input in contact.html; your inbox address is stored at Web3Forms, not in this code.
    $$('[data-form]').forEach((form) => {
      const btn = $('button[type="submit"]', form);
      const label = btn && $('.btn__label span', btn);
      const errorBox = $('.form__error', form);
      const setBusy = (busy) => {
        if (!btn) return;
        btn.disabled = busy;
        form.setAttribute('aria-busy', busy);
        if (label) { const t = busy ? 'Sending…' : 'Send enquiry'; label.textContent = t; label.dataset.text = t; }
      };
      const showError = (msg) => {
        if (!errorBox) return alert(msg);
        errorBox.querySelector('[data-error-text]').textContent = msg;
        errorBox.hidden = false;
        if (!reduce) gsap.fromTo(errorBox, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 });
      };

      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (errorBox) errorBox.hidden = true;
        if (!form.reportValidity()) return;

        const endpoint = form.dataset.endpoint;
        const key = (form.elements.access_key && form.elements.access_key.value) || '';
        if (!endpoint || !key || key.startsWith('YOUR_')) {
          console.warn('[Adrix] Contact form is not connected: add your Web3Forms access key in contact.html.');
          showError('Our contact form is being set up. Please email us directly for now.');
          return;
        }

        // Build JSON so multi-select checkboxes arrive as one readable line
        const data = {};
        new FormData(form).forEach((v, k) => { data[k] = data[k] ? `${data[k]}, ${v}` : v; });
        if (data.botcheck) return; // honeypot ticked → silently drop the bot
        delete data.botcheck;
        if (data.name) data.subject = `New enquiry from ${data.name}${data.company ? ` (${data.company})` : ''} — Adrix website`;

        setBusy(true);
        try {
          const res = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify(data),
          });
          const json = await res.json().catch(() => ({}));
          if (!res.ok || json.success === false) throw new Error(json.message || res.statusText);
          form.classList.add('is-sent');
          const s = $('.form__success', form);
          if (s && !reduce) gsap.from(s.children, { y: 40, opacity: 0, stagger: 0.08, duration: 1.1 });
          ST.refresh();
        } catch (err) {
          console.error('[Adrix] Form submission failed:', err);
          showError('Sorry, your message could not be sent. Please try again in a moment or email us directly.');
          setBusy(false);
        }
      });
    });
    // Newsletter forms → Mailchimp (JSONP endpoint, works on static hosting without a backend)
    $$('[data-newsletter]').forEach((form) => {
      const input = $('input[type="email"]', form);
      const btn = $('button[type="submit"]', form);
      const msg = document.createElement('p');
      msg.className = 'newsletter__msg';
      msg.setAttribute('role', 'status');
      msg.setAttribute('aria-live', 'polite');
      form.insertAdjacentElement('afterend', msg);
      const say = (text, type) => {
        msg.textContent = text;
        msg.className = `newsletter__msg${type ? ` is-${type}` : ''}`;
        if (!reduce && text) gsap.fromTo(msg, { y: 8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 });
      };

      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        say('');
        if (!form.reportValidity()) return;
        if (!MAILCHIMP_URL) {
          console.warn('[Adrix] Newsletter is not connected: set MAILCHIMP_URL at the top of js/main.js.');
          say('Sign-ups open soon. In the meantime, follow us on social.', 'error');
          return;
        }
        btn.disabled = true;
        form.setAttribute('aria-busy', 'true');
        say('Subscribing…');
        try {
          const res = await mailchimpSubscribe(input.value.trim());
          const text = String(res.msg || '').replace(/<[^>]*>/g, '').replace(/^\d+\s*-\s*/, '').trim();
          if (res.result === 'success') {
            form.reset();
            say(/confirm/i.test(text) ? 'Almost there: check your inbox to confirm ✓' : 'You’re on the list ✓', 'success');
          } else if (/already subscribed/i.test(text)) {
            say('You’re already on the list ✓', 'success');
          } else {
            say(text || 'That didn’t work. Please check your email and try again.', 'error');
          }
        } catch (err) {
          console.error('[Adrix] Newsletter sign-up failed:', err);
          say('Couldn’t reach the sign-up service. Please try again in a moment.', 'error');
        } finally {
          btn.disabled = false;
          form.removeAttribute('aria-busy');
        }
      });
    });
  }

  let mcCount = 0;
  function mailchimpSubscribe(email) {
    return new Promise((resolve, reject) => {
      const base = MAILCHIMP_URL.replace(/&amp;/g, '&').replace('/subscribe/post?', '/subscribe/post-json?');
      const url = new URL(base);
      const cb = `adrixMailchimp${Date.now()}_${++mcCount}`;
      const u = url.searchParams.get('u');
      const id = url.searchParams.get('id');
      url.searchParams.set('EMAIL', email);
      if (u && id) url.searchParams.set(`b_${u}_${id}`, ''); // Mailchimp's own bot trap, must be empty
      url.searchParams.set('c', cb);
      const script = document.createElement('script');
      const cleanup = () => { clearTimeout(timer); delete window[cb]; script.remove(); };
      const timer = setTimeout(() => { cleanup(); reject(new Error('timeout')); }, 12000);
      window[cb] = (data) => { cleanup(); resolve(data || {}); };
      script.onerror = () => { cleanup(); reject(new Error('network')); };
      script.src = url.toString();
      document.head.appendChild(script);
    });
  }

  /* ---------------------------------------------------------
     Footer wordmark, reading progress, misc
     --------------------------------------------------------- */
  function setupFooter() {
    const letters = $$('.footer__wordmark svg path');
    if (!letters.length || reduce) return;
    gsap.from(letters, { yPercent: 100, stagger: 0.06, ease: 'none', scrollTrigger: { trigger: '.site-footer', start: 'top 85%', end: 'bottom bottom', scrub: true } });
  }

  function setupReadingProgress() {
    const bar = $('.reading-progress');
    const prose = $('.prose');
    if (!bar || !prose) return;
    gsap.to(bar, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: prose, start: 'top 30%', end: 'bottom bottom', scrub: true } });
  }

  function setup404() {
    const code = $('.notfound__code');
    if (!code || reduce) return;
    const spans = $$('span', code);
    whenEntered(() => {
      gsap.from(spans, { yPercent: 100, rotate: () => gsap.utils.random(-25, 25), opacity: 0, stagger: 0.1, duration: 1.4, ease: 'expo.out' });
    });
    window.addEventListener('pointermove', (e) => {
      const nx = e.clientX / innerWidth - 0.5;
      const ny = e.clientY / innerHeight - 0.5;
      spans.forEach((s, i) => gsap.to(s, { x: nx * (i - 1) * 60, y: ny * (i - 1) * 40, rotate: nx * (i - 1) * 8, duration: 1, ease: 'power3' }));
    });
  }

  /* ---------------------------------------------------------
     Boot
     --------------------------------------------------------- */
  setupLinkTransitions();
  setupHeader();
  setupCursor();
  setupMagnetic();
  setupSpotlight();
  setupTilt();
  setupAccordions();
  setupFilters();
  setupHoverPreview();
  setupBilling();
  setupForms();
  setupReadingProgress();
  setup404();

  fontsReady.then(() => {
    setupText();
    setupReveals();
    setupCounters();
    setupMarquees();
    setupHScroll();
    setupStack();
    setupProcess();
    setupRing();
    setupFooter();
    ST.refresh();
  });

  if (usePreloader) runPreloader();
  else revealPage();

  window.addEventListener('load', () => ST.refresh());
})();
