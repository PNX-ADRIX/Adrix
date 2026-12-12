'use client';
/* Persistent chrome around every route: header, menu, footer, cursor and the column wipe
   between pages. Owns Lenis smooth scroll and intercepts internal links so a route change
   plays cover → navigate → reveal instead of a hard page load. */
import { useEffect, useRef, type ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Lenis from 'lenis';
import Logo, { Arrow } from './Logo';
import { EMAIL, NAV, SOCIALS, navKey } from '@/lib/brand';
import { gsap, ScrollTrigger as ST, env, enter, rt, scrollTo } from '@/lib/runtime';
import { initScope } from '@/lib/engine';

const $ = <T extends Element = HTMLElement>(s: string, c: ParentNode = document) => c.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, c: ParentNode = document) => Array.from(c.querySelectorAll<T>(s));

function Btn({ href, children, className = '' }: { href: string; children: string; className?: string }) {
  return (
    <a className={`btn ${className}`} href={href}>
      <span className="btn__label"><span data-text={children}>{children}</span></span>
      <span className="btn__icon"><Arrow /></span>
    </a>
  );
}

export default function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const key = navKey(pathname);
  const headerRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  const menuOpen = useRef(false);
  const menuTl = useRef<gsap.core.Timeline | null>(null);

  /* ---------- Menu ---------- */
  const toggleMenu = (force?: boolean) => {
    const open = typeof force === 'boolean' ? force : !menuOpen.current;
    if (open === menuOpen.current) return;
    menuOpen.current = open;
    const menu = $('#menu');
    const btn = $('.menu-toggle');
    if (!menu || !btn) return;
    document.documentElement.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.setAttribute('aria-hidden', String(!open));
    menuTl.current?.kill();
    if (open) {
      headerRef.current?.classList.remove('is-hidden');
      rt.lenis?.stop();
      menuTl.current = gsap.timeline()
        .set(menu, { visibility: 'visible' })
        .to(menu, { clipPath: 'inset(0 0 0% 0)', duration: 0.9, ease: 'expo.inOut' })
        .fromTo($$('.menu__links a span', menu), { yPercent: 110 }, { yPercent: 0, stagger: 0.05, duration: 1 }, '-=0.45')
        .fromTo('.menu__foot', { opacity: 0 }, { opacity: 1, duration: 0.6 }, '-=0.7');
    } else {
      rt.lenis?.start();
      menuTl.current = gsap.timeline()
        .to(menu, { clipPath: 'inset(0 0 100% 0)', duration: 0.8, ease: 'expo.inOut' })
        .set(menu, { visibility: 'hidden' });
    }
  };
  rt.closeMenu = () => toggleMenu(false);

  /* ---------- One-time boot: Lenis, cursor, header, links, first paint ---------- */
  useEffect(() => {
    const root = document.documentElement;
    (window as unknown as { __adrix: boolean }).__adrix = true;
    root.classList.add('ready');
    const offs: (() => void)[] = [];
    const on = (t: EventTarget, type: string, fn: (e: any) => void, o?: AddEventListenerOptions) => {
      t.addEventListener(type, fn, o);
      offs.push(() => t.removeEventListener(type, fn, o));
    };

    // Smooth scroll synced to GSAP
    if (!env.reduce) {
      const lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
      rt.lenis = lenis;
      lenis.on('scroll', ST.update);
      const raf = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      offs.push(() => { gsap.ticker.remove(raf); lenis.destroy(); rt.lenis = null; });
    }

    // Header hide-on-scroll
    const header = headerRef.current!;
    const st = ST.create({
      start: 0, end: 'max',
      onUpdate(self) {
        const y = self.scroll();
        header.classList.toggle('is-scrolled', y > 40);
        if (!menuOpen.current) header.classList.toggle('is-hidden', self.direction === 1 && y > 320);
      },
    });
    offs.push(() => st.kill());
    on(document, 'keydown', (e: KeyboardEvent) => { if (e.key === 'Escape') toggleMenu(false); });

    // Cursor
    if (!env.touch && !env.reduce) {
      const dot = $('.cursor')!;
      const fol = $('.cursor-follower')!;
      const label = $('.cursor-follower__label')!;
      const dx = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3' });
      const dy = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3' });
      const fx = gsap.quickTo(fol, 'x', { duration: 0.55, ease: 'power3' });
      const fy = gsap.quickTo(fol, 'y', { duration: 0.55, ease: 'power3' });
      gsap.set([dot, fol], { x: innerWidth / 2, y: innerHeight / 2 });
      const HOVER = 'a, button, [data-cursor], label, input, textarea';
      on(window, 'pointermove', (e: PointerEvent) => { dx(e.clientX); dy(e.clientY); fx(e.clientX); fy(e.clientY); });
      on(document, 'pointerover', (e: PointerEvent) => {
        const t = e.target as Element;
        const lab = t.closest?.<HTMLElement>('[data-cursor-label]');
        if (lab) { label.textContent = lab.dataset.cursorLabel || ''; fol.classList.add('is-label'); fol.classList.remove('is-hover'); return; }
        if (t.closest?.(HOVER)) fol.classList.add('is-hover');
      });
      on(document, 'pointerout', (e: PointerEvent) => {
        const to = e.relatedTarget as Element | null;
        if (!to?.closest?.('[data-cursor-label]')) fol.classList.remove('is-label');
        if (!to?.closest?.(HOVER)) fol.classList.remove('is-hover');
      });
      on(document, 'mouseleave', () => gsap.to([dot, fol], { opacity: 0, duration: 0.3 }));
      on(document, 'mouseenter', () => gsap.to([dot, fol], { opacity: 1, duration: 0.3 }));
    }

    // Internal links → cover wipe, then client-side navigation
    const cols = $$('.transition__col');
    const tLogo = $('.transition__logo');
    on(document, 'click', (e: MouseEvent) => {
      const a = (e.target as Element).closest?.<HTMLAnchorElement>('a[href]');
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      if (a.target === '_blank' || a.hasAttribute('download')) return;
      const href = a.getAttribute('href') || '';
      if (!href || /^(mailto:|tel:)/.test(href)) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      const same = url.pathname.replace(/\/$/, '') === location.pathname.replace(/\/$/, '');
      if (same) {
        e.preventDefault();
        const t = url.hash.length > 1 ? document.getElementById(decodeURIComponent(url.hash.slice(1))) : null;
        if (url.hash === '#main' || !t) scrollTo(0); else scrollTo(t);
        toggleMenu(false);
        return;
      }
      e.preventDefault();
      const go = () => router.push(url.pathname + url.search + url.hash, { scroll: false });
      if (env.reduce) { go(); return; }
      rt.covering = true;
      rt.lenis?.stop();
      gsap.timeline({ onComplete: () => { toggleMenu(false); go(); } })
        .set(cols, { transformOrigin: 'bottom' })
        .to(cols, { scaleY: 1, duration: 0.7, ease: 'expo.inOut', stagger: 0.05 })
        .to(tLogo, { opacity: 1, duration: 0.3 }, '-=0.25');
    });
    on(document, 'pointerover', (e: PointerEvent) => {
      const a = (e.target as Element).closest?.<HTMLAnchorElement>('a[href^="/"]');
      if (a) router.prefetch(a.pathname);
    });

    // First paint: no loading screen. The page is visible at once; its hero entrance
    // (headline rising, particles forming the logo) starts as soon as fonts are ready.
    rt.pageReady.then(() => { enter(); rt.booted = true; });

    // Header + footer behaviours (magnetic CTA, newsletter, footer wordmark)
    const head = initScope(header);
    const foot = initScope(footerRef.current!, { footer: true });
    offs.push(() => { head.cleanup(); foot.cleanup(); });

    // Copyright year (static export → set on the client)
    $$('[data-year]').forEach((el) => { el.textContent = String(new Date().getFullYear()); });

    return () => offs.splice(0).reverse().forEach((f) => f());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---------- Nav pill follows hover; resets on route change ---------- */
  useEffect(() => {
    const nav = $('.nav', headerRef.current!);
    const pill = $('.nav__pill', headerRef.current!);
    if (!nav || !pill) return;
    const links = $$<HTMLAnchorElement>('a', nav);
    const current = links.find((a) => a.getAttribute('aria-current') === 'page') || links[0];
    gsap.set(pill, { x: current.offsetLeft, width: current.offsetWidth });
    const enterFns = links.map((a) => {
      const fn = () => gsap.to(pill, { x: a.offsetLeft, width: a.offsetWidth, duration: 0.5, ease: 'expo.out' });
      a.addEventListener('mouseenter', fn);
      return () => a.removeEventListener('mouseenter', fn);
    });
    return () => enterFns.forEach((f) => f());
  }, [pathname]);

  const menuLinks = [{ href: '/', label: 'Home', key: 'home' }, ...NAV, { href: '/contact/', label: 'Contact', key: 'contact' }];

  return (
    <div className="shell">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header" id="header" ref={headerRef}>
        <div className="container">
          <a className="logo" href="/" aria-label="Adrix — home"><Logo /></a>
          <nav className="nav" aria-label="Primary">
            <span className="nav__pill" aria-hidden="true" />
            {NAV.map((n) => <a key={n.key} href={n.href} aria-current={n.key === key ? 'page' : undefined}>{n.label}</a>)}
          </nav>
          <div className="header-actions">
            <span data-magnetic=""><Btn href="/contact/" className="btn--primary btn--sm">Start a project</Btn></span>
            <button className="menu-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="menu" onClick={() => toggleMenu()}><span /><span /></button>
          </div>
        </div>
      </header>
      <div className="menu" id="menu" aria-hidden="true">
        <nav className="menu__links" aria-label="Mobile">
          {menuLinks.map((n, i) => (
            <a key={n.key} href={n.href} aria-current={n.key === key ? 'page' : undefined}><span>{n.label}</span><small>0{i + 1}</small></a>
          ))}
        </nav>
        <div className="menu__foot">
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <div className="socials">{SOCIALS.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noopener">{s.label}</a>)}</div>
        </div>
      </div>

      {children}

      <footer className="site-footer" ref={footerRef}>
        <div className="container">
          <div className="footer__grid">
            <div className="footer__col footer__news">
              <h4>The Adrix Dispatch</h4>
              <p>One sharp email a month: growth experiments, creative teardowns and what&apos;s working in paid right now.</p>
              <form className="newsletter" data-newsletter="">
                <label className="visually-hidden" htmlFor="nl-email">Email address</label>
                <input id="nl-email" type="email" name="email" placeholder="you@brand.com" required />
                <button type="submit" aria-label="Subscribe"><Arrow /></button>
              </form>
            </div>
            <div className="footer__col"><h4>Sitemap</h4><ul>
              <li><a href="/">Home</a></li>
              {NAV.map((n) => <li key={n.key}><a href={n.href}>{n.label}</a></li>)}
              <li><a href="/contact/">Contact</a></li>
            </ul></div>
            <div className="footer__col"><h4>Services</h4><ul>
              <li><a href="/services/#social">Social media</a></li>
              <li><a href="/services/#youtube">YouTube growth</a></li>
              <li><a href="/services/#performance">Performance marketing</a></li>
              <li><a href="/services/#web">Websites</a></li>
              <li><a href="/services/#seo">SEO</a></li>
              <li><a href="/services/#leads">Lead generation</a></li>
            </ul></div>
            <div className="footer__col"><h4>Say hello</h4><ul>
              <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
              <li><a href="/contact/">Book a discovery call</a></li>
              {SOCIALS.map((s) => <li key={s.label}><a href={s.href} target="_blank" rel="noopener">{s.label}</a></li>)}
            </ul></div>
          </div>
        </div>
        <div className="footer__wordmark" aria-hidden="true"><Logo /></div>
        <div className="container footer__bottom">
          <span>© <span data-year="" /> Adrix. All rights reserved.</span>
          <span><a href="/privacy/">Privacy Policy</a> · <a href="/terms/">Terms of Use</a></span>
          <a href="#main">Back to top ↑</a>
        </div>
      </footer>

      <div className="transition" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => <div key={i} className="transition__col" />)}
      </div>
      <div className="transition__logo" aria-hidden="true"><Logo /></div>
      <div className="cursor" aria-hidden="true" />
      <div className="cursor-follower" aria-hidden="true"><span className="cursor-follower__label" /></div>
    </div>
  );
}
