"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";
import {
  CASE_STUDY_CAPABILITIES,
  CASE_STUDY_INDUSTRIES,
  type CaseStudy,
  type CaseStudyCapability,
  type CaseStudyIndustry,
} from "@/features/marketing/data/case-studies";
import styles from "./WorkCatalog.module.css";

type IndustryFilter = "all" | CaseStudyIndustry;
type CapabilityFilter = "all" | CaseStudyCapability;

const INDUSTRY_TABS: readonly { value: IndustryFilter; label: string }[] = [
  { value: "all", label: "All work" },
  ...CASE_STUDY_INDUSTRIES.map((industry) => ({
    value: industry,
    label: industry,
  })),
];

export function WorkCatalog({ studies }: { studies: readonly CaseStudy[] }) {
  const [selectedIndustry, setSelectedIndustry] =
    useState<IndustryFilter>("all");
  const [selectedCapability, setSelectedCapability] =
    useState<CapabilityFilter>("all");
  const industryTabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const filteredStudies = studies.filter((study) => {
    const matchesIndustry =
      selectedIndustry === "all" || study.categories.includes(selectedIndustry);
    const matchesCapability =
      selectedCapability === "all" ||
      study.capabilities.includes(selectedCapability);
    return matchesIndustry && matchesCapability;
  });

  const handleIndustryKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex = index;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % INDUSTRY_TABS.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + INDUSTRY_TABS.length) % INDUSTRY_TABS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = INDUSTRY_TABS.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    const nextTab = INDUSTRY_TABS[nextIndex];
    setSelectedIndustry(nextTab.value);
    industryTabRefs.current[nextIndex]?.focus();
  };

  const resetFilters = () => {
    setSelectedIndustry("all");
    setSelectedCapability("all");
  };

  return (
    <div className={styles.catalog}>
      <div className={styles.controls}>
        <div className={styles.controlGroup}>
          <span className={styles.controlLabel} id="industry-filter-label">
            Industry
          </span>
          <div
            className={styles.tabList}
            role="tablist"
            aria-labelledby="industry-filter-label"
          >
            {INDUSTRY_TABS.map((tab, index) => {
              const isSelected = selectedIndustry === tab.value;
              return (
                <button
                  key={tab.value}
                  ref={(el) => {
                    industryTabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  className={`${styles.filterTab} ${isSelected ? styles.filterTabActive : ""}`}
                  onClick={() => setSelectedIndustry(tab.value)}
                  onKeyDown={(event) => handleIndustryKeyDown(event, index)}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className={styles.controlGroup}>
          <span className={styles.controlLabel} id="capability-filter-label">
            Service capability
          </span>
          <div
            className={styles.chipList}
            role="group"
            aria-labelledby="capability-filter-label"
          >
            <button
              type="button"
              aria-pressed={selectedCapability === "all"}
              className={`${styles.capabilityChip} ${selectedCapability === "all" ? styles.capabilityChipActive : ""}`}
              onClick={() => setSelectedCapability("all")}
            >
              All capabilities
            </button>
            {CASE_STUDY_CAPABILITIES.map((capability) => {
              const isPressed = selectedCapability === capability;
              return (
                <button
                  key={capability}
                  type="button"
                  aria-pressed={isPressed}
                  className={`${styles.capabilityChip} ${isPressed ? styles.capabilityChipActive : ""}`}
                  onClick={() => setSelectedCapability(capability)}
                >
                  {capability}
                </button>
              );
            })}
          </div>
        </div>

        <div className={styles.statusRow}>
          <p className={styles.resultCount} aria-live="polite">
            Showing <strong>{filteredStudies.length}</strong> of{" "}
            <strong>{studies.length}</strong> verified case{" "}
            {filteredStudies.length === 1 ? "study" : "studies"}
          </p>
          {(selectedIndustry !== "all" || selectedCapability !== "all") && (
            <button
              type="button"
              className={styles.resetButton}
              onClick={resetFilters}
            >
              Reset filters
            </button>
          )}
        </div>
      </div>

      {filteredStudies.length === 0 ? (
        <div className={styles.emptyState}>
          <h3>No case studies match this filter combination</h3>
          <p>
            Try clearing the capability filter or switching back to all
            industries to inspect our full delivery archive.
          </p>
          <button
            type="button"
            className={styles.emptyReset}
            onClick={resetFilters}
          >
            Show all case studies
          </button>
        </div>
      ) : (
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
                  <div className={styles.metaLine}>
                    <span className={styles.eyebrow}>{study.eyebrow}</span>
                    <span className={styles.clientTier}>{study.clientTier}</span>
                  </div>
                  <h2 className={styles.title}>
                    <Link
                      href={`/work/${study.slug}`}
                      className={styles.titleLink}
                    >
                      {study.title}
                    </Link>
                  </h2>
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
                <Link
                  href={`/work/${study.slug}`}
                  className={styles.readLink}
                >
                  <span>Read case study</span>
                  <ArrowRight size={15} weight="bold" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
