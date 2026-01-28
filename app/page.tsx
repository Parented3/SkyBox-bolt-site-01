import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import ExperienceSection from '@/components/ExperienceSection';
import PillarsSection from '@/components/PillarsSection';
import CostEffectiveSection from '@/components/CostEffectiveSection';
import MenuShowcase from '@/components/MenuShowcase';
import PartnershipSection from '@/components/PartnershipSection';
import BlogSection from '@/components/BlogSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#121212]">
      <Navigation />
      <HeroSection />
      <ExperienceSection />
      <PillarsSection />
      <MenuShowcase />
      <CostEffectiveSection />
      <PartnershipSection />
      <BlogSection />
      <Footer />
    </main>
  );
}
