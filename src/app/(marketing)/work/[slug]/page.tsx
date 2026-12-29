import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "@phosphor-icons/react/dist/ssr";
import { ButtonLink } from "@/components/atoms/Button";
import { SectionDivider } from "@/components/atoms/SectionDivider";
import { PageHero } from "@/features/marketing/components/PageHero";
import { getProjectBySlug, projects } from "@/features/work/data/projects";
import styles from "@/features/marketing/styles/subpage.module.css";

interface WorkDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: WorkDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: project.title,
    description: project.description,
  };
}

export default async function WorkDetailPage({ params }: WorkDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Work", href: "/work" },
          { label: project.title },
        ]}
        eyebrow={project.eyebrow}
        title={project.title}
        description={project.description}
        primaryCta={{ label: "Build something similar", href: "/contact" }}
        secondaryCta={{ label: "All case studies", href: "/work" }}
      />
      <SectionDivider />

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.mediaFrame}>
            <Image
              src={project.image}
              alt={project.imageDescription}
              width={project.width}
              height={project.height}
            />
          </div>

          <div className={styles.metaRow}>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Sector</span>
              <span className={styles.metaValue}>{project.clientSector}</span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Typical Timeline</span>
              <span className={styles.metaValue}>{project.timeline}</span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Focus Areas</span>
              <span className={styles.metaValue}>{project.tags.join(" · ")}</span>
            </div>
          </div>

          <div className={styles.detailLayout}>
            <div className={styles.prose}>
              <div>
                <h2>The challenge</h2>
                <p>{project.challenge}</p>
              </div>
              <div>
                <h2>Our approach &amp; solution</h2>
                <p>{project.solution}</p>
              </div>
              <div>
                <h2>Key outcomes</h2>
                <ul className={styles.checkList}>
                  {project.outcomes.map((outcome) => (
                    <li key={outcome}>
                      <Check size={16} className={styles.checkIcon} aria-hidden="true" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <Link href="/work" className={styles.backLink}>
                  <ArrowLeft size={16} aria-hidden="true" />
                  <span>Back to all work</span>
                </Link>
              </div>
            </div>

            <aside style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <div className={styles.panel}>
                <h3>Deliverables</h3>
                <ul className={styles.checkList}>
                  {project.deliverables.map((item) => (
                    <li key={item}>
                      <Check size={16} className={styles.checkIcon} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.panel}>
                <h3>Technology stack</h3>
                <div className={styles.tagList}>
                  {project.techStack.map((tech) => (
                    <span key={tech} className={styles.tag}>
                      {tech}
                    </span>
                  ))}
                </div>
                <div style={{ marginTop: "22px" }}>
                  <ButtonLink href="/contact" size="xl">
                    Discuss your project
                  </ButtonLink>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
      <SectionDivider />
    </>
  );
}
