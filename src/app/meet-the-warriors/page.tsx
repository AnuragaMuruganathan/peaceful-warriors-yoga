import type { Metadata } from 'next';
import Img from '@/components/Img';
import KineticTitle from '@/components/KineticTitle';
import TeacherExplorer from '@/components/TeacherExplorer';
import CloseCta from '@/components/CloseCta';
import { teachers } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Meet the Warriors',
  description: 'Meet the passionate team of experienced yogis and experts who teach The Peaceful Warriors yoga teacher trainings in Bali and Portugal.',
};

export default function Warriors() {
  return (
    <>
      <section className="frame frame--hero mw-hero dark" aria-labelledby="mw-title">
        <Img slug="warriors-hero" alt="Balinese dancers performing in a temple courtyard" priority sizes="100vw" h="100vh" className="cover" />
        <div className="mw-hero__body pad">
          <KineticTitle as="h1" id="mw-title" className="display" parts={['Meet the ', { mint: 'warriors' }]} />
          <p className="lead">A dedicated team of experienced yogis and experts.</p>
          <p className="muted">The team may vary slightly from training to training. Ask us who will teach on your dates.</p>
        </div>
      </section>
      <section className="frame tx paper" aria-label="The teachers">
        <TeacherExplorer teachers={teachers} />
      </section>
      <CloseCta image="group-teachers" imageAlt="A group of newly certified yoga teachers" variant="left" tone="mint" />
    </>
  );
}
