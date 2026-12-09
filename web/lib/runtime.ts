'use client';
// Shared client runtime: GSAP plugins, the Lenis instance and the "page has entered" queue.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { Flip } from 'gsap/Flip';
import type Lenis from 'lenis';

let registered = false;
export function registerGsap() {
  if (registered || typeof window === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger, SplitText, Flip);
  gsap.defaults({ ease: 'expo.out', duration: 1.1 });
  registered = true;
}
registerGsap();

export const env = {
  get reduce() { return typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches; },
  get touch() { return typeof window !== 'undefined' && matchMedia('(hover: none), (pointer: coarse)').matches; },
};

type State = {
  lenis: Lenis | null;
  entered: boolean;
  queue: (() => void)[];
  booted: boolean; // first page has entered
  covering: boolean; // the transition wipe is covering the screen
  closeMenu: () => void;
  pageReady: Promise<unknown>;
};
export const rt: State = { lenis: null, entered: false, queue: [], booted: false, covering: false, closeMenu: () => {}, pageReady: Promise.resolve() };

export function whenEntered(fn: () => void) {
  if (rt.entered) fn(); else rt.queue.push(fn);
}
export function enter() {
  rt.entered = true;
  document.documentElement.classList.add('entered');
  document.dispatchEvent(new CustomEvent('adrix:enter'));
  rt.queue.splice(0).forEach((fn) => fn());
  rt.lenis?.start();
}
export function resetEnter() { rt.entered = false; rt.queue.length = 0; }

export function scrollTo(target: number | HTMLElement, immediate = false) {
  if (rt.lenis) { rt.lenis.scrollTo(target, { offset: typeof target === 'number' ? 0 : -90, duration: 1.4, immediate, force: true }); return; }
  if (typeof target === 'number') window.scrollTo({ top: target, behavior: immediate ? 'instant' : 'smooth' });
  else target.scrollIntoView({ behavior: immediate ? 'instant' : 'smooth' });
}

export const fontsReady = () => Promise.race([
  document.fonts ? document.fonts.ready : Promise.resolve(),
  new Promise((r) => setTimeout(r, 1800)),
]);

export { gsap, ScrollTrigger, SplitText, Flip };
