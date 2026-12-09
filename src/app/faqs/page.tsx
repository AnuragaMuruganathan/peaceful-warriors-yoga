import type { Metadata } from 'next';
import Img from '@/components/Img';
import Arrow from '@/components/Arrow';
import KineticTitle from '@/components/KineticTitle';
import FaqExplorer from '@/components/FaqExplorer';
import CloseCta from '@/components/CloseCta';
import { contact, faqGroups } from '@/lib/content';

export const metadata: Metadata = {
  title: 'FAQs',
  description: 'Answers about the program, daily life during the training, travel to Bali and Portugal, flexibility and the hybrid training.',
};

export default function Faqs() {
  return (
    <>
      <section className="frame frame--hero fq white" aria-labelledby="fq-title">
        <div className="fq__side dark">
          <div className="fq__img media"><Img slug="journey" alt="A student stretching against a red wall" priority sizes="(min-width: 1024px) 32vw, 100vw" h="62vh" /></div>
          <div className="fq__intro pad">
            <KineticTitle as="h1" id="fq-title" className="h1" parts={['How can we ', { mint: 'help you?' }]} />
            <p>Can’t find your answer? We are always happy to help.</p>
            <div className="btns">
              <a className="btn btn--mint" href={contact.whatsapp} target="_blank" rel="noopener noreferrer">Message us <Arrow /></a>
              <a className="btn btn--ghost" href={`mailto:${contact.emailYtt}`}>Email us</a>
            </div>
          </div>
        </div>
        <div className="fq__main pad">
          <FaqExplorer groups={faqGroups} />
        </div>
      </section>
      <CloseCta image="testimonials-pic" imageAlt="Graduates arm in arm on the beach" variant="right" tone="mint" />
    </>
  );
}
