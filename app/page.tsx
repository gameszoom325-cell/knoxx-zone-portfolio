import { Header } from '@/components/Header';
import { IntroOverlay } from '@/sections/IntroOverlay';
import { HeroSection } from '@/sections/HeroSection';
import { FeaturedProjectsSection } from '@/sections/FeaturedProjectsSection';
import { AllProjectsSection } from '@/sections/AllProjectsSection';
import { ExperimentsSection } from '@/sections/ExperimentsSection';
import { AboutSection } from '@/sections/AboutSection';
import { ContactSection } from '@/sections/ContactSection';
import { FooterSection } from '@/sections/FooterSection';

export default function HomePage() {
  return (
    <div id="top" className="min-h-screen flex flex-col">
      <IntroOverlay />
      <Header rightLabel="ARCHIVE — 10" />
      <main className="flex-1">
        <HeroSection />
        <FeaturedProjectsSection />
        <AllProjectsSection />
        <ExperimentsSection />
        <AboutSection />
        <ContactSection />
      </main>
      <FooterSection />
    </div>
  );
}
