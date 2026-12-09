import manifest from '@/lib/images.json';

type Entry = { w: number[]; ratio: number };
const M = manifest as Record<string, Entry>;

type Props = {
  slug: string;
  alt: string;
  sizes?: string;
  /** Height of the box the photo covers (e.g. '90vh'). Raises `sizes` so tall crops stay sharp. */
  h?: string;
  priority?: boolean;
  className?: string;
  style?: React.CSSProperties;
};

/** Pre-sized WebP from public/img with a srcset; lazy below the fold. */
export default function Img({ slug, alt, sizes = '100vw', h, priority = false, className, style }: Props) {
  const e = M[slug];
  if (!e) throw new Error(`Unknown image: ${slug}`);
  const largest = e.w[e.w.length - 1];
  const src = `/img/${slug}-${e.w[0]}.webp`;
  const sz = h
    ? sizes.split(',').map(p => { const m = p.trim().match(/^(\(.*\)\s+)?(.+)$/)!; return `${m[1] ?? ''}max(${m[2]}, calc(${h} * ${e.ratio}))`; }).join(', ')
    : sizes;
  const srcSet = e.w.map(w => `/img/${slug}-${w}.webp ${w}w`).join(', ');
  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={sz}
      alt={alt}
      width={largest}
      height={Math.round(largest / e.ratio)}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      className={className}
      style={style}
    />
  );
}
