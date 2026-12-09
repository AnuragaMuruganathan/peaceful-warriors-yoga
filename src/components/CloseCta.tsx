import Link from 'next/link';
import { contact, dates } from '@/lib/content';
import Img from './Img';
import Arrow from './Arrow';
import KineticTitle from './KineticTitle';

type Props = { image: string; imageAlt: string; variant?: 'left' | 'right'; tone?: 'paper' | 'mint' | 'white'; show?: ('bali' | 'portugal')[]; title?: string };

/** The closing section: dates + two actions, sized so it and the footer fill one screen. */
export default function CloseCta({ image, imageAlt, variant = 'right', tone = 'paper', show = ['bali', 'portugal'], title }: Props) {
  return (
    <section className={`frame frame--last close ${tone} close--${variant}`} aria-labelledby="close-title">
      <div className="close__text pad">
        <KineticTitle id="close-title" className="h2" parts={title ? [title] : ['Ready to join the path of the ', { hl: 'Peaceful Warrior?' }]} />
        <div className="close__dates">
          {show.includes('bali') && (
            <div><Link href="/bali-yoga-teacher-training" className="close__label">Bali 200 hour YTT</Link><ul className="date-list">{dates.bali.map(d => <li key={d}>{d}</li>)}</ul></div>
          )}
          {show.includes('portugal') && (
            <div><Link href="/portugal-yoga-teacher-training" className="close__label">Portugal 200 hour YTT</Link><ul className="date-list">{dates.portugal.map(d => <li key={d}>{d}</li>)}</ul></div>
          )}
        </div>
        <div className="btns">
          <a className="btn btn--ink" href={contact.whatsapp} target="_blank" rel="noopener noreferrer">Message us <Arrow /></a>
          <a className="btn btn--ghost" href={contact.discoveryCall} target="_blank" rel="noopener noreferrer">Book a discovery call</a>
        </div>
      </div>
      <div className="close__media media"><Img slug={image} alt={imageAlt} sizes="(min-width: 1024px) 45vw, 100vw" h="70vh" /></div>
    </section>
  );
}
