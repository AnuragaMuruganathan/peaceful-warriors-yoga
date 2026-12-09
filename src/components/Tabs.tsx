'use client';
import { useId, useRef, useState } from 'react';

type Tab = { label: string; content: React.ReactNode };

/** Accessible tabs. Inactive panels are hidden. */
export default function Tabs({ tabs, className }: { tabs: Tab[]; className?: string }) {
  const [active, setActive] = useState(0);
  const base = useId();
  const btns = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: React.KeyboardEvent) => {
    const d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (active + d + tabs.length) % tabs.length;
    setActive(n);
    btns.current[n]?.focus();
  };
  return (
    <div className={`tabs ${className ?? ''}`}>
      <div className="tabs__list" role="tablist" onKeyDown={onKey}>
        {tabs.map((t, i) => (
          <button key={t.label} ref={el => { btns.current[i] = el; }} role="tab" type="button" className="tabs__btn"
            id={`${base}-t${i}`} aria-controls={`${base}-p${i}`} aria-selected={active === i} tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}>
            {t.label}
          </button>
        ))}
      </div>
      <div className="tabs__panels">
        {tabs.map((t, i) => (
          <div key={t.label} role="tabpanel" className="tabs__panel" id={`${base}-p${i}`} aria-labelledby={`${base}-t${i}`} hidden={active !== i}>
            {t.content}
          </div>
        ))}
      </div>
    </div>
  );
}
