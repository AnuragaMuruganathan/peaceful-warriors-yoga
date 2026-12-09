'use client';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/** Tiles, cards and rows that rise in once, the first time they scroll into view. */
const TARGETS = [
  '.bento > *', '.team__grid > li', '.words__videos > *', '.exp__mosaic > *', '.bali-life__grid > *', '.pillars > *',
  '.journey__grid > *', '.gv__grid > *', '.bl-grid > *', '.bl-last > *', '.art-more > .pc', '.dt__card',
  '.topics > div', '.books > .book', '.fees > .fee', '.eq__tile', '.hy-cols > div', '.timeline li', '.rule-list > li',
  '.ct__rows li', '.day__list li', '.fs__inc .ticks li', '.acc__item', '.tx__grid > li', '.gx__strip > li',
].join(', ');

/**
 * Only elements tagged here are ever hidden, and only until they enter the screen.
 * Content rendered later (tab switches, filters) is never tagged, so it can't get stuck invisible.
 */
export default function ScrollReveal() {
  const pathname = usePathname();
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const vh = innerHeight;
    const els = [...document.querySelectorAll<HTMLElement>(TARGETS)].filter(el => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.top > vh * 0.9; // leave what is already on screen alone
    });
    const done = (el: HTMLElement) => el.classList.remove('sr', 'sr-in');
    const io = new IntersectionObserver(entries => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        io.unobserve(el);
        el.classList.add('sr-in');
        el.addEventListener('transitionend', ev => { if (ev.target === el && ev.propertyName === 'opacity') done(el); });
        setTimeout(() => done(el), 1400); // safety net if transitionend never fires
      }
    }, { rootMargin: '0px 0px -2% 0px', threshold: 0 });
    for (const el of els) {
      const i = el.parentElement ? [...el.parentElement.children].indexOf(el) : 0;
      el.style.setProperty('--sr-d', `${(i % 4) * 45}ms`);
      el.classList.add('sr');
      io.observe(el);
    }
    return () => { io.disconnect(); els.forEach(done); };
  }, [pathname]);
  return null;
}
