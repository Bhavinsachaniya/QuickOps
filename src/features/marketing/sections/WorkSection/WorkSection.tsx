import { Fragment } from "react";
import { ButtonLink } from "@/components/atoms/Button";
import { SectionDivider } from "@/components/atoms/SectionDivider";
import { CaseStudyCard } from "@/features/marketing/components/CaseStudyCard";
import { CASE_STUDIES } from "@/features/marketing/data/case-studies";
import styles from "./WorkSection.module.css";

export function WorkSection() {
  return (
    <section id="work" className={styles.section} aria-labelledby="work-heading">
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 id="work-heading">Digital products built around real business needs.</h2>
          <ButtonLink href="/work" variant="secondary">
            View all work
          </ButtonLink>
        </div>
        <div className={styles.list}>
          {CASE_STUDIES.map((project, index) => (
            <Fragment key={project.id}>
              {index > 0 && <SectionDivider />}
              <CaseStudyCard project={project} reversed={index % 2 === 1} />
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
