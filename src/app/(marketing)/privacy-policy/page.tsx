import type { Metadata } from "next";
import { SectionDivider } from "@/components/atoms/SectionDivider";
import { PageHero } from "@/features/marketing/components/PageHero";
import { privacyPolicy } from "@/features/legal/data/legal";
import styles from "@/features/marketing/styles/subpage.module.css";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Read how QuickOps collects, uses, and protects personal contact information.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy policy" }]}
        eyebrow={`${privacyPolicy.eyebrow} · Last updated ${privacyPolicy.lastUpdated}`}
        title={privacyPolicy.title}
        description={privacyPolicy.intro}
      />
      <SectionDivider />

      <section className={styles.section}>
        <div className={styles.container}>
          <article className={styles.prose}>
            {privacyPolicy.sections.map((section) => (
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
