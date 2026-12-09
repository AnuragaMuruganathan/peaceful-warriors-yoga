import Link from 'next/link';
import Arrow from '@/components/Arrow';

export default function NotFound() {
  return (
    <section className="frame frame--last legal white" aria-labelledby="nf-title">
      <div className="legal__in pad">
        <h1 id="nf-title" className="h1">Page <span className="hl">not found</span></h1>
        <p className="lead">This page has moved or no longer exists.</p>
        <Link href="/" className="btn btn--ink">Back to home <Arrow /></Link>
      </div>
    </section>
  );
}
