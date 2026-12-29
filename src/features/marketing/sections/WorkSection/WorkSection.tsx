"use client";

import { Fragment, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "@phosphor-icons/react";
import { ButtonLink } from "@/components/atoms/Button";
import { SectionDivider } from "@/components/atoms/SectionDivider";
import {
  caseStudies,
  caseStudyCategories,
  type CaseStudyCategory,
} from "@/features/marketing/data/caseStudies";
import styles from "./WorkSection.module.css";

type FilterValue = "All" | CaseStudyCategory;

export function WorkSection() {
  const [activeCategory, setActiveCategory] = useState<FilterValue>("All");

  const visibleProjects =
    activeCategory === "All"
      ? caseStudies
      : caseStudies.filter((project) => project.category === activeCategory);

  return (
    <section id="work" className={styles.section} aria-labelledby="work-heading">
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 id="work-heading">Digital products built around real business needs.</h2>
          <ButtonLink href="#contact" variant="secondary">
            Get in touch
          </ButtonLink>
        </div>

        <div className={styles.toolbar}>
          <div
            className={styles.filterBar}
            role="group"
            aria-label="Filter case studies by category"
          >
            {caseStudyCategories.map((category) => {
              const isActive = activeCategory === category;
              const count =
                category === "All"
                  ? caseStudies.length
                  : caseStudies.filter((project) => project.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  className={`${styles.filterButton} ${isActive ? styles.filterButtonActive : ""}`.trim()}
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                >
                  <span>{category}</span>
                  <span className={styles.filterCount}>{count}</span>
                </button>
              );
            })}
          </div>
          <p className={styles.resultStatus} aria-live="polite">
            Showing {visibleProjects.length} of {caseStudies.length} case{" "}
            {visibleProjects.length === 1 ? "study" : "studies"}
          </p>
        </div>

        <div className={styles.list}>
          {visibleProjects.map((project, index) => {
            const headlineKpi = project.kpis[0];
            const href = `/work/${project.slug}`;

            return (
              <Fragment key={project.slug}>
                {index > 0 && <SectionDivider />}
                <article className={styles.card}>
                  <div className={styles.content}>
                    <div className={styles.body}>
                      <div className={styles.metaRow}>
                        <span className={styles.eyebrow}>{project.clientOrDomain}</span>
                        <span className={styles.categoryBadge}>{project.category}</span>
                      </div>
                      <h3>
                        <Link href={href} className={styles.titleLink}>
                          {project.title}
                        </Link>
                      </h3>
                      <p>{project.summary}</p>
                      {headlineKpi && (
                        <div className={styles.metricHighlight}>
                          <strong className={styles.metricValue}>{headlineKpi.value}</strong>
                          <span className={styles.metricLabel}>{headlineKpi.label}</span>
                        </div>
                      )}
                    </div>

                    <div className={styles.footer}>
                      <div className={styles.tags}>
                        {project.tags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                      <Link
                        href={href}
                        className={styles.readLink}
                        aria-label={`Read case study: ${project.title}`}
                      >
                        <span>Read case study</span>
                        <ArrowRight size={16} weight="bold" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  <Link
                    href={href}
                    className={`${styles.media} ${styles[project.tone]}`}
                    aria-label={`View ${project.title} case study`}
                  >
                    <div className={styles.frame}>
                      <Image
                        className={styles.picture}
                        src={project.heroImage}
                        alt={project.imageAlt}
                        width={project.imageWidth}
                        height={project.imageHeight}
                      />
                    </div>
                  </Link>
                </article>
              </Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
}
