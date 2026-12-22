import { SectionDivider } from "@/components/atoms/SectionDivider";
import { AboutSection } from "@/features/marketing/sections/AboutSection";
import { EngagementSection } from "@/features/marketing/sections/EngagementSection";
import { FaqSection } from "@/features/marketing/sections/FaqSection";
import { HeroSection } from "@/features/marketing/sections/HeroSection";
import { ImpactSection } from "@/features/marketing/sections/ImpactSection";
import { ProcessSection } from "@/features/marketing/sections/ProcessSection";
import { ServicesSection } from "@/features/marketing/sections/ServicesSection";
import { TestimonialsSection } from "@/features/marketing/sections/TestimonialsSection";
import { TrustedTeamsSection } from "@/features/marketing/sections/TrustedTeamsSection";
import { WorkSection } from "@/features/marketing/sections/WorkSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustedTeamsSection />
      <SectionDivider />
      <ServicesSection />
      <SectionDivider />
      <ImpactSection />
      <SectionDivider />
      <WorkSection />
      <SectionDivider />
      <ProcessSection />
      <SectionDivider />
      <TestimonialsSection />
      <SectionDivider />
      <AboutSection />
      <SectionDivider />
      <EngagementSection />
      <SectionDivider />
      <FaqSection />
      <SectionDivider />
    </>
  );
}

