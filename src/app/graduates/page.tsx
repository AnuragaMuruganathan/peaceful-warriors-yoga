import type { Metadata } from 'next';
import Img from '@/components/Img';
import KineticTitle from '@/components/KineticTitle';
import GraduateExplorer from '@/components/GraduateExplorer';
import VideoTile from '@/components/VideoTile';
import Reveal from '@/components/Reveal';
import { contact, graduates, quotes, videos, videoTestimonials } from '@/lib/content';
import Arrow from '@/components/Arrow';

export const metadata: Metadata = {
  title: 'Graduates & Testimonials',
  description: 'Read the stories of The Peaceful Warriors yoga teacher training graduates from around the world, and watch their video testimonials.',
};

export default function Graduates() {
  return (
    <>
      <section className="frame frame--hero gr-hero" aria-labelledby="gr-title">
        <div className="gr-hero__text pad">
          <KineticTitle as="h1" id="gr-title" className="h1" parts={['Yoga teacher training ', { hl: 'graduates' }]} />
          <p className="lead">With 1200+ graduates to date, these are some of their stories. Where are they now?</p>
        </div>
        <div className="gr-hero__media media"><Img slug="graduates-hero" alt="Graduates relaxing together on the rocks by the sea" priority sizes="(min-width: 1024px) 62vw, 100vw" h="92vh" /></div>
      </section>

      <section className="frame gx white" aria-label="Graduate stories">
        <GraduateExplorer graduates={graduates} />
      </section>

      <section id="testimonials" className="frame gq mint" aria-labelledby="gq-title">
        <div className="gq__head pad">
          <KineticTitle id="gq-title" className="h2" parts={['Some nice words from our ', { hl: 'graduates' }]} />
        </div>
        <div className="gq__cards">
          {quotes.map((q, i) => (
            <Reveal as="article" key={q.name} className="gq__card" delay={i * 0.06}>
              <div className="gq__who">
                <span className="gq__avatar"><Img slug={q.img} alt="" sizes="72px" /></span>
                <span><strong>{q.name}</strong><span className="muted">{q.from}, {q.when}</span></span>
              </div>
              <h3 className="h3">“{q.title}”</h3>
              <p>{q.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="frame frame--last gv dark" aria-labelledby="gv-title">
        <div className="gv__head pad">
          <KineticTitle id="gv-title" className="h2" parts={['Hear it from ', { mint: 'them' }]} />
          <a className="btn btn--mint" href={contact.whatsapp} target="_blank" rel="noopener noreferrer">Your journey begins now <Arrow /></a>
        </div>
        <div className="gv__grid">
          <VideoTile id={videos.graduates2022} image="testimonials-hero" title="Graduates 2022" cta="In-person yoga teacher training" sizes="(min-width: 1024px) 40vw, 100vw" h="46vh" />
          {videoTestimonials.map(v => <VideoTile key={v.id} id={v.id} image={v.img} title={v.name} cta={v.when} sizes="320px" />)}
        </div>
      </section>
    </>
  );
}
