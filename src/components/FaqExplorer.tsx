'use client';
import { useState } from 'react';
import Accordion from './Accordion';
import type { Faq } from '@/lib/content';

export default function FaqExplorer({ groups }: { groups: { title: string; items: Faq[] }[] }) {
  const [g, setG] = useState(0);
  return (
    <div className="fx">
      <div className="fx__groups" role="tablist" aria-label="Topics">
        {groups.map((x, i) => (
          <button key={x.title} type="button" role="tab" aria-selected={i === g} aria-controls="fx-panel" className="fx__g" onClick={() => setG(i)}>
            {x.title}
          </button>
        ))}
      </div>
      <div className="fx__panel" id="fx-panel" role="tabpanel">
        <Accordion key={g} items={groups[g].items} />
      </div>
    </div>
  );
}
