import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Films · Fer',
  description: 'Short films and team productions.',
};

export default function FilmsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
