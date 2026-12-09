import type { Metadata } from 'next';
import Link from 'next/link';
import Img from '@/components/Img';
import Arrow from '@/components/Arrow';
import KineticTitle from '@/components/KineticTitle';
import VideoTile from '@/components/VideoTile';
import Tabs from '@/components/Tabs';
import Reveal from '@/components/Reveal';
import CloseCta from '@/components/CloseCta';
import { baliDay, baliIncluded, baliRooms, contact, curriculum, dates, reading, videos } from '@/lib/content';

export const metadata: Metadata = {
  title: '200 Hour Yoga Teacher Training in Bali',
  description: 'Yoga Alliance certified 200 hour Hatha & Vinyasa teacher training in Canggu, Bali. Dates, curriculum, fees and accommodation at Cosmos Oasis.',
};

const why = [
  ['For every body', 'Integrity, diversity and inclusivity. Open to all levels.'],
  ['Max 25 students', 'Max 5 trainings a year, never back to back.'],
  ['Senior E-RYT teachers', 'Plus 1–2 graduate assistants and extra support for non-native speakers.'],
  ['Design your journey', 'Join in person for 4 weeks, or go hybrid: part online, part Bali.'],
  ['Stay on-site or off', 'Affordable rooms at the venue, or a place nearby. Your choice.'],
  ['Flexible booking', 'Your deposit is never lost: move it to any future date.'],
  ['A global family', 'Strangers become family. A home with us wherever you go.'],
  ['Keep learning', '300HR YTT and Yoga Alliance continuing education (YACEP).'],
];

