import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About · Fer',
  description: 'Diseñadora 3D especializada en personajes, ambientes y props.',
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
