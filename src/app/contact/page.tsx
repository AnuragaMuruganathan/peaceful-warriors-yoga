import type { Metadata } from 'next';
import Link from 'next/link';
import Img from '@/components/Img';
import Arrow from '@/components/Arrow';
import KineticTitle from '@/components/KineticTitle';
import ContactForm from '@/components/ContactForm';
import CopyEmail from '@/components/CopyEmail';
import { contact, dates } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Contact & Training Dates',
  description: 'Get in touch with The Peaceful Warriors by WhatsApp or email, book a discovery call, and see all upcoming yoga teacher training dates.',
};

export default function Contact() {
  return (
    <>
      <section className="frame frame--hero ct" aria-labelledby="ct-title">
        <div className="ct__info dark pad">
          <KineticTitle as="h1" id="ct-title" className="h1" parts={['Get in ', { mint: 'touch' }]} />
          <p className="lead">Questions? We would love to get to know you and help you choose your yogic path.</p>
          <ul className="ct__rows">
            <li><span className="ct__k">WhatsApp</span><a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="link">Message us <Arrow external /></a></li>
            <li><span className="ct__k">Teacher trainings</span><span className="ct__v"><a href={`mailto:${contact.emailYtt}`}>{contact.emailYtt}</a><CopyEmail email={contact.emailYtt} /></span></li>
            <li><span className="ct__k">Online school</span><span className="ct__v"><a href={`mailto:${contact.emailOnline}`}>{contact.emailOnline}</a><CopyEmail email={contact.emailOnline} /></span></li>
            <li><span className="ct__k">Discovery call</span><a href={contact.discoveryCall} target="_blank" rel="noopener noreferrer" className="link">Book a free call <Arrow external /></a></li>
            <li><span className="ct__k">Follow</span><span className="ct__v ct__social">
              <a href={contact.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
              <a href={contact.youtube} target="_blank" rel="noopener noreferrer">YouTube</a>
              <a href={contact.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
            </span></li>
          </ul>
        </div>
        <div className="ct__form paper pad">
          <h2 className="h2">Send us a <span className="hl">message</span></h2>
          <ContactForm />
        </div>
      </section>

      <section id="dates" className="frame frame--last dt white" aria-labelledby="dt-title">
        <div className="dt__head pad">
          <KineticTitle id="dt-title" className="h2" parts={['Upcoming ', { hl: 'trainings' }]} />
        </div>
        <Link href="/bali-yoga-teacher-training" className="dt__card tile">
          <div className="media shade"><Img slug="bali-hero" alt="" sizes="(min-width: 1024px) 34vw, 100vw" h="66vh" /></div>
          <div className="tile__label"><h3 className="h2">Bali</h3><ul className="date-list">{dates.bali.map(d => <li key={d}>{d}</li>)}</ul><span className="tile__line mint-text">200 hour in-person YTT <Arrow /></span></div>
        </Link>
        <Link href="/portugal-yoga-teacher-training" className="dt__card tile">
          <div className="media shade"><Img slug="portugal-surf" alt="" sizes="(min-width: 1024px) 34vw, 100vw" h="66vh" /></div>
          <div className="tile__label"><h3 className="h2">Portugal</h3><ul className="date-list">{dates.portugal.map(d => <li key={d}>{d}</li>)}</ul><span className="tile__line mint-text">200 hour in-person YTT <Arrow /></span></div>
        </Link>
      </section>
    </>
  );
}
