'use client';
import { motion, useReducedMotion } from 'motion/react';
import { Fragment } from 'react';

type Part = string | { hl: string } | { mint: string } | { br: true };
type Props = { as?: 'h1' | 'h2' | 'h3'; className?: string; parts: Part[]; id?: string };

/** Heading whose words rise inside their own line box when it enters the screen. */
export default function KineticTitle({ as = 'h2', className, parts, id }: Props) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  let i = 0;
  const words = (text: string, cls?: string) =>
    text.split(/(\s+)/).map((w, k) => {
      if (/^\s+$/.test(w)) return <Fragment key={k}>{w}</Fragment>;
      const n = i++;
      return (
        <span className="kt-w" key={k}>
          <motion.span
            className={cls ? `kt-i ${cls}` : 'kt-i'}
            variants={{ hidden: { y: reduce ? 0 : '105%' }, show: { y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: n * 0.05 } } }}
          >
            {w}
          </motion.span>
        </span>
      );
    });
  return (
    <Tag id={id} className={className} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }}>
      {parts.map((p, k) => {
        if (typeof p === 'string') return <Fragment key={k}>{words(p)}</Fragment>;
        if ('br' in p) return <br key={k} />;
        if ('hl' in p) return <span key={k} className="hl">{words(p.hl)}</span>;
        return <span key={k} className="mint-text">{words(p.mint)}</span>;
      })}
    </Tag>
  );
}
