'use client';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import Img from './Img';

/** Crossfading background photos with a slow zoom. No dots, numbers or pause control. */
export default function HeroSlides({ slides, interval = 6500 }: { slides: { slug: string; alt: string }[]; interval?: number }) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce || slides.length < 2) return;
    const t = setInterval(() => setI(n => (n + 1) % slides.length), interval);
    return () => clearInterval(t);
  }, [reduce, slides.length, interval]);
  const s = slides[i];
  return (
    <div className="hero-slides">
      <AnimatePresence initial={false}>
        <motion.div key={s.slug} className="hero-slides__s"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.4, ease: 'easeInOut' }}>
          <motion.div className="hero-slides__z" initial={{ scale: reduce ? 1 : 1.08 }} animate={{ scale: 1 }}
            transition={{ duration: (interval + 1400) / 1000, ease: 'linear' }}>
            <Img slug={s.slug} alt={s.alt} sizes="100vw" h="130vh" priority={i === 0} className="cover" />
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
