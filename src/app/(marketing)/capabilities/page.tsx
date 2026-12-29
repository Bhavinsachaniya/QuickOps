import type { Metadata } from "next";
import { Check } from "@phosphor-icons/react/dist/ssr";
import { SectionDivider } from "@/components/atoms/SectionDivider";
import { PageHero } from "@/features/marketing/components/PageHero";
import { ProcessSection } from "@/features/marketing/sections/ProcessSection";
import { EngagementSection } from "@/features/marketing/sections/EngagementSection";
import { capabilityPillars, techStackGroups } from "@/features/capabilities/data/capabilities";
import styles from "@/features/marketing/styles/subpage.module.css";

export const metadata: Metadata = {
  title: "Technical Capabilities",
  description:
    "Inspect QuickOps engineering practices, tokenised design systems, cloud DevOps automation, AI integrations, and delivery methodology.",
};

export default function CapabilitiesPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Capabilities" }]}
        eyebrow="Technical Capabilities"
        title="Engineering discipline built for long-term product velocity."
        description="We combine clean architecture, tokenised UI systems, cloud automation, and practical AI engineering so your platforms stay fast, accessible, and maintainable."
        primaryCta={{ label: "Discuss your architecture", href: "/contact" }}
        secondaryCta={{ label: "Explore our work", href: "/work" }}
      />
      <SectionDivider />

      <section className={styles.section} aria-labelledby="pillars-heading">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <div>
              <span className={styles.eyebrow}>Core Practices</span>
              <h2 id="pillars-heading">Four technical pillars behind every engagement.</h2>
              <p>
                Every project is backed by repeatable engineering standards, strict type contracts,
                and transparent milestone reviews.
              </p>
            </div>
          </div>

          <div className={styles.gridTwo}>
            {capabilityPillars.map((pillar) => (
              <article key={pillar.id} className={styles.card}>
                <div>
                  <h3>{pillar.title}</h3>
                  <p style={{ marginBottom: "18px" }}>{pillar.summary}</p>
                  <ul className={styles.checkList}>
                    {pillar.practices.map((practice) => (
                      <li key={practice}>
                        <Check size={16} className={styles.checkIcon} aria-hidden="true" />
                        <span>{practice}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={styles.tagList}>
                  {pillar.deliverables.map((item) => (
                    <span key={item} className={styles.tag}>
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <SectionDivider />

      <section className={styles.section} aria-labelledby="stack-heading">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <div>
              <span className={styles.eyebrow}>Technology Stack</span>
              <h2 id="stack-heading">Proven tools selected for reliability.</h2>
            </div>
          </div>

          <div className={styles.gridFour}>
            {techStackGroups.map((group) => (
              <div key={group.category} className={styles.panel}>
                <h3>{group.category}</h3>
                <div className={styles.tagList}>
                  {group.technologies.map((tech) => (
                    <span key={tech} className={styles.tag}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <SectionDivider />

      <ProcessSection />
      <SectionDivider />
      <EngagementSection />
      <SectionDivider />
    </>
  );
}
