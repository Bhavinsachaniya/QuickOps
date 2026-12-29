import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { SectionDivider } from "@/components/atoms/SectionDivider";
import { PageHero } from "@/features/marketing/components/PageHero";
import { TestimonialsSection } from "@/features/marketing/sections/TestimonialsSection";
import { projects } from "@/features/work/data/projects";
import styles from "@/features/marketing/styles/subpage.module.css";

export const metadata: Metadata = {
  title: "Our Work & Case Studies",
  description:
    "Explore QuickOps digital product concepts and case studies across analytics dashboards, real estate platforms, and financial services.",
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Work" }]}
        eyebrow="Selected Work"
        title="Digital products engineered around measurable business needs."
        description="Explore illustrative product concepts and delivery engagements spanning operations analytics, proptech discovery, lending workspaces, and fintech UX."
        primaryCta={{ label: "Start a project", href: "/contact" }}
        secondaryCta={{ label: "Explore services", href: "/services" }}
      />
      <SectionDivider />

      <section className={styles.section} aria-labelledby="work-list-heading">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <div>
              <span className={styles.eyebrow}>Case Studies</span>
              <h2 id="work-list-heading">Recent product concepts &amp; engagements</h2>
            </div>
          </div>

          <div className={styles.gridTwo}>
            {projects.map((project) => (
              <Link
                key={project.slug}
                href={`/work/${project.slug}`}
                className={`${styles.card} ${styles.cardInteractive}`}
              >
                <div>
                  <div className={styles.mediaFrame} style={{ marginBottom: "20px", padding: "12px" }}>
                    <Image
                      src={project.image}
                      alt={project.imageDescription}
                      width={project.width}
                      height={project.height}
                    />
                  </div>
                  <span className={styles.eyebrow}>{project.clientSector}</span>
                  <h3>{project.title}</h3>
                  <p style={{ marginBottom: "16px" }}>{project.description}</p>
                  <div className={styles.tagList}>
                    {project.tags.map((tag) => (
                      <span key={tag} className={styles.tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className={styles.cardFooter}>
                  <span>Read case study</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <SectionDivider />

      <TestimonialsSection />
      <SectionDivider />
    </>
  );
}
