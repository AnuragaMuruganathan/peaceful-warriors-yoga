'use client';
import { useEffect, useState } from 'react';
import Img from './Img';
import type { Teacher } from '@/lib/content';

/** Portrait wall + bio bar. Selecting a portrait swaps the bio; the URL hash deep-links a teacher. */
export default function TeacherExplorer({ teachers }: { teachers: Teacher[] }) {
  const [sel, setSel] = useState(0);
  useEffect(() => {
    const pick = () => {
      const i = teachers.findIndex(t => t.slug === location.hash.slice(1));
      if (i >= 0) setSel(i);
    };
    pick();
    window.addEventListener('hashchange', pick);
    return () => window.removeEventListener('hashchange', pick);
  }, [teachers]);
  const t = teachers[sel];
  return (
    <>
      <ul className="tx__grid" role="tablist" aria-label="Teachers">
        {teachers.map((x, i) => (
          <li key={x.slug} id={x.slug} role="presentation">
            <button type="button" role="tab" aria-selected={i === sel} aria-controls="tx-bio" className="tx__p" onClick={() => { setSel(i); history.replaceState(null, '', `#${x.slug}`); }}>
              <span className="media"><Img slug={x.img} alt="" sizes="(min-width: 1024px) 16vw, 33vw" h="36vh" /></span>
              <span className="portrait__name">{x.name}</span>
            </button>
          </li>
        ))}
        <li className="tx__art" aria-hidden="true"><img src="/svg/warrior-pose.svg" alt="" width={200} height={160} /></li>
      </ul>
      <div className="tx__bio dark pad" id="tx-bio" role="tabpanel" aria-live="polite">
        <div className="tx__who">
          <h2 className="h2 mint-text">{t.name}</h2>
          <p className="lead">{t.full !== t.name ? `${t.full}, ` : ''}{t.role}</p>
        </div>
        <p className="tx__text">{t.bio}</p>
        {t.ig && <a className="link mint-text" href={`https://www.instagram.com/${t.ig}/`} target="_blank" rel="noopener noreferrer">@{t.ig}</a>}
      </div>
    </>
  );
}
