import { Fragment } from "react";
import { Badge } from "@/components/atoms/Badge";
import { ButtonLink } from "@/components/atoms/Button";
import { SectionDivider } from "@/components/atoms/SectionDivider";
import { Typography } from "@/components/atoms/Typography";
import { Container } from "@/components/layout/Container";
import styles from "./WorkSection.module.css";

const projects = [
  {
    title: "Operations analytics dashboard",
    description: "A conceptual operations workspace featuring monthly performance charts, metric breakdowns and quarterly data tables for team visibility.",
    tags: ["Product design", "Engineering", "Data tables"],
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
      <Container fullBleedChildren className={styles.inner}>
        <div className={styles.header}>
          <Typography as="h2" id="work-heading" variant="sectionLg" className={styles.heading}>
            Digital products built around real business needs.
          </Typography>
          <ButtonLink href="#contact" variant="secondary">
            Get in touch
          </ButtonLink>
        </div>
        <div className={styles.list} data-full-bleed="true">
          {projects.map((project, index) => (
            <Fragment key={project.title}>
              {index > 0 && <SectionDivider />}
              <article className={styles.card}>
                <div className={styles.content}>
                  <div>
                    <Typography as="span" tone="muted" className={styles.eyebrow}>
                      Illustrative project concept
                    </Typography>
                    <Typography as="h3" variant="cardLg" className={styles.cardTitle}>
                      {project.title}
                    </Typography>
                    <Typography as="p" variant="body" tone="secondary">
                      {project.description}
                    </Typography>
                  </div>
                  <div className={styles.tags}>
                    {project.tags.map((tag) => (
                      <Badge key={tag} tone="neutral" variant="tag">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className={`${styles.media} ${styles[project.tone]}`}>
                  <div className={styles.frame}>
                    <img
                      className={styles.picture}
                      src={project.image}
                      alt={project.imageDescription}
                      width={project.width}
                      height={project.height}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>
              </article>
            </Fragment>
          ))}
        </div>
      </Container>
    </section>
  );
}
