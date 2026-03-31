import type { Metadata } from 'next';
import Footer from '@/components/Common/Footer/Footer';
import AllPostsSection from '@/components/Blog/AllPostsSection/AllPostsSection';
import BlogCTASection from '@/components/Blog/BlogCTASection/BlogCTASection';
import BlogHeroSection from '@/components/Blog/BlogHeroSection/BlogHeroSection';
import RecentPostsSection from '@/components/Blog/RecentPostsSection/RecentPostsSection';

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Stories and interviews about product features, technology, design, and growth from the Untitled UI team.',
};

export default function BlogPage() {
  return (
    <main>
      <BlogHeroSection />
      <RecentPostsSection />
      <AllPostsSection />
      <BlogCTASection />
      <Footer />
    </main>
  );
}
