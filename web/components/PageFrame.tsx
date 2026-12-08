'use client';
/* Mounted fresh for every route (via app/template.tsx). Wires the page's motion, then lifts
   the column wipe that SiteShell dropped when the link was clicked. */
import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { initScope } from '@/lib/engine';
import { gsap, ScrollTrigger as ST, enter, resetEnter, rt, scrollTo } from '@/lib/runtime';

export default function PageFrame({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current!;
    const navigated = rt.booted;
    if (navigated) {
      resetEnter();
      // new route: start at the top (or at its #anchor once the wipe lifts)
      rt.lenis ? rt.lenis.scrollTo(0, { immediate: true, force: true }) : window.scrollTo(0, 0);
    }
    const page = initScope(el);
    rt.pageReady = page.ready;

    if (navigated) {
      page.ready.then(() => {
        ST.refresh();
        const hash = location.hash.length > 1 ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
        if (hash && !hash.hasAttribute('data-acc-item')) scrollTo(hash, true);
        const cols = gsap.utils.toArray<HTMLElement>('.transition__col');
        const logo = document.querySelector('.transition__logo');
        if (!rt.covering) { enter(); return; }
        rt.covering = false;
        gsap.timeline()
          .to(logo, { opacity: 0, duration: 0.25 })
          .set(cols, { transformOrigin: 'top' })
          .to(cols, { scaleY: 0, duration: 0.8, ease: 'expo.inOut', stagger: 0.05 }, 0.05)
          .add(enter, 0.4);
      });
    }
    return () => page.cleanup();
  }, []);

  return <div ref={ref} className="page-frame">{children}</div>;
}
