'use client';
import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Img from './Img';
import type { Graduate } from '@/lib/content';

/** Feature + filmstrip: one graduate's story large, every graduate as a thumbnail below. */
export default function GraduateExplorer({ graduates }: { graduates: Graduate[] }) {
  const [sel, setSel] = useState(0);
  const g = graduates[sel];
  return (
    <>
      <div className="gx__feature">
        <div className="gx__photo media">
          <AnimatePresence initial={false}>
            <motion.div key={g.img} className="gx__fade" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.45 }}>
              <Img slug={g.img} alt={`${g.name}, graduate ${g.when}`} sizes="(min-width: 1024px) 36vw, 100vw" h="80vh" />
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="gx__story pad" role="tabpanel" id="gx-story" aria-live="polite">
          <h2 className="display">{g.name}</h2>
          <p className="lead mint-text">Graduated {g.when}</p>
          <p className="gx__text">{g.story}</p>
          {g.ig && <a className="link" href={`https://www.instagram.com/${g.ig}/`} target="_blank" rel="noopener noreferrer">@{g.ig}</a>}
        </div>
      </div>
      <ul className="gx__strip" role="tablist" aria-label="Graduates">
        {graduates.map((x, i) => (
          <li key={x.img} role="presentation">
            <button type="button" role="tab" aria-selected={i === sel} aria-controls="gx-story" className="gx__thumb" onClick={() => setSel(i)}>
              <span className="media"><Img slug={x.img} alt="" sizes="(min-width: 1024px) 14vw, 25vw" h="16vh" /></span>
              <span className="gx__name">{x.name}</span>
            </button>
          </li>
        ))}
        <li className="gx__art" aria-hidden="true"><img src="/svg/graduates-asana.svg" alt="" width={160} height={140} /></li>
      </ul>
    </>
  );
}
