import type { Metadata } from 'next';
import Link from 'next/link';
import Img from '@/components/Img';
import Arrow from '@/components/Arrow';
import KineticTitle from '@/components/KineticTitle';
import VideoTile from '@/components/VideoTile';
import Accordion from '@/components/Accordion';
import CloseCta from '@/components/CloseCta';
import { contact, curriculum, dates, hybridIncluded, reading, videos } from '@/lib/content';

export const metadata: Metadata = {
  title: '200 Hour Hybrid Yoga Teacher Training',
  description: 'Design your own online + in-person 200 hour Yoga Alliance teacher training: study online at your own pace and join us in Bali for 1 to 4 weeks.',
};

export default function Hybrid() {
  return (
    <>
      <section className="frame frame--hero hy-hero" aria-labelledby="hy-title">
        <div className="hy-hero__media media"><Img slug="online-hero" alt="A quiet shala with bolsters and a flower mandala" priority sizes="(min-width: 1024px) 60vw, 100vw" h="92vh" /></div>
        <div className="hy-hero__text mint pad">
          <KineticTitle as="h1" id="hy-title" className="h1" parts={['200 hour ', { hl: 'hybrid' }, ' yoga teacher training']} />
          <p className="lead">Online + in person in Bali. Design a training that fits your life.</p>
          <ul className="date-list">{dates.bali.map(d => <li key={d}>{d}</li>)}</ul>
          <div className="btns">
            <a className="btn btn--ink" href={contact.whatsapp} target="_blank" rel="noopener noreferrer">Sign up now <Arrow /></a>
            <a className="btn btn--ghost" href={contact.discoveryCall} target="_blank" rel="noopener noreferrer">Book a discovery call</a>
          </div>
        </div>
      </section>

      <section className="frame hy-how paper" aria-labelledby="hy-how-title">
        <div className="hy-how__head pad">
          <KineticTitle id="hy-how-title" className="h2" parts={['How it ', { hl: 'works' }]} />
          <p className="lead">Only 2 weeks in Bali? Working part-time, or a family at home? Anything is possible.</p>
        </div>
        <div className="eq">
          <div className="eq__tile white"><img src="/svg/online-training-icon.svg" alt="" width={110} height={110} /><h3 className="h3">Study online</h3><p>Masterclasses, practices and clinics, at your own pace.</p></div>
          <span className="eq__op" aria-hidden="true">+</span>
          <div className="eq__tile white"><img src="/svg/venue-icon.svg" alt="" width={110} height={110} /><h3 className="h3">Join us in Bali</h3><p>1, 2, 3 or 4 weeks in person, on any training date.</p></div>
          <span className="eq__op" aria-hidden="true">=</span>
          <div className="eq__tile dark"><img src="/svg/certification-icon.svg" alt="" width={110} height={110} className="inv" /><h3 className="h3 mint-text">Certified</h3><p>The same Yoga Alliance certification as in-person only.</p></div>
        </div>
        <div className="hy-how__video">
          <VideoTile id={videos.hybridTeaser} image="online-teaser" title="The online experience" sizes="(min-width: 1024px) 40vw, 100vw" h="62vh" />
          <div className="hy-how__note dark pad">
            <p>We advise you on what to study online and what to do in person, based on your needs. We are with you every step of the way.</p>
            <a className="link mint-text" href={contact.discoveryCall} target="_blank" rel="noopener noreferrer">Plan it on a call <Arrow /></a>
          </div>
        </div>
      </section>

      <section className="frame hy-learn dark" aria-labelledby="hy-learn-title">
        <div className="hy-learn__media media"><Img slug="blog-habits" alt="A yoga class on the beach at sunset" sizes="(min-width: 1024px) 38vw, 100vw" h="92vh" /></div>
        <div className="hy-learn__text pad">
          <KineticTitle id="hy-learn-title" className="h2" parts={['Learn your ', { mint: 'way' }]} />
          <div className="hy-cols">
            <div><img src="/svg/learning-environment.svg" alt="" width={72} height={72} className="inv" /><h3 className="h3">Learning environment</h3><p>Pre-recorded, modular and flexible. Study whenever it suits you.</p></div>
            <div><img src="/svg/rys200.svg" alt="" width={72} height={72} className="inv" /><h3 className="h3">Yoga Alliance</h3><p>Accredited in your own time, at your own pace.</p></div>
            <div><img src="/svg/team-teachers-icon.svg" alt="" width={72} height={72} className="inv" /><h3 className="h3">Team of teachers</h3><p>Passionate E-RYT experts who help you find your voice.</p></div>
            <div><img src="/svg/certification-icon.svg" alt="" width={72} height={72} className="inv" /><h3 className="h3">Exam & certificate</h3><p>Complete every module and a practical exam to receive your RYT certificate.</p></div>
          </div>
        </div>
      </section>

      <section className="frame hy-course white" aria-labelledby="hy-course-title">
        <div className="hy-course__text pad">
          <KineticTitle id="hy-course-title" className="h2" parts={['The ', { hl: 'course' }]} />
          <Accordion items={[
            ...curriculum.map(c => ({ q: c.title, a: c.items.join(', ') + '.' })),
            { q: 'Study material', a: 'Asana, anatomy, philosophy, sequencing and teaching-demographics manuals, exactly as for the in-person training.' },
            { q: 'Recommended reading', a: reading.map(([b, a]) => `${b} (${a})`).join(', ') + '. No reading needed before you start.' },
          ]} />
        </div>
        <div className="hy-course__media media"><Img slug="blog-hybrid" alt="A yogi in a side angle stretch on a rock at the sea" sizes="(min-width: 1024px) 40vw, 100vw" h="92vh" /></div>
      </section>

      <section className="frame hy-fee fee-split mint" aria-labelledby="hy-fee-title">
        <div className="hy-fee__text fs__top pad">
          <KineticTitle id="hy-fee-title" className="h2" parts={['Course fee & payment']} />
          <p className="lead">One fee covers two trainings: the online and the in-person training.</p>
          <div className="fees">
            <div className="fee fee--hi"><h3 className="h3">Early bird</h3><p className="fee__price">40 juta</p><p>approx. US$ 2,350 for the first 10 students on a date.</p></div>
            <div className="fee"><h3 className="h3">Regular</h3><p className="fee__price">50 juta</p><p>approx. US$ 2,950, excluding accommodation.</p></div>
            <div className="fee"><h3 className="h3">To start</h3><p className="fee__price">15 juta</p><p>10 juta online fee + 5 juta deposit for your Bali date.</p></div>
          </div>
          <p className="small">Start the online course straight away. The balance is due 30 days before your in-person training.</p>
        </div>
        <div className="media fs__img"><Img slug="blog-online" alt="Course manual, laptop and phone set up for the online training" sizes="(min-width: 1024px) 63vw, 100vw" h="40vh" /></div>
        <div className="hy-fee__inc fs__inc card">
          <h3 className="h3">What’s included</h3>
          <ul className="ticks">{hybridIncluded.map(i => <li key={i}>{i}</li>)}</ul>
          <Link href="/contact" className="btn btn--ink">Start your application <Arrow /></Link>
        </div>
      </section>

      <CloseCta image="teaser" imageAlt="Students practising together in the shala" variant="left" tone="paper" show={['bali']} />
    </>
  );
}
