import type { Metadata } from 'next';
import HeroSection from '@/components/AboutUs/HeroSection/HeroSection';
import MetricsSection from '@/components/AboutUs/MetricsSection/MetricsSection';
import PricingSection from '@/components/AboutUs/PricingSection/PricingSection';
import TeamSection from '@/components/AboutUs/TeamSection/TeamSection';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn more about the company and the team behind it.',
};

export default function AboutUsPage() {
  return (
    <main>
      <HeroSection />
      <MetricsSection />
      <PricingSection />
      <TeamSection />
    </main>
  );
}
