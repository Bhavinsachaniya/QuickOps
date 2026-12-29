import { Fragment } from "react";
import Link from "next/link";
import { ButtonLink } from "@/components/atoms/Button";
import { SectionDivider } from "@/components/atoms/SectionDivider";
import { projects } from "@/features/work/data/projects";
import styles from "./WorkSection.module.css";

export function WorkSection() {
  return (
    <section id="work" className={styles.section} aria-labelledby="work-heading">
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 id="work-heading">Digital products built around real business needs.</h2>
          <ButtonLink href="/contact" variant="secondary">
            Get in touch
          </ButtonLink>
        </div>
        <div className={styles.list}>
          {projects.map((project, index) => (
            <Fragment key={project.slug}>
              {index > 0 && <SectionDivider />}
              <article className={styles.card}>
                <div className={styles.content}>
                  <div>
                    <span className={styles.eyebrow}>{project.eyebrow}</span>
                    <h3>
                      <Link href={`/work/${project.slug}`}>{project.title}</Link>
                    </h3>
                    <p>{project.description}</p>
                  </div>
                  <div className={styles.tags}>
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
                <Link
                  href={`/work/${project.slug}`}
                  className={`${styles.media} ${styles[project.tone]}`}
                  aria-label={`View ${project.title} case study`}
                >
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
                </Link>
              </article>
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
