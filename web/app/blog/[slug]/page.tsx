import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PostView from '@/components/PostView';
import { POSTS, getPost } from '@/lib/posts';

export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = getPost((await params).slug);
  return post ? { title: `${post.title} — Adrix Insights`, description: post.excerpt } : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  return <PostView post={post} />;
}
