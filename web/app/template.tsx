import type { ReactNode } from 'react';
import PageFrame from '@/components/PageFrame';

// A template (unlike a layout) remounts on every navigation, so each route gets fresh motion.
export default function Template({ children }: { children: ReactNode }) {
  return <PageFrame>{children}</PageFrame>;
}
