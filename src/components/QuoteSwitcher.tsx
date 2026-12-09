'use client';
import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Img from './Img';
import type { Quote } from '@/lib/content';

/** Switch between graduate quotes by name. No numbers, no autoplay. */
export default function QuoteSwitcher({ quotes }: { quotes: Quote[] }) {
  const [i, setI] = useState(0);
  const q = quotes[i];
  return (
    <div className="qs">
      <div className="qs__names" role="tablist" aria-label="Graduates">
        {quotes.map((x, k) => (
          <button key={x.name} type="button" role="tab" aria-selected={k === i} className="qs__name" onClick={() => setI(k)}>
            <span className="qs__avatar"><Img slug={x.img} alt="" sizes="56px" /></span>
            <span>{x.name}</span>
          </button>
        ))}
      </div>
      <div className="qs__stage" role="tabpanel" aria-live="polite">
        {/* invisible copies reserve the tallest quote's height */}
        {quotes.map(x => (
          <blockquote key={x.name} className="qs__q qs__ghost" aria-hidden="true">
            <p className="h3">“{x.title}”</p><p>{x.text}</p><footer>{x.name}</footer>
          </blockquote>
        ))}
        <AnimatePresence mode="wait" initial={false}>
          <motion.blockquote key={q.name} className="qs__q" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}>
            <p className="h3">“{q.title}”</p>
            <p>{q.text}</p>
            <footer>{q.name}, {q.from}. 200 hour YTT, {q.when}</footer>
          </motion.blockquote>
        </AnimatePresence>
      </div>
    </div>
  );
}
