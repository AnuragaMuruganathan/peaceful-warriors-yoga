import Link from 'next/link';
import Img from './Img';
import type { Post } from '@/lib/blog';

export default function PostCard({ post, sizes = '(min-width: 1024px) 25vw, 100vw', excerpt = false, h = '40vh' }: { post: Post; sizes?: string; excerpt?: boolean; h?: string }) {
  return (
    <Link href={`/blog/${post.slug}`} className="pc">
      <span className="media pc__img"><Img slug={post.image} alt="" sizes={sizes} h={h} /></span>
      <span className="pc__body">
        <span className="pc__title">{post.title}</span>
        {excerpt && <span className="pc__ex">{post.excerpt}</span>}
      </span>
    </Link>
  );
}
