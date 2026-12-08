'use client';
/* =========================================================
   ADRIX — Motion engine (React port of js/main.js)
   Every setup is driven by data attributes in the page markup, runs inside a
   gsap.context scoped to one element, and is fully undone by the returned cleanup.
   ========================================================= */
import { gsap, ScrollTrigger as ST, SplitText, Flip, env, whenEntered, scrollTo, rt } from './runtime';
import { MAILCHIMP_URL } from './brand';

type El = HTMLElement;
const $ = <T extends Element = El>(s: string, c: ParentNode = document) => c.querySelector<T>(s);
const $$ = <T extends Element = El>(s: string, c: ParentNode = document) => Array.from(c.querySelectorAll<T>(s));

class Bag {
  fns: (() => void)[] = [];
  add(fn: () => void) { this.fns.push(fn); }
  on<K extends keyof WindowEventMap>(t: Window, type: K, fn: (e: WindowEventMap[K]) => void, o?: AddEventListenerOptions): void;
  on(t: EventTarget, type: string, fn: (e: any) => void, o?: AddEventListenerOptions): void;
  on(t: EventTarget, type: string, fn: (e: any) => void, o?: AddEventListenerOptions) {
    t.addEventListener(type, fn, o);
    this.fns.push(() => t.removeEventListener(type, fn, o));
  }
  tick(fn: gsap.TickerCallback) { gsap.ticker.add(fn); this.fns.push(() => gsap.ticker.remove(fn)); }
  observe(el: Element, cb: (visible: boolean) => void) {
    const io = new IntersectionObserver(([e]) => cb(e.isIntersecting));
    io.observe(el);
    this.fns.push(() => io.disconnect());
  }
  run() { this.fns.splice(0).reverse().forEach((f) => { try { f(); } catch { /* already gone */ } }); }
}

/* ---------- Cursor-driven bits ---------- */
function setupMagnetic(scope: El, bag: Bag) {
  if (env.touch || env.reduce) return;
  $$('[data-magnetic]', scope).forEach((el) => {
    const strength = parseFloat(el.dataset.magnetic || '') || 0.35;
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3' });
    bag.on(el, 'pointermove', (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - r.left - r.width / 2) * strength);
      yTo((e.clientY - r.top - r.height / 2) * strength);
    });
    bag.on(el, 'pointerleave', () => gsap.to(el, { x: 0, y: 0, duration: 1.2, ease: 'elastic.out(1, 0.35)' }));
  });
}

function setupSpotlight(scope: El, bag: Bag) {
  $$('.spotlight', scope).forEach((el) => bag.on(el, 'pointermove', (e: PointerEvent) => {
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  }));
}

function setupTilt(scope: El, bag: Bag) {
  if (env.touch || env.reduce) return;
  $$('[data-tilt]', scope).forEach((el) => {
    gsap.set(el, { transformPerspective: 900 });
    const rx = gsap.quickTo(el, 'rotationX', { duration: 0.8, ease: 'power3' });
    const ry = gsap.quickTo(el, 'rotationY', { duration: 0.8, ease: 'power3' });
    bag.on(el, 'pointermove', (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      ry(((e.clientX - r.left) / r.width - 0.5) * 8);
      rx(-((e.clientY - r.top) / r.height - 0.5) * 8);
    });
    bag.on(el, 'pointerleave', () => { rx(0); ry(0); });
  });
}

