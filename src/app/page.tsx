import type { Metadata } from 'next';
import Footer from '@/components/Common/Footer/Footer';
import AdvancedFeaturesSection from '@/components/Homepage/AdvancedFeaturesSection/AdvancedFeaturesSection';
import FAQSection from '@/components/Homepage/FAQSection/FAQSection';
import FeaturesOverviewSection from '@/components/Homepage/FeaturesOverviewSection/FeaturesOverviewSection';
import HeroSection from '@/components/Homepage/HeroSection/HeroSection';
import LogoStripSection from '@/components/Homepage/LogoStripSection/LogoStripSection';
import StatsSection from '@/components/Homepage/StatsSection/StatsSection';
import TestimonialSection from '@/components/Homepage/TestimonialSection/TestimonialSection';
import TrialSection from '@/components/Homepage/TrialSection/TrialSection';

export const metadata: Metadata = {
  title: 'Untitled UI — Beautiful analytics to grow smarter',
  description:
    'Powerful, self-serve product and growth analytics to help you convert, engage, and retain more users. Trusted by over 4,000 startups.',
};

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <LogoStripSection />
      <FeaturesOverviewSection />
      <TestimonialSection />
      <AdvancedFeaturesSection />
      <FAQSection />
      <StatsSection />
      <TrialSection />
      <Footer />
    </main>
  );
}
