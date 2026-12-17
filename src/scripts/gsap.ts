// one place to register GSAP plugins; sections import { gsap, ScrollTrigger } from here
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger);

export const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

// smooth wheel: the page glides ~8% of the way each frame instead of jumping in wheel steps (prototype had 10%, felt a touch abrupt)
export const lenis = reducedMotion ? undefined : new Lenis({ lerp: 0.08 });
if (lenis) {
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

// links to a section (menu, Where next, footer) land there at once instead of racing through every scene on the way;
// #book has its own handler in Book.astro (it also resets the form)
document.addEventListener('click', (e) => {
  const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href*="#"]');
  if (!a || a.origin !== location.origin || a.pathname !== location.pathname || !a.hash || a.hash === '#book') return;
  const el = document.getElementById(decodeURIComponent(a.hash.slice(1)));
  if (!el) return;
  e.preventDefault();
  const top = el.getBoundingClientRect().top + scrollY;   // the section's own top: each one is a full screen, its padding clears the header
  lenis ? lenis.scrollTo(top, { immediate: true, force: true }) : scrollTo({ top, behavior: 'instant' });
});

// scrubbed tweens catch up with the scroll over this many seconds instead of snapping to it
export const SCRUB = 0.6;

// Pinned scenes drawn straight from scroll progress (Treatments, Clinic, Book) ease toward it the same way:
// each frame the drawn value moves 14% of the way to the real one, so a fast flick reads as one soft movement.
export function glide(draw: (p: number) => void, ease = 0.14) {
  let cur = NaN, target = 0, running = false;
  const tick = () => {
    cur += (target - cur) * ease;
    if (Math.abs(target - cur) < 0.0005) { cur = target; gsap.ticker.remove(tick); running = false; }
    draw(cur);
  };
  return (p: number, instant = false) => {
    target = p;
    if (instant || reducedMotion || Number.isNaN(cur)) { cur = p; draw(p); return; }
    if (!running) { running = true; gsap.ticker.add(tick); }
  };
}

export const desktop = matchMedia('(min-width: 1024px)').matches;

// Mobile: blocks fade up softly as they scroll in, a few at a time, once. Desktop has its own scenes.
export function rise(targets: Iterable<Element>) {
  const els = [...targets];
  if (desktop || reducedMotion || !els.length) return;
  gsap.set(els, { opacity: 0, y: 24 });
  ScrollTrigger.batch(els, {
    start: 'top 92%',
    once: true,
    onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08, clearProps: 'transform' }),
  });
}

export { gsap, ScrollTrigger };
