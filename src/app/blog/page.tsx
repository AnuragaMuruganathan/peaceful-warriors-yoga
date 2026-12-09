import type { Metadata } from 'next';
import Link from 'next/link';
import Img from '@/components/Img';
import Arrow from '@/components/Arrow';
import KineticTitle from '@/components/KineticTitle';
import PostCard from '@/components/PostCard';
import { posts } from '@/lib/blog';
import { contact } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Insights and tools for aspiring yoga teachers, tips for your visit to Bali and stories from The Peaceful Warriors.',
};

export default function Blog() {
  const [lead, ...rest] = posts;
  const second = rest.slice(0, 2), grid = rest.slice(2, 10), last = rest.slice(10);
  return (
    <>
      <section className="frame frame--hero bl-hero paper" aria-labelledby="bl-title">
        <div className="bl-hero__intro dark pad">
          <KineticTitle as="h1" id="bl-title" className="display" parts={['The ', { mint: 'blog' }]} />
          <p className="lead">Yoga, travel and Bali. Insights and tools for aspiring yoga teachers.</p>
        </div>
        <Link href={`/blog/${lead.slug}`} className="bl-hero__lead tile">
          <div className="media shade"><Img slug={lead.image} alt="" priority sizes="(min-width: 1024px) 45vw, 100vw" h="95vh" /></div>
          <div className="tile__label"><h2 className="h2">{lead.title}</h2><p className="tile__line">{lead.excerpt}</p></div>
        </Link>
        <div className="bl-hero__side">
          {second.map(p => <PostCard key={p.slug} post={p} sizes="(min-width: 1024px) 30vw, 100vw" />)}
        </div>
      </section>
      <section className="frame bl-grid white" aria-label="More articles">
        {grid.map(p => <PostCard key={p.slug} post={p} />)}
      </section>
      <section className="frame frame--last bl-last paper" aria-label="Latest articles and community">
        {last.map(p => <PostCard key={p.slug} post={p} excerpt />)}
        <a className="bl-follow dark" href={contact.instagram} target="_blank" rel="noopener noreferrer">
          <img src="/svg/warrior-pose.svg" alt="" width={200} height={150} />
          <span className="h3">Follow @thepeacefulwarriorsyoga</span>
          <span className="link mint-text">Instagram <Arrow external /></span>
        </a>
      </section>
    </>
  );
}
