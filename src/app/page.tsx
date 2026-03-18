import type { Metadata } from 'next';
import Hero from '@/components/Homepage/Hero/Hero';

export const metadata: Metadata = {
  title: 'Home',
  description: 'Welcome to My App.',
};

export default function HomePage() {
  return (
    <>
      <Hero />
    </>
  );
}
