import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { SectionDivider } from "@/components/atoms/SectionDivider";
import { PageHero } from "@/features/marketing/components/PageHero";
import { resources } from "@/features/resources/data/resources";
import styles from "@/features/marketing/styles/subpage.module.css";

export const metadata: Metadata = {
  title: "Resources & Engineering Guides",
  description:
    "Read QuickOps architecture playbooks, design system guides, and production AI checklists written for technical leaders.",
};

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Resources" }]}
        eyebrow="Resources & Guides"
        title="Practical engineering playbooks from our delivery teams."
        description="Deep-dive guides on legacy modernisation, tokenised design systems, enterprise AI workflows, and high-performance web architecture."
        primaryCta={{ label: "Talk to our engineers", href: "/contact" }}
        secondaryCta={{ label: "Explore capabilities", href: "/capabilities" }}
      />
      <SectionDivider />

      <section className={styles.section} aria-labelledby="resources-list-heading">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <div>
              <span className={styles.eyebrow}>Library</span>
              <h2 id="resources-list-heading">Featured guides &amp; checklists</h2>
            </div>
          </div>

          <div className={styles.gridTwo}>
            {resources.map((article) => (
              <Link
                key={article.slug}
                href={`/resources/${article.slug}`}
                className={`${styles.card} ${styles.cardInteractive}`}
              >
                <div>
                  <span className={styles.eyebrow}>
                    {article.category} · {article.readTime}
                  </span>
                  <h3>{article.title}</h3>
                  <p>{article.summary}</p>
                </div>
                <div className={styles.cardFooter}>
                  <span>Read guide ({article.publishedAt})</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <SectionDivider />
    </>
  );
}
