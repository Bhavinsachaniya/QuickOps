import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { ButtonLink } from "@/components/atoms/Button";
import { SectionDivider } from "@/components/atoms/SectionDivider";
import { WorkCatalog } from "@/features/marketing/components/WorkCatalog/WorkCatalog";
import { caseStudies } from "@/features/marketing/data/case-studies";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Verified Case Studies — QuickOps",
  description:
    "Explore verified QuickOps enterprise case studies across fintech, operations, and real estate with architecture details and measurable outcomes.",
};

export default function WorkIndexPage() {
  return (
    <>
      <section className={styles.section} aria-labelledby="work-index-heading">
        <div className={styles.container}>
          <div className={styles.hero}>
            <div>
              <Link href="/" className={styles.backLink}>
                <ArrowLeft size={14} weight="bold" aria-hidden="true" />
                <span>Back to overview</span>
              </Link>
              <p className={styles.kicker}>Enterprise delivery archive</p>
              <h1 id="work-index-heading" className={styles.heading}>
                Verified client case studies
              </h1>
              <p className={styles.lead}>
                Inspect production systems engineered by QuickOps across
                regulated finance, operations telemetry, and real estate
                marketplaces. Filter by industry or engineering capability to
                review architecture and verified outcomes.
              </p>
            </div>
            <div className={styles.heroAction}>
              <ButtonLink href="/#contact" variant="secondary">
                Schedule architecture review
              </ButtonLink>
            </div>
          </div>

          <WorkCatalog studies={caseStudies} />
        </div>
      </section>
      <SectionDivider />
    </>
  );
}
