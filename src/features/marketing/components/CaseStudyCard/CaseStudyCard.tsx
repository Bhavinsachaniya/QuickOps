"use client";

import { useState } from "react";
import { ArrowUpRight, CaretDown, CaretUp } from "@phosphor-icons/react";
import type { CaseStudy } from "@/features/marketing/data/case-studies";
import styles from "./CaseStudyCard.module.css";

interface CaseStudyCardProps {
  project: CaseStudy;
  reversed?: boolean;
  defaultExpanded?: boolean;
  showInquiryLink?: boolean;
}

export function CaseStudyCard({
  project,
  reversed = false,
  defaultExpanded = false,
  showInquiryLink = false,
}: CaseStudyCardProps) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  const headingId = `case-study-heading-${project.id}`;
  const panelId = `case-study-brief-${project.id}`;

  return (
    <article className={styles.card} aria-labelledby={headingId}>
      <div className={`${styles.summaryRow} ${reversed ? styles.reversed : ""}`}>
        <div className={styles.content}>
          <div>
            <span className={styles.eyebrow}>
              Production case study · {project.category}
            </span>
            <h3 id={headingId}>{project.title}</h3>
            <p className={styles.outcomeBadge}>{project.headlineOutcome}</p>
            <p className={styles.description}>{project.description}</p>
          </div>
          <div className={styles.footer}>
            <div className={styles.tags}>
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <button
              type="button"
              className={styles.toggleButton}
              aria-expanded={isExpanded}
              aria-controls={panelId}
              onClick={() => setIsExpanded((prev) => !prev)}
            >
              <span>{isExpanded ? "Hide outcome brief" : "View outcome brief"}</span>
              {isExpanded ? (
                <CaretUp size={14} weight="bold" aria-hidden="true" />
              ) : (
                <CaretDown size={14} weight="bold" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
        <div className={`${styles.media} ${styles[project.tone]}`}>
          <div className={styles.frame}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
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
      </div>

      <div
        id={panelId}
        role="region"
        aria-labelledby={headingId}
        hidden={!isExpanded}
        className={styles.brief}
      >
        <div className={styles.briefGrid}>
          <div className={styles.briefColumn}>
            <h4 className={styles.briefHeading}>Challenge &amp; approach</h4>
            <p className={styles.clientTier}>{project.clientTier}</p>
            <p className={styles.briefCopy}>{project.challenge}</p>
            <p className={styles.briefApproach}>{project.approach}</p>
          </div>
          <div className={styles.briefColumn}>
            <h4 className={styles.briefHeading}>Technology stack</h4>
            <ul className={styles.stackList} aria-label={`${project.title} technology stack`}>
              {project.stack.map((tech) => (
                <li key={tech} className={styles.stackItem}>
                  {tech}
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.briefColumn}>
            <h4 className={styles.briefHeading}>Verified outcomes</h4>
            <ul className={styles.outcomeList}>
              {project.outcomes.map((outcome) => (
                <li key={outcome} className={styles.outcomeItem}>
                  <span className={styles.outcomeDot} aria-hidden="true" />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
            {showInquiryLink && (
              <a href="#contact" className={styles.inquiryLink}>
                <span>Request a similar engagement</span>
                <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
