// Old single-post URL: shows the latest article. Articles live at /blog/<slug>/.
import type { Metadata } from 'next';
import PostView from '@/components/PostView';
import { POSTS } from '@/lib/posts';

export const metadata: Metadata = { title: `${POSTS[0].title} — Adrix Insights`, description: POSTS[0].excerpt };

export default function PostPage() {
  return <PostView post={POSTS[0]} />;
}
