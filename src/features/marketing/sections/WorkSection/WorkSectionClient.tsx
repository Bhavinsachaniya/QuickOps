"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";
import {
  CASE_STUDY_INDUSTRIES,
  type CaseStudy,
  type CaseStudyIndustry,
} from "@/features/marketing/data/case-studies";
import styles from "./WorkSection.module.css";

type FilterValue = "all" | CaseStudyIndustry;

const FILTER_OPTIONS: readonly { value: FilterValue; label: string }[] = [
  { value: "all", label: "All work" },
  ...CASE_STUDY_INDUSTRIES.map((industry) => ({
    value: industry,
    label: industry,
  })),
];

export function WorkSectionClient({
  studies,
}: {
  studies: readonly CaseStudy[];
}) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const filteredStudies =
    activeFilter === "all"
      ? studies
      : studies.filter((study) => study.categories.includes(activeFilter));

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex = index;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % FILTER_OPTIONS.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + FILTER_OPTIONS.length) % FILTER_OPTIONS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = FILTER_OPTIONS.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    const nextOption = FILTER_OPTIONS[nextIndex];
    setActiveFilter(nextOption.value);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <>
      <div
        className={styles.filterBar}
        role="tablist"
        aria-label="Filter case studies by industry"
      >
        {FILTER_OPTIONS.map((option, index) => {
          const isSelected = activeFilter === option.value;
          return (
            <button
              key={option.value}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              type="button"
              role="tab"
              aria-selected={isSelected}
              tabIndex={isSelected ? 0 : -1}
              className={`${styles.filterTab} ${isSelected ? styles.filterTabActive : ""}`}
              onClick={() => setActiveFilter(option.value)}
              onKeyDown={(event) => handleKeyDown(event, index)}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      <div className={styles.grid} role="tabpanel">
        {filteredStudies.map((study) => (
          <article key={study.slug} className={styles.card}>
            <div className={styles.cardTop}>
              <div className={`${styles.media} ${styles[study.tone]}`}>
                <div className={styles.frame}>
                  <Image
                    className={styles.picture}
                    src={study.image}
                    alt={study.imageAlt}
                    width={study.imageWidth}
                    height={study.imageHeight}
                  />
                </div>
              </div>

              <div className={styles.cardBody}>
                <span className={styles.eyebrow}>{study.eyebrow}</span>
                <h3 className={styles.title}>
                  <Link href={`/work/${study.slug}`} className={styles.titleLink}>
                    {study.title}
                  </Link>
                </h3>
                <p className={styles.outcome}>{study.verifiedOutcome}</p>
                <p className={styles.summary}>{study.summary}</p>
              </div>
            </div>

            <div className={styles.cardFooter}>
              <div className={styles.tags}>
                {study.stack.map((tech) => (
                  <span key={tech} className={styles.tag}>
                    {tech}
                  </span>
                ))}
              </div>
              <Link href={`/work/${study.slug}`} className={styles.readLink}>
                <span>Read case study</span>
                <ArrowRight size={15} weight="bold" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