export default function Bali() {
  return (
    <>
      <section className="frame frame--hero split-hero" aria-labelledby="bali-title">
        <div className="split-hero__text dark pad">
          <KineticTitle as="h1" id="bali-title" className="h1" parts={['200 hour yoga teacher training in ', { mint: 'Bali' }]} />
          <p className="lead">Become a certified yoga instructor with The Peaceful Warriors, in the heart of Canggu.</p>
          <ul className="date-list">{dates.bali.map(d => <li key={d}>{d} <span className="tag">Early bird</span></li>)}</ul>
          <div className="btns">
            <a className="btn btn--mint" href={contact.whatsapp} target="_blank" rel="noopener noreferrer">Sign up now <Arrow /></a>
            <a className="btn btn--ghost" href={contact.discoveryCall} target="_blank" rel="noopener noreferrer">Book a discovery call</a>
          </div>
        </div>
        <div className="split-hero__media media"><Img slug="bali-hero" alt="Students in a low lunge with arms raised in the Bali shala" priority sizes="(min-width: 1024px) 58vw, 100vw" h="90vh" /></div>
      </section>

      <section className="frame exp paper" aria-labelledby="exp-title">
        <div className="exp__text pad">
          <KineticTitle id="exp-title" className="h2" parts={['The YTT ', { hl: 'experience' }]} />
          <p className="lead">Learn the art of teaching yoga, deepen your practice and find your own voice.</p>
          <p>We blend traditional Hatha with contemporary Vinyasa: a grounding practice side by side with a creative, playful flow. East meets West, ancient wisdom meets modern evolution.</p>
          <p>Our Yoga Alliance accredited program gives you the credentials to teach all over the world.</p>
        </div>
        <div className="exp__mosaic">
          <VideoTile id={videos.baliTeaser} image="bali-teaser" title="Inside the Bali training" className="exp__v" sizes="(min-width: 1024px) 34vw, 100vw" h="90vh" />
          <div className="media exp__a"><Img slug="blog-canggu" alt="A full yoga class with arms raised in an open shala" sizes="(min-width: 1024px) 26vw, 50vw" h="50vh" /></div>
          <div className="media exp__b"><Img slug="blog-certification" alt="Graduates holding their yoga teacher certificates" sizes="(min-width: 1024px) 26vw, 50vw" h="50vh" /></div>
        </div>
      </section>

      <section className="frame reasons dark" aria-labelledby="reasons-title">
        <div className="reasons__head pad">
          <KineticTitle id="reasons-title" className="h2" parts={['Why the path of the ', { mint: 'Peaceful Warriors?' }]} />
          <div className="media reasons__img"><Img slug="journey" alt="A student stretching against a red wall" sizes="(min-width: 1024px) 30vw, 100vw" h="62vh" /></div>
        </div>
        <ul className="reasons__list">
          {why.map(([t, d], i) => (
            <Reveal as="li" key={t} delay={(i % 4) * 0.05}>
              <h3 className="h3 mint-text">{t}</h3>
              <p>{d}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="frame course white" aria-labelledby="course-title">
        <div className="course__side mint pad">
          <KineticTitle id="course-title" className="h2" parts={['The ', { hl: 'course' }]} />
          <p className="lead">200 hours of Hatha & Vinyasa, anatomy, philosophy and the art of teaching.</p>
          <img src="/svg/training-schedule-icon.svg" alt="" className="course__art" width={300} height={220} />
        </div>
        <div className="course__main pad">
          <Tabs tabs={[
            { label: 'Topics covered', content: (
              <div className="topics">
                {curriculum.map(c => (
                  <div key={c.title}>
                    <h3 className="h3">{c.title}</h3>
                    <ul className="ticks">{c.items.map(i => <li key={i}>{i}</li>)}</ul>
                  </div>
                ))}
              </div>
            ) },
            { label: 'A day at the YTT', content: (
              <div className="day">
                <ul className="day__list rule-list">
                  {baliDay.map(([t, d]) => <li key={t}><span className="day__t">{t}</span><span>{d}</span></li>)}
                </ul>
                <p className="muted">Monday to Saturday. Once or twice a week there is an evening program: philosophy, kirtan, movie night or meditation. Sundays are yours.</p>
              </div>
            ) },
            { label: 'Recommended reading', content: (
              <div className="books">
                {reading.map(([b, a]) => <div key={b} className="book"><img src="/svg/readings.svg" alt="" width={56} height={56} /><div><h3 className="h3">{b}</h3><p className="muted">{a}</p></div></div>)}
                <p className="muted books__note">No reading needed before you arrive. All study material is provided.</p>
              </div>
            ) },
          ]} />
        </div>
      </section>

      <section className="frame invest fee-split mint" aria-labelledby="invest-title">
        <div className="invest__fees fs__top pad">
          <KineticTitle id="invest-title" className="h2" parts={['Investment & what you get']} />
          <div className="fees">
            <div className="fee fee--hi"><h3 className="h3">Early bird</h3><p className="fee__price">40 juta</p><p>approx. US$ 2,350 for the first 10 confirmed students. Save 10 juta.</p></div>
            <div className="fee"><h3 className="h3">Regular</h3><p className="fee__price">50 juta</p><p>approx. US$ 2,950, excluding accommodation.</p></div>
            <div className="fee"><h3 className="h3">Deposit</h3><p className="fee__price">8.5 juta</p><p>approx. US$ 500 after your application is approved.</p></div>
          </div>
          <p className="small">The balance is due 30 days before the training. The deposit is non-refundable but never lost: you can transfer it to a future date.</p>
        </div>
        <div className="media fs__img"><Img slug="bente-hero" alt="A teacher leading a relaxation class in the open-air shala" sizes="(min-width: 1024px) 63vw, 100vw" h="46vh" /></div>
        <div className="invest__inc fs__inc card">
          <h3 className="h3">What’s included</h3>
          <ul className="ticks">{baliIncluded.map(i => <li key={i}>{i}</li>)}</ul>
          <Link href="/contact" className="btn btn--ink">Start your application <Arrow /></Link>
        </div>
      </section>

      <section className="frame venue paper" aria-labelledby="venue-title">
        <div className="venue__media media"><Img slug="shala-group" alt="Students sitting together in the shala at Cosmos Oasis" sizes="(min-width: 1024px) 50vw, 100vw" h="92vh" /></div>
        <div className="venue__text pad">
          <KineticTitle id="venue-title" className="h2" parts={['Cosmos ', { hl: 'Oasis' }]} />
          <p>A contemporary yoga ashram among the rice fields: a spacious shala, pool, shared kitchen and lounge. Under 2 km from Echo Beach and 45 minutes from the airport.</p>
          <div className="ledger">
            <p className="ledger__cap">On-site rooms, 26 nights</p>
            <ul className="rule-list">
              {baliRooms.map(([r, j, u]) => <li key={r}><span>{r}</span><span className="ledger__p">{j}<small>{u}</small></span></li>)}
            </ul>
          </div>
          <p className="muted small">About half of our students stay off-site. We happily share our list of places nearby.</p>
        </div>
      </section>

      <section className="frame bali-life dark" aria-labelledby="life-title">
        <div className="bali-life__text pad">
          <KineticTitle id="life-title" className="h2" parts={['We love ', { mint: 'Bali' }]} />
          <p className="lead">Culture, food, people and surf.</p>
          <p>Canggu is a surfer town packed with healthy cafés, warungs and creative spirits. Catch a wave on your complimentary surf lesson, try the ice bath, and join us at Tirta Empul, Bali’s mother temple.</p>
        </div>
        <div className="bali-life__grid">
          <div className="media bl-a"><Img slug="warriors-hero" alt="Balinese dancers in traditional dress" sizes="(min-width: 1024px) 34vw, 100vw" h="92vh" /></div>
          <div className="media bl-b"><Img slug="blog-transform" alt="Young Balinese women in ceremonial dress" sizes="(min-width: 1024px) 26vw, 50vw" h="50vh" /></div>
          <div className="media bl-c"><Img slug="beach-group" alt="Graduates arm in arm on the beach" sizes="(min-width: 1024px) 26vw, 50vw" h="50vh" /></div>
        </div>
      </section>

      <CloseCta image="bali-teaser" imageAlt="A yogi in a side angle stretch on the rocks by the sea" variant="left" tone="white" show={['bali']} />
    </>
  );
}
