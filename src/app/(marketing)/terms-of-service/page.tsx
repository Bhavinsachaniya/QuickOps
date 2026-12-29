import type { Metadata } from "next";
import { SectionDivider } from "@/components/atoms/SectionDivider";
import { PageHero } from "@/features/marketing/components/PageHero";
import { termsOfService } from "@/features/legal/data/legal";
import styles from "@/features/marketing/styles/subpage.module.css";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Review the terms governing use of the QuickOps website and informational materials.",
};

export default function TermsOfServicePage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Terms of service" }]}
        eyebrow={`${termsOfService.eyebrow} · Last updated ${termsOfService.lastUpdated}`}
        title={termsOfService.title}
        description={termsOfService.intro}
      />
      <SectionDivider />

      <section className={styles.section}>
        <div className={styles.container}>
          <article className={styles.prose}>
            {termsOfService.sections.map((section) => (
              <div key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            ))}
          </article>
        </div>
      </section>
      <SectionDivider />
    </>
  );
}
