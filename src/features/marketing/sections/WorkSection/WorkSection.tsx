import { ButtonLink } from "@/components/atoms/Button";
import { caseStudies } from "@/features/marketing/data/case-studies";
import { WorkSectionClient } from "./WorkSectionClient";
import styles from "./WorkSection.module.css";

export function WorkSection() {
  return (
    <section id="work" className={styles.section} aria-labelledby="work-heading">
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <p className={styles.sectionKicker}>Verified delivery proof</p>
            <h2 id="work-heading">Verified client case studies</h2>
          </div>
          <ButtonLink href="/work" variant="secondary">
            Explore all case studies
          </ButtonLink>
        </div>

        <WorkSectionClient studies={caseStudies} />
      </div>
    </section>
  );
}
