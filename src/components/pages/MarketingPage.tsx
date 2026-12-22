import { MarketingLayout } from "@/components/templates/MarketingLayout";
import { HeroSection, TrustedTeamsSection } from "@/components/organisms/marketing/MarketingSections";
import { FaqSection } from "@/components/organisms/faq/FaqSection";
import { ServicesSection } from "@/components/organisms/services/ServicesSection";
import { ImpactSection } from "@/components/organisms/impact/ImpactSection";
import { WorkSection } from "@/components/organisms/work/WorkSection";
import { ProcessSection } from "@/components/organisms/process/ProcessSection";
import { TestimonialsSection } from "@/components/organisms/testimonials/TestimonialsSection";
import { AboutSection } from "@/components/organisms/about/AboutSection";
import { EngagementSection } from "@/components/organisms/engagement/EngagementSection";
import { SectionDivider } from "@/components/atoms/SectionDivider";

export function MarketingPage() {
  return <MarketingLayout><HeroSection /><TrustedTeamsSection /><SectionDivider /><ServicesSection /><SectionDivider /><ImpactSection /><SectionDivider /><WorkSection /><SectionDivider /><ProcessSection /><SectionDivider /><TestimonialsSection /><SectionDivider /><AboutSection /><SectionDivider /><EngagementSection /><SectionDivider /><FaqSection /><SectionDivider /></MarketingLayout>;
}
