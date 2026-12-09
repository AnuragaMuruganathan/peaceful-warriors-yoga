import Link from 'next/link';
import Img from '@/components/Img';
import Arrow from '@/components/Arrow';
import HeroSlides from '@/components/HeroSlides';
import KineticTitle from '@/components/KineticTitle';
import VideoTile from '@/components/VideoTile';
import QuoteSwitcher from '@/components/QuoteSwitcher';
import CloseCta from '@/components/CloseCta';
import Reveal from '@/components/Reveal';
import { contact, programmes, quotes, reasons, teachers, videos, videoTestimonials } from '@/lib/content';

export default function Home() {
  return (
    <>
      {/* Hero: wordmark over crossfading class photos, programme strip at the bottom */}
      <section className="frame frame--hero home-hero dark" aria-labelledby="home-title">
        <HeroSlides slides={[
          { slug: 'home-hero', alt: 'Students meditating in the shala during a yoga teacher training in Bali' },
          { slug: 'portugal-class', alt: 'Outdoor yoga class in the garden of the Portugal venue' },
          { slug: 'mandala', alt: 'Students lying around a flower mandala' },
        ]} />
        <div className="home-hero__body pad">
          <div className="home-hero__copy">
            <KineticTitle as="h1" id="home-title" className="display" parts={['The Peaceful', { br: true }, { mint: 'Warriors' }]} />
            <p className="lead">Become a certified yoga instructor in Bali or Portugal.</p>
            <div className="btns">
              <Link href="/bali-yoga-teacher-training" className="btn btn--mint">Explore the trainings <Arrow /></Link>
              <a href={contact.discoveryCall} className="btn btn--ghost" target="_blank" rel="noopener noreferrer">Book a discovery call</a>
            </div>
          </div>
          <div className="home-hero__video">
            <VideoTile id={videos.experience} image="bali-teaser" title="What to expect" cta="The YTT experience" sizes="320px" />
          </div>
        </div>
        <nav className="strip" aria-label="Trainings">
          {programmes.map(p => (
            <Link key={p.key} href={p.href} className="strip__item">
              <span className="strip__name">{p.title}<Arrow /></span>
              <span className="strip__sub">{p.sub}</span>
              <span className="strip__when">{p.when.join('  /  ')}</span>
            </Link>
          ))}
        </nav>
      </section>

      {/* Programme bento */}
      <section id="trainings" className="frame bento-sec paper" aria-labelledby="tr-title">
        <div className="bento">
          <div className="bento__intro dark pad">
            <KineticTitle id="tr-title" className="h2" parts={['Yoga teacher ', { mint: 'trainings' }]} />
            <p>Yoga Alliance certified 200 hour trainings, in person or hybrid. Hatha and Vinyasa, East meets West.</p>
          </div>
          {programmes.map(p => (
            <Link key={p.key} href={p.href} className={`tile bento__${p.key}`}>
              <div className="media shade"><Img slug={p.image} alt="" sizes="(min-width: 1024px) 40vw, 100vw" h="90vh" /></div>
              <div className="tile__label">
                <h3 className="h2">{p.title}</h3>
                <p className="tile__sub">{p.sub}</p>
                <p className="tile__line">{p.line}</p>
              </div>
            </Link>
          ))}
          <Link href="/contact#dates" className="tile bento__online">
            <img src="/svg/sign-up-ytt-calendar.svg" alt="" className="bento__icon" width={120} height={120} />
            <div className="tile__label tile__label--ink">
              <h3 className="h2">All training dates</h3>
              <p className="tile__line">Bali and Portugal, 2027. Pick your month. <Arrow /></p>
            </div>
          </Link>
        </div>
      </section>

      {/* Why us */}
      <section className="frame why dark" aria-labelledby="why-title">
        <div className="why__text pad">
          <KineticTitle id="why-title" className="h2" parts={['Yoga is for everyone ', { mint: 'and every body' }]} />
          <p className="lead muted">Founded in Bali in 2017 by Maria and Bente. Over 2000 graduates teach all over the world.</p>
          <ul className="why__grid">
            {reasons.map((r, i) => (
              <Reveal as="li" key={r.title} delay={i * 0.05}>
                <span className="icon-chip"><img src={`/svg/${r.icon}.svg`} alt="" width={48} height={48} /></span>
                <span><strong className="h3">{r.title}</strong><span className="why__t">{r.text}</span></span>
              </Reveal>
            ))}
          </ul>
        </div>
        <div className="why__media">
          <div className="media"><Img slug="faqs-hero" alt="Smiling students sitting together on their mats" sizes="(min-width: 1024px) 40vw, 100vw" h="50vh" /></div>
          <VideoTile id={videos.testimonials} image="testimonials-pic" title="Graduates in their own words" sizes="(min-width: 1024px) 40vw, 100vw" h="50vh" />
        </div>
      </section>

      {/* Teachers */}
      <section className="frame team paper" aria-labelledby="team-title">
        <div className="team__text dark pad">
          <KineticTitle id="team-title" className="h2" parts={['Meet the ', { mint: 'warriors' }]} />
          <p className="lead">Practise and study with a passionate team of experienced yogis and experts.</p>
          <img src="/svg/warrior-pose.svg" alt="" className="team__art" width={260} height={200} />
          <Link href="/meet-the-warriors" className="btn btn--mint">Read their stories <Arrow /></Link>
        </div>
        <ul className="team__grid">
          {teachers.map(t => (
            <li key={t.slug}>
              <Link href={`/meet-the-warriors#${t.slug}`} className="portrait">
                <div className="media"><Img slug={t.img} alt={`${t.full}, ${t.role}`} sizes="(min-width: 1024px) 18vw, 50vw" h="34vh" /></div>
                <span className="portrait__name">{t.name}</span>
                <span className="portrait__role">{t.role}</span>
              </Link>
            </li>
          ))}
          <li>
            <Link href="/meet-the-warriors" className="portrait portrait--more">
              <img src="/svg/team-teachers-icon.svg" alt="" width={140} height={100} />
              <span>The whole team <Arrow /></span>
            </Link>
          </li>
        </ul>
      </section>

      {/* Testimonials */}
      <section className="frame words mint" aria-labelledby="words-title">
        <div className="words__media">
          <VideoTile id={videos.graduates2022} image="shala-group" title="Graduates 2022" cta="In-person yoga teacher training" sizes="(min-width: 1024px) 40vw, 100vw" h="90vh" />
        </div>
        <div className="words__text pad">
          <KineticTitle id="words-title" className="h2" parts={['Nice words from ', { hl: 'our graduates' }]} />
          <QuoteSwitcher quotes={quotes} />
          <div className="words__videos">
            {videoTestimonials.map(v => (
              <VideoTile key={v.id} id={v.id} image={v.img} title={v.name} cta={v.when} sizes="240px" />
            ))}
            <Link href="/graduates" className="words__more">Read more testimonials <Arrow /></Link>
          </div>
        </div>
      </section>

      <CloseCta image="group-teachers" imageAlt="A group of newly certified yoga teachers celebrating" />
    </>
  );
}
