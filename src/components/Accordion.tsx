'use client';
import { useId, useState } from 'react';
import type { Faq } from '@/lib/content';

/** One answer open at a time, so the list keeps a predictable height. */
export default function Accordion({ items, initial = 0 }: { items: Faq[]; initial?: number }) {
  const [open, setOpen] = useState<number>(initial);
  const base = useId();
  return (
    <div className="acc">
      {items.map((it, i) => (
        <div className="acc__item" key={it.q}>
          <h3 style={{ fontSize: 'inherit', lineHeight: 'inherit' }}>
            <button type="button" className="acc__q" aria-expanded={open === i} aria-controls={`${base}-${i}`}
              onClick={() => setOpen(o => (o === i ? -1 : i))}>
              <span>{it.q}</span><span className="acc__plus" aria-hidden="true" />
            </button>
          </h3>
          <div className="acc__a" id={`${base}-${i}`} data-open={open === i} role="region" aria-hidden={open !== i}>
            <div><p>{it.a}</p></div>
          </div>
        </div>
      ))}
    </div>
  );
}
