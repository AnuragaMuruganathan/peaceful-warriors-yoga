import data from './blog.json';

export type Block = { t: 'h2' | 'h3' | 'p' | 'li'; v: string };
export type Post = { slug: string; title: string; image: string; excerpt: string; blocks: Block[] };
export const posts = data as Post[];
export const getPost = (slug: string) => posts.find(p => p.slug === slug);
