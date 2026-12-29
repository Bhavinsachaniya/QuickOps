"use client";

import { Fragment, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react";
import { ButtonLink } from "@/components/atoms/Button";
import { SectionDivider } from "@/components/atoms/SectionDivider";
import { CaseStudyCard } from "@/features/marketing/components/CaseStudyCard";
import {
  CASE_STUDIES,
  CASE_STUDY_FILTERS,
  type CaseStudyFilter,
} from "@/features/marketing/data/case-studies";
import styles from "./WorkCatalogSection.module.css";

export function WorkCatalogSection() {
  const [activeFilter, setActiveFilter] = useState<CaseStudyFilter>("All");

  const filteredProjects =
    activeFilter === "All"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((project) => project.category === activeFilter);

  return (
    <section className={styles.section} aria-labelledby="work-catalog-heading">
      <div className={styles.container}>
        <div className={styles.topBar}>
          <Link href="/" className={styles.backLink}>
            <ArrowLeft size={14} weight="bold" aria-hidden="true" />
            <span>Back to home</span>
          </Link>
        </div>

        <div className={styles.header}>
          <div>
            <p className={styles.eyebrow}>Verified delivery portfolio</p>
            <h1 id="work-catalog-heading">
              Outcome-backed digital products built for real teams.
            </h1>
            <p className={styles.subtitle}>
              Filter engagements by domain and expand any project brief to inspect the
              delivery challenge, technical architecture stack, and measured outcomes.
            </p>
          </div>
          <ButtonLink href="#contact" variant="secondary">
            Discuss a project
          </ButtonLink>
        </div>

        <div className={styles.filterBar}>
          <div
            role="tablist"
            aria-label="Filter case studies by category"
            className={styles.tabList}
          >
            {CASE_STUDY_FILTERS.map((category) => {
              const isSelected = activeFilter === category;
              const count =
                category === "All"
                  ? CASE_STUDIES.length
                  : CASE_STUDIES.filter((item) => item.category === category).length;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="work-catalog-panel"
                  className={`${styles.tab} ${isSelected ? styles.tabActive : ""}`}
                  onClick={() => setActiveFilter(category)}
                >
                  <span>{category}</span>
                  <span className={styles.tabCount}>{count}</span>
                </button>
              );
            })}
          </div>
          <p className={styles.resultCount} aria-live="polite">
            Showing {filteredProjects.length}{" "}
            {filteredProjects.length === 1 ? "case study" : "case studies"}
          </p>
        </div>

        <div
          id="work-catalog-panel"
          role="tabpanel"
          aria-label={`${activeFilter} case studies`}
          className={styles.list}
        >
          {filteredProjects.map((project, index) => (
            <Fragment key={project.id}>
              {index > 0 && <SectionDivider />}
              <CaseStudyCard
                project={project}
                reversed={index % 2 === 1}
                showInquiryLink
              />
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
