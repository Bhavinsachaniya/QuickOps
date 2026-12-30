import { Fragment } from "react";
import { ButtonLink } from "@/components/atoms/Button";
import { SectionDivider } from "@/components/atoms/SectionDivider";
import { ProjectImage } from "./ProjectImage";
import styles from "./WorkSection.module.css";

const projects = [
  {
    title: "Operations analytics dashboard",
    description: "A conceptual operations workspace featuring monthly performance charts, metric breakdowns and quarterly data tables for team visibility.",
    tags: ["Product design", "Engineering", "Data tables"],
    slug: "operations-dashboard",
    image: "/projects/operations-dashboard.webp",
    imageDescription: "Operations analytics dashboard displayed on a tablet",
    width: 1006,
    height: 660,
    tone: "blue",
  },
  {
    title: "Real estate discovery platform",
    description: "A digital home search experience with saved properties, property details and guided tours across devices.",
    tags: ["Real estate", "Web application"],
    slug: "real-estate-platform",
    image: "/projects/real-estate-platform.webp",
    imageDescription: "Saved homes platform displayed on a laptop",
    width: 1004,
    height: 660,
    tone: "peach",
  },
  {
    title: "Loan management dashboard",
    description: "A financial operations dashboard for tracking customers, applications, reports and loan activity.",
    tags: ["Finance", "Dashboard", "Data visualisation"],
    slug: "loan-management-dashboard",
    image: "/projects/loan-management-dashboard.webp",
    imageDescription: "Loan management dashboard displayed on a desktop monitor",
    width: 1006,
    height: 660,
    tone: "cyan",
  },
  {
    title: "Mortgage financing experience",
    description: "A financing interface that helps customers compare mortgage options and connect with support.",
    tags: ["Fintech", "Product design", "Web application"],
    slug: "mortgage-financing",
    image: "/projects/mortgage-financing.webp",
    imageDescription: "Mortgage financing options displayed on a monitor",
    width: 1004,
    height: 660,
    tone: "lavender",
  },
] as const;

export function WorkSection() {
  return (
    <section id="work" className={styles.section} aria-labelledby="work-heading">
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 id="work-heading">Digital products built around real business needs.</h2>
          <ButtonLink href="#contact" variant="secondary">
            Get in touch
          </ButtonLink>
        </div>
        <div className={styles.list}>
          {projects.map((project, index) => (
            <Fragment key={project.title}>
              {index > 0 && <SectionDivider />}
              <article className={styles.card}>
                <div className={styles.content}>
                  <div>
                    <span className={styles.eyebrow}>Illustrative project concept</span>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                  </div>
                  <div className={styles.tags}>
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
                <div className={`${styles.media} ${styles[project.tone]}`}>
                  <ProjectImage
                    slug={project.slug}
                    fallbackSrc={project.image}
                    alt={project.imageDescription}
                    width={project.width}
                    height={project.height}
                  />
                </div>
              </article>
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