/* ---------- Text ---------- */
const SCRAMBLE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+/';
function scramble(el: El & { _raf?: number }, dur = 800) {
  const final = el.dataset.final || (el.dataset.final = el.textContent || '');
  const start = performance.now();
  cancelAnimationFrame(el._raf || 0);
  const tick = (now: number) => {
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

function setupText(scope: El, bag: Bag) {
  if (env.reduce) return;
  $$('[data-hero-split]', scope).forEach((el) => {
    let done = false;
    SplitText.create(el, {
      type: 'lines', mask: 'lines', linesClass: 'split-line', autoSplit: true,
      onSplit(self) {
        if (done) return;
        gsap.set(self.lines, { yPercent: 115 });
        whenEntered(() => {
          done = true;
          gsap.to(self.lines, { yPercent: 0, duration: 1.5, ease: 'expo.out', stagger: 0.1, delay: 0.05 });
        });
      },
    });
  });

  $$('[data-split]', scope).forEach((el) => {
    SplitText.create(el, {
      type: 'lines', mask: 'lines', linesClass: 'split-line', autoSplit: true,
      onSplit: (self) => gsap.from(self.lines, {
        yPercent: 115, duration: 1.3, ease: 'expo.out', stagger: 0.09,
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      }),
    });
  });

  $$('[data-scrub-words]', scope).forEach((el) => {
    SplitText.create(el, {
      type: 'words', autoSplit: true,
      onSplit: (self) => gsap.fromTo(self.words, { opacity: 0.12 }, {
        opacity: 1, stagger: 0.1, ease: 'none',
        scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 40%', scrub: true },
      }),
    });
  });

  const heroFades = $$('[data-hero-fade]', scope);
  if (heroFades.length) {
    gsap.set(heroFades, { y: 30, opacity: 0 });
    whenEntered(() => gsap.to(heroFades, { y: 0, opacity: 1, duration: 1.3, stagger: 0.08, delay: 0.35, clearProps: 'transform' }));
  }

  $$('.eyebrow', scope).forEach((el) => {
    ST.create({ trigger: el, start: 'top 92%', once: true, onEnter: () => whenEntered(() => scramble(el)) });
  });
  $$('[data-scramble]', scope).forEach((el) => bag.on(el, 'mouseenter', () => scramble(el, 500)));
}

/* ---------- Reveals, parallax, counters ---------- */
function setupReveals(scope: El) {
  if (env.reduce) return;
  $$('[data-reveal]', scope).forEach((el) => {
    gsap.from(el, { y: 50, opacity: 0, duration: 1.3, delay: parseFloat(el.dataset.reveal || '') || 0, clearProps: 'transform,opacity', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
  });
  $$('[data-reveal-group]', scope).forEach((group) => {
    gsap.from(Array.from(group.children), { y: 60, opacity: 0, duration: 1.3, stagger: 0.09, clearProps: 'transform,opacity', scrollTrigger: { trigger: group, start: 'top 88%', once: true } });
  });
  $$('[data-clip-reveal]', scope).forEach((el) => {
    gsap.fromTo(el, { clipPath: 'inset(18% 12% 18% 12% round 28px)' }, { clipPath: 'inset(0% 0% 0% 0% round 22px)', ease: 'none', scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 35%', scrub: true } });
  });
  $$('[data-parallax]', scope).forEach((el) => {
    const amt = parseFloat(el.dataset.parallax || '') || 10;
    gsap.fromTo(el, { yPercent: -amt }, { yPercent: amt, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}

function setupCounters(scope: El) {
  $$('[data-count]', scope).forEach((el) => {
    const target = parseFloat(el.dataset.count || '0');
    const dec = parseInt(el.dataset.decimals || '0', 10);
    const fmt = (v: number) => v.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });
    if (env.reduce) { el.textContent = fmt(target); return; }
    const o = { v: 0 };
    el.textContent = fmt(0);
    gsap.to(o, { v: target, duration: 2.2, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true }, onUpdate: () => { el.textContent = fmt(o.v); } });
  });
}

/* ---------- Velocity marquees ---------- */
function setupMarquees(scope: El, bag: Bag) {
  $$('.marquee', scope).forEach((m) => {
    const track = $('.marquee__track', m);
    const group = track && $('.marquee__group', track);
    if (!track || !group) return;
    const w0 = group.offsetWidth || 1;
    const copies = Math.max(2, Math.ceil((innerWidth * 2) / w0) + 1);
    for (let i = 1; i < copies; i++) {
      const c = group.cloneNode(true) as El;
      c.setAttribute('aria-hidden', 'true');
      track.appendChild(c);
      bag.add(() => c.remove());
    }
    if (env.reduce) return;
    const rowDir = m.dataset.reverse !== undefined ? -1 : 1;
    const speed = parseFloat(m.dataset.speed || '') || 0.6;
    let x = rowDir === 1 ? 0 : -w0;
    let w = w0;
    let vel = 0;
    let dir = 1;
    let visible = false;
    bag.observe(m, (v) => { visible = v; });
    bag.on(window, 'resize', () => { w = group.offsetWidth || w; });
    bag.tick((_t, dt) => {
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

/* ---------- Pinned horizontal services ---------- */
function setupHScroll(scope: El) {
  const sec = $('[data-hscroll]', scope);
  if (!sec || env.reduce) return;
  const track = $('.hscroll__track', sec);
  const bar = $('.hscroll__progress span', sec);
  if (!track) return;
  const mm = gsap.matchMedia();
  mm.add('(min-width: 901px)', () => {
    const dist = () => Math.max(0, track.scrollWidth - innerWidth);
    const tween = gsap.to(track, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: {
        trigger: sec, start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: 1, invalidateOnRefresh: true,
        onUpdate: (s) => { if (bar) gsap.set(bar, { scaleX: s.progress }); },
      },
    });
    $$('.svc-card', track).forEach((card, i) => {
      if (i < 2) return;
      gsap.from(card, { rotate: 5, yPercent: 12, opacity: 0.4, ease: 'none', scrollTrigger: { containerAnimation: tween, trigger: card, start: 'left 105%', end: 'left 60%', scrub: true } });
    });
  });
}

/* ---------- Stacked cards ---------- */
function setupStack(scope: El) {
  const cards = $$('.stack-card', scope);
  if (!cards.length || env.reduce) return;
  cards.forEach((card, i) => {
    const next = cards[i + 1];
    if (!next) return;
    const inner = $('.stack-card__inner', card);
    const shade = $('.stack-card__shade', card);
    const st = { trigger: next, start: 'top bottom', end: 'top 15%', scrub: true };
    if (inner) gsap.to(inner, { scale: 0.9, rotationX: 6, transformPerspective: 1400, ease: 'none', scrollTrigger: st });
    if (shade) gsap.to(shade, { opacity: 0.55, ease: 'none', scrollTrigger: { ...st } });
  });
}

/* ---------- Process rail ---------- */
function setupProcess(scope: El) {
  $$('.process__list', scope).forEach((list) => {
    const rail = $('.process__rail span', list);
    if (rail) gsap.to(rail, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: list, start: 'top 60%', end: 'bottom 60%', scrub: true } });
    $$('.process__step', list).forEach((step) => {
      ST.create({ trigger: step, start: 'top 62%', onEnter: () => step.classList.add('is-active'), onLeaveBack: () => step.classList.remove('is-active') });
    });
  });
}

/* ---------- Draggable 3D testimonial ring ---------- */
function setupRing(scope: El, bag: Bag) {
  $$('[data-ring]', scope).forEach((el) => {
    const track = $('.ring__track', el);
    if (!track) return;
    const cards = $$('.quote-card', track);
    const n = cards.length;
    if (!n) return;
    const step = 360 / n;
    let radius = 500, rot = 0, vel = 0, dragging = false, lastX = 0, visible = false;
    const layout = () => {
      const w = cards[0].offsetWidth;
      radius = Math.round((n * (w + 40)) / (2 * Math.PI));
      cards.forEach((c, i) => { c.style.transform = `rotateY(${i * step}deg) translateZ(${radius}px)`; });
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
    bag.on(window, 'resize', () => { layout(); render(); });
    bag.observe(el, (v) => { visible = v; });
    bag.on(el, 'pointerdown', (e: PointerEvent) => { dragging = true; lastX = e.clientX; vel = 0; el.setPointerCapture(e.pointerId); });
    bag.on(el, 'pointermove', (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX; lastX = e.clientX;
      rot += dx * 0.18; vel = dx * 0.18; render();
    });
    const release = () => { dragging = false; };
    bag.on(el, 'pointerup', release);
    bag.on(el, 'pointercancel', release);
    el.setAttribute('tabindex', '0');
    bag.on(el, 'keydown', (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') { vel = 2.6; e.preventDefault(); }
      if (e.key === 'ArrowRight') { vel = -2.6; e.preventDefault(); }
    });
    bag.tick((_t, dt) => {
      if (!visible || dragging) return;
      const f = dt / 16.67;
      rot += vel * f;
      vel *= Math.pow(0.95, f);
      if (Math.abs(vel) < 0.05 && !env.reduce) rot -= 0.06 * f;
      render();
    });
  });
}

/* ---------- Accordions ---------- */
function setupAccordions(scope: El, bag: Bag) {
  $$('[data-acc-item]', scope).forEach((item) => {
    const btn = $('[data-acc-trigger]', item);
    const body = $('[data-acc-body]', item);
    if (!btn || !body) return;
    btn.setAttribute('aria-expanded', 'false');
    if (item.hasAttribute('data-open')) { item.classList.add('is-open'); body.style.height = 'auto'; btn.setAttribute('aria-expanded', 'true'); }
    bag.on(btn, 'click', () => {
      const open = !item.classList.contains('is-open');
      const group = item.closest<El>('[data-accordion]');
      if (open && group && group.dataset.accordion === 'single') {
        $$('[data-acc-item].is-open', group).forEach((o) => { if (o !== item) $('[data-acc-trigger]', o)?.click(); });
      }
      item.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
      gsap.to(body, { height: open ? 'auto' : 0, duration: 0.8, ease: 'expo.inOut', onComplete: () => ST.refresh() });
      if (open) gsap.from($$('li, p', body), { y: 20, opacity: 0, stagger: 0.04, duration: 0.9, delay: 0.2, clearProps: 'transform,opacity' });
    });
  });
  // Deep links like /services/#seo open + scroll to that item
  const target = location.hash.length > 1 ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
  if (target && scope.contains(target) && target.hasAttribute('data-acc-item')) {
    whenEntered(() => {
      const t1 = setTimeout(() => {
        if (!target.classList.contains('is-open')) $('[data-acc-trigger]', target)?.click();
        const t2 = setTimeout(() => scrollTo(target), 300);
        bag.add(() => clearTimeout(t2));
      }, 400);
      bag.add(() => clearTimeout(t1));
    });
  }
}

/* ---------- Filters with Flip (work, blog) ---------- */
function setupFilters(scope: El, bag: Bag) {
  $$('[data-filter-group]', scope).forEach((group) => {
    const fscope = group.closest('[data-filter-scope]') || scope;
    const items = $$('[data-cats]', fscope);
    const chips = $$('[data-filter]', group);
    chips.forEach((chip) => {
      const f = chip.dataset.filter || 'all';
      const countable = items.filter((it) => !it.closest('.work-index'));
      const count = f === 'all' ? countable.length : countable.filter((it) => (it.dataset.cats || '').split(' ').includes(f)).length;
      const sup = document.createElement('sup');
      sup.textContent = String(count);
      chip.appendChild(sup);
      bag.add(() => sup.remove());
      chip.setAttribute('aria-pressed', String(chip.classList.contains('is-active')));
      bag.on(chip, 'click', () => {
        chips.forEach((c) => { c.classList.toggle('is-active', c === chip); c.setAttribute('aria-pressed', String(c === chip)); });
        gsap.killTweensOf(items);
        gsap.set(items, { clearProps: 'transform,opacity' });
        const state = Flip.getState(items);
        items.forEach((it) => { it.style.display = f === 'all' || (it.dataset.cats || '').split(' ').includes(f) ? '' : 'none'; });
        if (!env.reduce) {
          Flip.from(state, {
            duration: 0.8, ease: 'expo.inOut', scale: true, absolute: true, nested: true,
            onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.8 }),
            onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.85, duration: 0.5 }),
            onComplete: () => ST.refresh(),
          });
        } else ST.refresh();
      });
    });
  });

  const toggle = $('[data-view-toggle]', scope);
  if (toggle) {
    const grid = $('.work-grid', scope);
    const index = $('.work-index', scope);
    $$('button', toggle).forEach((b) => bag.on(b, 'click', () => {
      $$('button', toggle).forEach((x) => x.classList.toggle('is-active', x === b));
      const showIndex = b.dataset.view === 'index';
      if (grid) grid.style.display = showIndex ? 'none' : '';
      index?.classList.toggle('is-visible', showIndex);
      const targets = (showIndex ? $$('.work-row', index || scope) : $$('.work-card', grid || scope)).filter((c) => c.style.display !== 'none');
      const prev = $('.hover-preview', scope);
      if (prev) gsap.to(prev, { opacity: 0, scale: 0.6, duration: 0.3 });
      gsap.killTweensOf(targets);
      if (!env.reduce) gsap.fromTo(targets, { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.05, duration: 1, clearProps: 'transform,opacity' });
      ST.refresh();
    }));
  }
}

/* ---------- Cursor-following hover preview (work index) ---------- */
function setupHoverPreview(scope: El, bag: Bag) {
  const prev = $('.hover-preview', scope);
  if (!prev || env.touch) return;
  const xTo = gsap.quickTo(prev, 'x', { duration: 0.7, ease: 'power3' });
  const yTo = gsap.quickTo(prev, 'y', { duration: 0.7, ease: 'power3' });
  const rTo = gsap.quickTo(prev, 'rotation', { duration: 0.8, ease: 'power3' });
  let lastX = 0;
  bag.on(window, 'pointermove', (e) => { xTo(e.clientX); yTo(e.clientY); rTo(gsap.utils.clamp(-12, 12, (e.clientX - lastX) * 0.6)); lastX = e.clientX; });
  $$('[data-preview]', scope).forEach((row) => {
    bag.on(row, 'pointerenter', () => {
      $$('.art', prev).forEach((a) => a.classList.toggle('is-active', a.dataset.art === row.dataset.preview));
      gsap.to(prev, { opacity: 1, scale: 1, duration: 0.6, ease: 'expo.out' });
    });
    bag.on(row, 'pointerleave', () => gsap.to(prev, { opacity: 0, scale: 0.6, duration: 0.5, ease: 'expo.out' }));
  });
  gsap.set(prev, { xPercent: -50, yPercent: -50 });
}

/* ---------- Pricing toggle ---------- */
function setupBilling(scope: El, bag: Bag) {
  const wrap = $('[data-billing]', scope);
  if (!wrap) return;
  const btns = $$('button', wrap);
  const pill = $('.billing__pill', wrap);
  if (!btns.length || !pill) return;
  const move = (b: El) => gsap.to(pill, { x: b.offsetLeft - btns[0].offsetLeft, width: b.offsetWidth, duration: 0.6, ease: 'expo.out' });
  gsap.set(pill, { width: btns[0].offsetWidth });
  btns.forEach((b) => bag.on(b, 'click', () => {
    btns.forEach((x) => x.classList.toggle('is-active', x === b));
    move(b);
    const mode = b.dataset.mode || 'monthly';
    $$('[data-price]', scope).forEach((el) => {
      const to = parseFloat(el.dataset[mode] || '0');
      const o = { v: parseFloat((el.textContent || '').replace(/,/g, '')) || 0 };
      gsap.to(o, { v: to, duration: 0.9, ease: 'expo.out', onUpdate: () => { el.textContent = Math.round(o.v).toLocaleString('en-US'); } });
    });
    $$('[data-period]', scope).forEach((el) => { el.textContent = el.dataset[mode] || ''; });
  }));
}

/* ---------- Forms ---------- */
function setupForms(scope: El, bag: Bag) {
  // Contact form → Web3Forms (https://web3forms.com). The access key lives in a hidden input on the
  // contact page; your inbox address is stored at Web3Forms, not in this code.
  $$<HTMLFormElement>('[data-form]', scope).forEach((form) => {
    const btn = $<HTMLButtonElement>('button[type="submit"]', form);
    const label = btn && $('.btn__label span', btn);
    const errorBox = $('.form__error', form);
    const setBusy = (busy: boolean) => {
      if (!btn) return;
      btn.disabled = busy;
      form.setAttribute('aria-busy', String(busy));
      if (label) { const t = busy ? 'Sending…' : 'Send enquiry'; label.textContent = t; label.dataset.text = t; }
    };
    const showError = (msg: string) => {
      if (!errorBox) { alert(msg); return; }
      const t = errorBox.querySelector('[data-error-text]');
      if (t) t.textContent = msg;
      errorBox.hidden = false;
      if (!env.reduce) gsap.fromTo(errorBox, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 });
    };
    bag.on(form, 'submit', async (e: SubmitEvent) => {
      e.preventDefault();
      if (errorBox) errorBox.hidden = true;
      if (!form.reportValidity()) return;
      const endpoint = form.dataset.endpoint;
      const keyInput = form.elements.namedItem('access_key') as HTMLInputElement | null;
      const key = keyInput?.value || '';
      if (!endpoint || !key || key.startsWith('YOUR_')) {
        console.warn('[Adrix] Contact form is not connected: add your Web3Forms access key on the contact page.');
        showError('Our contact form is being set up. Please email us directly for now.');
        return;
      }
      const data: Record<string, string> = {};
      new FormData(form).forEach((v, k) => { data[k] = data[k] ? `${data[k]}, ${v}` : String(v); });
      if (data.botcheck) return; // honeypot ticked → silently drop the bot
      delete data.botcheck;
      if (data.name) data.subject = `New enquiry from ${data.name}${data.company ? ` (${data.company})` : ''} — Adrix website`;
      setBusy(true);
      try {
        const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
        const json = await res.json().catch(() => ({}));
        if (!res.ok || json.success === false) throw new Error(json.message || res.statusText);
        form.classList.add('is-sent');
        const s = $('.form__success', form);
        if (s && !env.reduce) gsap.from(s.children, { y: 40, opacity: 0, stagger: 0.08, duration: 1.1 });
        ST.refresh();
      } catch (err) {
        console.error('[Adrix] Form submission failed:', err);
        showError('Sorry, your message could not be sent. Please try again in a moment or email us directly.');
        setBusy(false);
      }
    });
  });

  // Newsletter forms → Mailchimp (JSONP endpoint, works on static hosting without a backend)
  $$<HTMLFormElement>('[data-newsletter]', scope).forEach((form) => {
    const input = $<HTMLInputElement>('input[type="email"]', form);
    const btn = $<HTMLButtonElement>('button[type="submit"]', form);
    if (!input || !btn) return;
    const msg = document.createElement('p');
    msg.className = 'newsletter__msg';
    msg.setAttribute('role', 'status');
    msg.setAttribute('aria-live', 'polite');
    form.insertAdjacentElement('afterend', msg);
    bag.add(() => msg.remove());
    const say = (text: string, type?: 'error' | 'success') => {
      msg.textContent = text;
      msg.className = `newsletter__msg${type ? ` is-${type}` : ''}`;
      if (!env.reduce && text) gsap.fromTo(msg, { y: 8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 });
    };
    bag.on(form, 'submit', async (e: SubmitEvent) => {
      e.preventDefault();
      say('');
      if (!form.reportValidity()) return;
      if (!MAILCHIMP_URL) {
        console.warn('[Adrix] Newsletter is not connected: set MAILCHIMP_URL in lib/brand.ts.');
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
        } else if (/already subscribed/i.test(text)) say('You’re already on the list ✓', 'success');
        else say(text || 'That didn’t work. Please check your email and try again.', 'error');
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
function mailchimpSubscribe(email: string): Promise<{ result?: string; msg?: string }> {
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
    const w = window as unknown as Record<string, unknown>;
    const cleanup = () => { clearTimeout(timer); delete w[cb]; script.remove(); };
    const timer = setTimeout(() => { cleanup(); reject(new Error('timeout')); }, 12000);
    w[cb] = (data: { result?: string; msg?: string }) => { cleanup(); resolve(data || {}); };
    script.onerror = () => { cleanup(); reject(new Error('network')); };
    script.src = url.toString();
    document.head.appendChild(script);
  });
}

/* ---------- Footer wordmark, reading progress, 404 ---------- */
function setupFooter(scope: El) {
  const letters = $$('.footer__wordmark svg path', scope);
  if (!letters.length || env.reduce) return;
  gsap.from(letters, { yPercent: 100, stagger: 0.06, ease: 'none', scrollTrigger: { trigger: $('.site-footer', scope) || scope, start: 'top 85%', end: 'bottom bottom', scrub: true } });
}

function setupReadingProgress(scope: El) {
  const bar = $('.reading-progress', scope);
  const prose = $('.prose', scope);
  if (!bar || !prose) return;
  gsap.to(bar, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: prose, start: 'top 30%', end: 'bottom bottom', scrub: true } });
}

function setup404(scope: El, bag: Bag) {
  const code = $('.notfound__code', scope);
  if (!code || env.reduce) return;
  const spans = $$('span', code);
  whenEntered(() => {
    gsap.from(spans, { yPercent: 100, rotate: () => gsap.utils.random(-25, 25), opacity: 0, stagger: 0.1, duration: 1.4, ease: 'expo.out' });
  });
  bag.on(window, 'pointermove', (e) => {
    const nx = e.clientX / innerWidth - 0.5;
    const ny = e.clientY / innerHeight - 0.5;
    spans.forEach((s, i) => gsap.to(s, { x: nx * (i - 1) * 60, y: ny * (i - 1) * 40, rotate: nx * (i - 1) * 8, duration: 1, ease: 'power3' }));
  });
}

/* ---------- Same-page hash links ---------- */
function setupHashLinks(scope: El, bag: Bag) {
  bag.on(scope, 'click', (e: MouseEvent) => {
    const a = (e.target as Element).closest?.('a[href^="#"]') as HTMLAnchorElement | null;
    if (!a) return;
    const hash = a.getAttribute('href') || '';
    e.preventDefault();
    const t = hash.length > 1 ? document.getElementById(hash.slice(1)) : null;
    if (hash === '#main' || !t) scrollTo(0); else scrollTo(t);
    rt.closeMenu();
  });
}

/**
 * Wire every data-attribute behaviour inside `scope`. Returns a cleanup that undoes all of it
 * (tweens, ScrollTriggers, SplitText, listeners, cloned nodes). `ready` resolves once the
 * scroll-driven parts are in place (they wait for web fonts so line splits are measured right).
 */
export function initScope(scope: El, opts: { footer?: boolean } = {}) {
  const bag = new Bag();
  let alive = true;
  const ctx = gsap.context(() => {
    setupHashLinks(scope, bag);
    setupMagnetic(scope, bag);
    setupSpotlight(scope, bag);
    setupTilt(scope, bag);
    setupAccordions(scope, bag);
    setupFilters(scope, bag);
    setupHoverPreview(scope, bag);
    setupBilling(scope, bag);
    setupForms(scope, bag);
    setupReadingProgress(scope);
    setup404(scope, bag);
  }, scope);

  const fonts = document.fonts ? document.fonts.ready : Promise.resolve();
  const ready = Promise.race([fonts, new Promise((r) => setTimeout(r, 1800))]).then(() => {
    if (!alive) return;
    ctx.add(() => {
      setupText(scope, bag);
      setupReveals(scope);
      setupCounters(scope);
      setupMarquees(scope, bag);
      setupHScroll(scope);
      setupStack(scope);
      setupProcess(scope);
      setupRing(scope, bag);
      if (opts.footer) setupFooter(scope);
    });
    ST.refresh();
  });

  return {
    ready,
    cleanup() {
      alive = false;
      bag.run();
      ctx.revert();
    },
  };
}
