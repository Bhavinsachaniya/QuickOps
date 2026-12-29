import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { SectionDivider } from "@/components/atoms/SectionDivider";
import { PageHero } from "@/features/marketing/components/PageHero";
import { EngagementSection } from "@/features/marketing/sections/EngagementSection";
import { serviceGroups } from "@/features/services/data/services";
import styles from "@/features/marketing/styles/subpage.module.css";

export const metadata: Metadata = {
  title: "Services & Industry Solutions",
  description:
    "Explore QuickOps software engineering, AI and automation, cloud infrastructure, strategy, and industry-tailored digital solutions.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        eyebrow="Services & Industries"
        title="Full-lifecycle engineering for ambitious digital products."
        description="From software engineering and AI automation to cloud infrastructure and sector-specific commerce platforms, every offering is structured for dependable delivery."
        primaryCta={{ label: "Start a project", href: "/contact" }}
        secondaryCta={{ label: "Explore capabilities", href: "/capabilities" }}
      />
      <SectionDivider />

      {serviceGroups.map((group) => (
        <div key={group.key}>
          <section id={group.key} className={styles.section} aria-labelledby={`heading-${group.key}`}>
            <div className={styles.container}>
              <div className={styles.sectionHeader}>
                <div>
                  <span className={styles.eyebrow}>{group.title}</span>
                  <h2 id={`heading-${group.key}`}>{group.title}</h2>
                  <p>{group.description}</p>
                </div>
              </div>

              <div className={group.items.length >= 3 ? styles.gridThree : styles.gridTwo}>
                {group.items.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className={`${styles.card} ${styles.cardInteractive}`}
                  >
                    <div>
                      <h3>{service.title}</h3>
                      <p>{service.summary}</p>
                    </div>
                    <div className={styles.cardFooter}>
                      <span>Explore offering</span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
          <SectionDivider />
        </div>
      ))}

      <EngagementSection />
      <SectionDivider />
    </>
  );
}
