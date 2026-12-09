import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Img from '@/components/Img';
import Arrow from '@/components/Arrow';
import PostCard from '@/components/PostCard';
import { getPost, posts, type Block } from '@/lib/blog';
import manifest from '@/lib/images.json';

export function generateStaticParams() {
  return posts.map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getPost((await params).slug);
  return p ? { title: p.title, description: p.excerpt } : {};
}

function Body({ blocks }: { blocks: Block[] }) {
  const out: React.ReactNode[] = [];
  let list: string[] = [];
  const flush = (k: number) => { if (list.length) { out.push(<ul key={`l${k}`} className="ticks">{list.map(v => <li key={v}>{v}</li>)}</ul>); list = []; } };
  blocks.forEach((b, i) => {
    if (b.t === 'li') { list.push(b.v); return; }
    flush(i);
    if (b.t === 'h2') out.push(<h2 key={i} className="h3">{b.v}</h2>);
    else if (b.t === 'h3') out.push(<h3 key={i} className="art__h3">{b.v}</h3>);
    else out.push(<p key={i}>{b.v}</p>);
  });
  flush(blocks.length);
  return <>{out}</>;
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const i = posts.indexOf(post);
  const more = [1, 2, 3].map(n => posts[(i + n) % posts.length]);
  const m = (manifest as Record<string, { w: number[]; ratio: number }>)[post.image];
  const heroStyle = { '--w': `${Math.round(m.w[m.w.length - 1] * 1.2)}px`, '--r': String(m.ratio) } as React.CSSProperties;
  return (
    <>
      <section className="art-hero dark" style={heroStyle} aria-labelledby="art-title">
        <div className="art-hero__text pad">
          <h1 id="art-title" className="h1">{post.title}</h1>
          <p className="lead">{post.excerpt}</p>
          <Link href="/blog" className="link mint-text">Back to all articles <Arrow /></Link>
        </div>
        <div className="art-hero__media media"><Img slug={post.image} alt="" priority sizes="(min-width: 1024px) 50vw, 100vw" h="42vh" /></div>
      </section>
      <section className="article-body white">
        <div className="art pad"><Body blocks={post.blocks[0]?.v === post.excerpt ? post.blocks.slice(1) : post.blocks} /></div>
      </section>
      <section className="frame frame--last art-more paper" aria-labelledby="more-title">
        <div className="art-more__head pad">
          <h2 id="more-title" className="h2">Read <span className="hl">also</span></h2>
          <Link href="/blog" className="link">All articles <Arrow /></Link>
        </div>
        {more.map(p => <PostCard key={p.slug} post={p} sizes="(min-width: 1024px) 26vw, 100vw" h="56vh" />)}
      </section>
    </>
  );
}
