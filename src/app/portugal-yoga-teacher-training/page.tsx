import type { Metadata } from 'next';
import Link from 'next/link';
import Img from '@/components/Img';
import Arrow from '@/components/Arrow';
import KineticTitle from '@/components/KineticTitle';
import Reveal from '@/components/Reveal';
import Tabs from '@/components/Tabs';
import CloseCta from '@/components/CloseCta';
import { contact, curriculum, dates, portugalDay, portugalIncluded, portugalRooms } from '@/lib/content';

export const metadata: Metadata = {
  title: '200 Hour Yoga Teacher Training in Portugal',
  description: 'All-inclusive 200 hour Yoga Alliance teacher training near Ericeira, Portugal, at Casa Paço D’Ilhas. Dates, schedule, fees and rooms.',
};

const why = [
  { icon: 'team-teachers-icon', t: 'Yoga for every body', d: 'Inclusive, down to earth, open to all levels.' },
  { icon: 'learning-environment', t: 'Max 18 students', d: 'An intimate group with personal attention.' },
  { icon: 'certification-icon', t: 'Senior E-RYT team', d: 'Passionate teachers, experts in their field.' },
  { icon: 'course-booklet-icon', t: 'In-depth curriculum', d: 'Find your voice as a teacher and as a human.' },
  { icon: 'venue-icon', t: 'All-inclusive stay', d: 'On-site rooms and fresh vegetarian meals.' },
  { icon: 'graduates-asana', t: 'Lifelong support', d: '300HR YTT, YACEP and a global community.' },
];

export default function Portugal() {
  return (
    <>
      <section className="frame frame--hero pt-hero dark" aria-labelledby="pt-title">
        <Img slug="portugal-surf" alt="Two surfers carrying their boards along the beach near Ericeira" priority sizes="100vw" h="100vh" className="cover" />
        <div className="pt-hero__body pad">
          <KineticTitle as="h1" id="pt-title" className="display" parts={['Yoga teacher training ', { mint: 'Portugal' }]} />
          <div className="pt-hero__row">
            <div className="pt-hero__when">
              <p className="lead">200 hour YTT, all-inclusive</p>
              <ul className="date-list">{dates.portugal.map(d => <li key={d}>{d}</li>)}</ul>
            </div>
            <div className="btns">
              <a className="btn btn--mint" href={contact.whatsapp} target="_blank" rel="noopener noreferrer">Sign up now <Arrow /></a>
              <a className="btn btn--ghost" href={contact.discoveryCall} target="_blank" rel="noopener noreferrer">Book a discovery call</a>
            </div>
          </div>
        </div>
      </section>

      <section className="frame pt-intro paper" aria-labelledby="pt-intro-title">
        <div className="pt-intro__text pad">
          <KineticTitle id="pt-intro-title" className="h2" parts={['Surf, yoga and the ', { hl: 'Atlantic' }]} />
          <p className="lead">On the outskirts of Ericeira, 35 km from Lisbon, perched on sandstone cliffs above the ocean.</p>
          <p>The same life-changing Hatha & Vinyasa program we have run in Bali since 2017, in a town where time slows down. Local charm, global surf culture and yoga, all in one journey.</p>
        </div>
        <div className="pt-intro__big media"><Img slug="portugal-venue" alt="Casa Paço D’Ilhas venue with pool and gardens" sizes="(min-width: 1024px) 42vw, 100vw" h="92vh" /></div>
        <div className="pt-intro__stack">
          <div className="media"><Img slug="portugal-class" alt="Outdoor yoga class in the venue garden" sizes="(min-width: 1024px) 22vw, 100vw" h="50vh" /></div>
          <div className="media"><Img slug="blog-why-portugal" alt="Students practising in a garden in Portugal" sizes="(min-width: 1024px) 22vw, 100vw" h="50vh" /></div>
        </div>
      </section>

      <section className="frame pt-why mint" aria-labelledby="pt-why-title">
        <div className="pt-why__head pad">
          <KineticTitle id="pt-why-title" className="h2" parts={['Why train with us in Portugal']} />
        </div>
        <ul className="pt-why__grid">
          {why.map((w, i) => (
            <Reveal as="li" key={w.t} delay={i * 0.05}>
              <img src={`/svg/${w.icon}.svg`} alt="" width={84} height={84} />
              <h3 className="h3">{w.t}</h3>
              <p>{w.d}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="frame pt-day dark" aria-labelledby="pt-day-title">
        <div className="pt-day__l">
          <div className="pt-day__head pad">
            <KineticTitle id="pt-day-title" className="h2" parts={['A day at the ', { mint: 'training' }]} />
            <p className="muted">Evenings bring philosophy, kirtan, full moon and fire ceremonies, yin and meditation.</p>
          </div>
          <ol className="timeline">
            {portugalDay.map(([t, d]) => (
              <li key={t}><time>{t}</time><span>{d}</span></li>
            ))}
          </ol>
        </div>
        <div className="pt-day__course pad">
          <Tabs tabs={curriculum.map(c => ({
            label: c.title,
            content: <ul className="pt-day__items">{c.items.map(i => <li key={i}>{i}</li>)}</ul>,
          }))} />
        </div>
      </section>

      <section className="frame pt-invest fee-split white" aria-labelledby="pt-inv-title">
        <div className="pt-invest__text fs__top pad">
          <KineticTitle id="pt-inv-title" className="h2" parts={['Investment, ', { hl: 'all-inclusive' }]} />
          <div className="pt-price">
            <div><p className="fee__price">4.400€</p><p>Early bird, for the first 6 confirmed students (200€ off).</p></div>
            <div><p className="fee__price">4.600–5.350€</p><p>Regular fee, depending on your room.</p></div>
          </div>
          <p className="small muted">A 30% deposit secures your spot after your application is approved. The balance is due 4 months before the training. The deposit is non-refundable.</p>
        </div>
        <div className="media fs__img"><Img slug="blog-prepare" alt="Cork blocks and a Peaceful Warriors bottle beside a resting student" sizes="(min-width: 1024px) 60vw, 100vw" h="48vh" /></div>
        <div className="pt-invest__inc fs__inc dark pad">
          <h3 className="h3 mint-text">What’s included</h3>
          <ul className="ticks">{portugalIncluded.map(i => <li key={i}>{i}</li>)}</ul>
          <Link href="/contact" className="btn btn--mint">Start your application <Arrow /></Link>
        </div>
      </section>

      <section className="frame pt-rooms paper" aria-labelledby="pt-rooms-title">
        <div className="pt-rooms__text pad">
          <KineticTitle id="pt-rooms-title" className="h2" parts={['Casa Paço ', { hl: 'D’Ilhas' }]} />
          <p>Traditional heritage houses with contemporary comfort. Twin shared and private rooms, two pools, linen, towels and an Ayurvedic soap bar. Prices for 21 nights, course included.</p>
          <ul className="pt-rooms__list rule-list">
            {portugalRooms.map(([n, d, p]) => (
              <li key={n + d}><span><strong>{n}</strong><small>{d}</small></span><span className="ledger__p">{p}</span></li>
            ))}
          </ul>
        </div>
        <div className="pt-rooms__media media"><Img slug="garden-class" alt="A morning class among tropical plants" sizes="(min-width: 1024px) 34vw, 100vw" /></div>
      </section>

      <CloseCta image="portugal-class" imageAlt="Students on their mats in the Portugal venue garden" variant="right" tone="mint" show={['portugal']} />
    </>
  );
}
