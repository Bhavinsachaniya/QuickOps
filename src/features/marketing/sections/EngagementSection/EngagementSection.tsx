"use client";

import type { MouseEvent } from "react";
import Image from "next/image";
import { Check } from "@phosphor-icons/react";
import { ButtonLink } from "@/components/atoms/Button";
import {
  ENGAGEMENT_MODELS,
  useInquiry,
  type EngagementModel,
  type EngagementModelSlug,
} from "@/features/marketing/context";
import styles from "./EngagementSection.module.css";

const COMPARISON_ROWS: readonly {
  label: string;
  getValue: (model: EngagementModel) => string;
}[] = [
  { label: "Billing model", getValue: (model) => model.billingModel },
  { label: "Typical timeline", getValue: (model) => model.typicalTimeline },
  { label: "Team roles", getValue: (model) => model.teamComposition },
  { label: "Management style", getValue: (model) => model.managementStyle },
  { label: "Best-fit scenario", getValue: (model) => model.bestFit },
];

function CheckIcon() {
  return <Check size={16} aria-hidden="true" />;
}

function CardCorners() {
  return (
    <>
      <Image
        className={`${styles.corner} ${styles.cornerTopLeft}`}
        src="/buttons/primary-xl-top-left.svg"
        width={11}
        height={11}
        alt=""
        aria-hidden="true"
      />
      <Image
        className={`${styles.corner} ${styles.cornerTopRight}`}
        src="/buttons/primary-xl-top-right.svg"
        width={11}
        height={11}
        alt=""
        aria-hidden="true"
      />
      <Image
        className={`${styles.corner} ${styles.cornerBottomLeft}`}
        src="/buttons/primary-xl-bottom-left.svg"
        width={11}
        height={11}
        alt=""
        aria-hidden="true"
      />
      <Image
        className={`${styles.corner} ${styles.cornerBottomRight}`}
        src="/buttons/primary-xl-bottom-right.svg"
        width={11}
        height={11}
        alt=""
        aria-hidden="true"
      />
    </>
  );
}

export function EngagementSection() {
  const { selectedModelSlug, selectModel } = useInquiry();

  function handleSelectModel(
    event: MouseEvent<HTMLAnchorElement>,
    slug: EngagementModelSlug,
  ) {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    event.preventDefault();
    selectModel(slug, { scroll: true });
  }

  return (
    <section
      id="engagement"
      className={styles.section}
      aria-labelledby="engagement-heading"
    >
      <div className={styles.container}>
        <header className={styles.header}>
          <h2 id="engagement-heading">Flexible ways to work together.</h2>
          <p>
            Choose an engagement model based on your project&apos;s complexity,
            objectives and ongoing requirements.
          </p>
        </header>
        <div className={styles.cards}>
          {ENGAGEMENT_MODELS.map((model) => {
            const isSelected = selectedModelSlug === model.slug;
            return (
              <article
                className={`${styles.card} ${isSelected ? styles.cardSelected : ""}`.trim()}
                key={model.slug}
              >
                <CardCorners />
                <div className={styles.cardBody}>
                  <div className={styles.cardHeader}>
                    <span className={`${styles.badge} ${styles[model.tone]}`}>
                      {model.badge}
                    </span>
                    <h3>{model.title}</h3>
                    <p>{model.description}</p>
                  </div>
                  <dl className={styles.meta}>
                    <div className={styles.metaRow}>
                      <dt>Billing model</dt>
                      <dd>{model.billingModel}</dd>
                    </div>
                    <div className={styles.metaRow}>
                      <dt>Typical timeline</dt>
                      <dd>{model.typicalTimeline}</dd>
                    </div>
                    <div className={styles.metaRow}>
                      <dt>Team composition</dt>
                      <dd>{model.teamComposition}</dd>
                    </div>
                    <div className={styles.metaRow}>
                      <dt>Best fit</dt>
                      <dd>{model.bestFit}</dd>
                    </div>
                  </dl>
                  <ul className={styles.features}>
                    {model.features.map((feature) => (
                      <li key={feature}>
                        <CheckIcon />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <ButtonLink
                  href={`#contact?model=${model.slug}`}
                  size="xl"
                  variant={model.variant}
                  className={styles.cta}
                  onClick={(event) => handleSelectModel(event, model.slug)}
                >
                  {model.cta}
                </ButtonLink>
              </article>
            );
          })}
        </div>

        <div className={styles.comparison}>
          <div className={styles.comparisonHeader}>
            <h3 id="engagement-comparison-heading">
              Compare engagement models
            </h3>
            <p>
              Review billing structure, timelines, team roles and management
              ownership side by side.
            </p>
            <span className={styles.scrollHint} aria-hidden="true">
              Scroll horizontally to compare all models &rarr;
            </span>
          </div>
          <div
            className={styles.tableWrapper}
            role="region"
            aria-labelledby="engagement-comparison-heading"
            tabIndex={0}
          >
            <table className={styles.comparisonTable}>
              <thead>
                <tr>
                  <th scope="col" className={styles.criteriaCol}>
                    Criteria
                  </th>
                  {ENGAGEMENT_MODELS.map((model) => (
                    <th
                      scope="col"
                      key={model.slug}
                      className={
                        selectedModelSlug === model.slug
                          ? styles.selectedColHeader
                          : undefined
                      }
                    >
                      <div className={styles.colHeaderInner}>
                        <span>{model.title}</span>
                        <span
                          className={`${styles.tableBadge} ${styles[model.tone]}`}
                        >
                          {model.badge}
                        </span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.label}>
                    <th scope="row" className={styles.rowHeader}>
                      {row.label}
                    </th>
                    {ENGAGEMENT_MODELS.map((model) => (
                      <td
                        key={`${row.label}-${model.slug}`}
                        className={
                          selectedModelSlug === model.slug
                            ? styles.selectedColCell
                            : undefined
                        }
                      >
                        {row.getValue(model)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
