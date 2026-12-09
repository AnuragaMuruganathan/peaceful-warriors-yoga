import type { Metadata } from 'next';
import Link from 'next/link';
import Img from '@/components/Img';
import Arrow from '@/components/Arrow';
import KineticTitle from '@/components/KineticTitle';
import CloseCta from '@/components/CloseCta';

export const metadata: Metadata = {
  title: 'Our Story',
  description: 'The Peaceful Warriors Yoga School was founded in Bali in 2017 by Maria and Bente. Yoga Alliance registered 200 and 300 hour teacher trainings.',
};

export default function About() {
  return (
    <>
      <section className="frame frame--hero ab-hero dark" aria-labelledby="ab-title">
        <Img slug="about-hero" alt="Rice terraces and the volcano in Bali at sunrise" priority sizes="100vw" h="100vh" className="cover" />
        <div className="ab-hero__panel pad">
          <KineticTitle as="h1" id="ab-title" className="display" parts={['Our ', { mint: 'story' }]} />
          <p className="lead">Founded in 2017 by Maria and Bente, The Peaceful Warriors is a highly regarded school for 200 and 300 hour Yoga Teacher Trainings.</p>
          <p>A training here is a personal journey of exploration, growth and transformation. You learn with like-minded people from all over the world, make memories and become family.</p>
        </div>
      </section>

      <section className="frame pillars paper" aria-label="What we stand for">
        <Link href="/contact" className="pillar tile">
          <div className="media shade"><Img slug="mandala" alt="" sizes="(min-width: 1024px) 34vw, 100vw" h="92vh" /></div>
          <div className="tile__label"><h2 className="h2">Bali island</h2><p className="tile__line">Founded and based on the magical island of Bali. <Arrow /></p></div>
        </Link>
        <Link href="/meet-the-warriors" className="pillar tile">
          <div className="media shade"><Img slug="teaser" alt="" sizes="(min-width: 1024px) 34vw, 100vw" h="92vh" /></div>
          <div className="tile__label"><h2 className="h2">Inspiring teachers</h2><p className="tile__line">Senior teachers, all experts in their field. <Arrow /></p></div>
        </Link>
        <Link href="/bali-yoga-teacher-training" className="pillar tile pillar--mint">
          <img src="/svg/rys200.svg" alt="Yoga Alliance RYS 200" className="pillar__badge" width={260} height={260} />
          <div className="tile__label tile__label--ink"><h2 className="h2">Yoga Alliance registered</h2><p className="tile__line">The skills, knowledge and confidence to teach anywhere. <Arrow /></p></div>
        </Link>
      </section>

      <section className="frame journey dark" aria-labelledby="journey-title">
        <div className="journey__text pad">
          <KineticTitle id="journey-title" className="h2" parts={['The ', { mint: 'journey' }]} />
          <p className="lead">Yoga is a life journey of self-awareness and personal transformation.</p>
          <p>You leave not only as a newly certified yoga teacher, but with a new way of looking at the world. And like the Balinese, we believe in the power of a smile: we study hard and always make time for play and a good laugh.</p>
          <img src="/svg/graduates-asana.svg" alt="" className="journey__art" width={220} height={160} />
        </div>
        <div className="journey__grid">
          <div className="media j-a"><Img slug="faqs-hero" alt="Smiling students sitting together" sizes="(min-width: 1024px) 60vw, 100vw" h="50vh" /></div>
          <div className="media j-b"><Img slug="blog-reality" alt="A teacher guiding students in a class" sizes="(min-width: 1024px) 30vw, 50vw" h="42vh" /></div>
          <div className="media j-c"><Img slug="day-in-life" alt="Students with arms around each other in a circle" sizes="(min-width: 1024px) 30vw, 50vw" h="42vh" /></div>
        </div>
      </section>

      <CloseCta image="beach-group" imageAlt="Graduates arm in arm looking out to sea" variant="right" tone="white" />
    </>
  );
}
