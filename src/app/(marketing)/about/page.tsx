import type { Metadata } from "next";
import { SectionDivider } from "@/components/atoms/SectionDivider";
import { PageHero } from "@/features/marketing/components/PageHero";
import { ImpactSection } from "@/features/marketing/sections/ImpactSection";
import { AboutSection } from "@/features/marketing/sections/AboutSection";
import { ProcessSection } from "@/features/marketing/sections/ProcessSection";
import { TrustedTeamsSection } from "@/features/marketing/sections/TrustedTeamsSection";
import { companyPrinciples } from "@/features/marketing/data/about";
import styles from "@/features/marketing/styles/subpage.module.css";

export const metadata: Metadata = {
  title: "About QuickOps",
  description:
    "Learn how QuickOps brings product strategy, design, and software engineering together for startups and enterprise teams worldwide.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        eyebrow="About QuickOps"
        title="Technology consulting and digital engineering built on clarity."
        description="QuickOps partners with founders, product leaders, and enterprise teams to turn complex operational goals into fast, dependable digital products."
        primaryCta={{ label: "Start a conversation", href: "/contact" }}
        secondaryCta={{ label: "Join our team", href: "/careers" }}
      />
      <SectionDivider />

      <section className={styles.section} aria-labelledby="principles-heading">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <div>
              <span className={styles.eyebrow}>Our Philosophy</span>
              <h2 id="principles-heading">How we think about building software</h2>
            </div>
          </div>
          <div className={styles.gridThree}>
            {companyPrinciples.map((principle) => (
              <div key={principle.title} className={styles.panel}>
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <SectionDivider />

      <ImpactSection />
      <SectionDivider />
      <AboutSection />
      <SectionDivider />
      <ProcessSection />
      <SectionDivider />
      <TrustedTeamsSection />
      <SectionDivider />
    </>
  );
}
