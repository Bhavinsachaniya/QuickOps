import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle } from "@phosphor-icons/react/dist/ssr";
import { ButtonLink } from "@/components/atoms/Button";
import { SectionDivider } from "@/components/atoms/SectionDivider";
import {
  caseStudies,
  getCaseStudyBySlug,
  getCaseStudySlugs,
} from "@/features/marketing/data/case-studies";
import styles from "./page.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return getCaseStudySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    return {
      title: "Case Study Not Found — QuickOps",
    };
  }

  return {
    title: `${study.title} — QuickOps Case Study`,
    description: `${study.verifiedOutcome}. ${study.summary}`,
  };
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    notFound();
  }

  const currentIndex = caseStudies.findIndex((item) => item.slug === study.slug);
  const nextStudy = caseStudies[(currentIndex + 1) % caseStudies.length];

  return (
    <>
      <article className={styles.section}>
        <div className={styles.container}>
          {/* Breadcrumb & Hero */}
          <header className={styles.hero}>
            <Link href="/work" className={styles.backLink}>
              <ArrowLeft size={14} weight="bold" aria-hidden="true" />
              <span>All case studies</span>
            </Link>

            <div className={styles.eyebrowRow}>
              <span className={styles.eyebrow}>{study.eyebrow}</span>
              <span className={styles.separator} aria-hidden="true">
                /
              </span>
              <span className={styles.clientTier}>{study.clientTier}</span>
            </div>

            <h1 className={styles.heading}>{study.title}</h1>
            <p className={styles.heroOutcome}>{study.verifiedOutcome}</p>
            <p className={styles.lead}>{study.summary}</p>

            <div className={styles.metaGrid}>
              <div className={styles.metaCell}>
                <span className={styles.metaLabel}>Client context</span>
                <span className={styles.metaValue}>{study.clientContext}</span>
              </div>
              <div className={styles.metaCell}>
                <span className={styles.metaLabel}>Delivery timeline</span>
                <span className={styles.metaValue}>{study.timeline}</span>
              </div>
              <div className={styles.metaCell}>
                <span className={styles.metaLabel}>Engagement model</span>
                <span className={styles.metaValue}>{study.engagementModel}</span>
              </div>
            </div>
          </header>

          {/* Showcase Media */}
          <div className={`${styles.mediaBand} ${styles[study.tone]}`}>
            <div className={styles.mediaFrame}>
              <Image
                src={study.image}
                alt={study.imageAlt}
                width={study.imageWidth}
                height={study.imageHeight}
                className={styles.mediaImage}
                priority
              />
            </div>
          </div>

          {/* Measurable Outcomes Strip */}
          <section className={styles.outcomesSection} aria-labelledby="outcomes-heading">
            <h2 id="outcomes-heading" className={styles.bandKicker}>
              Measurable production outcomes
            </h2>
            <div className={styles.outcomesGrid}>
              {study.outcomes.map((outcome) => (
                <div key={outcome.label} className={styles.outcomeCell}>
                  <strong className={styles.outcomeValue}>{outcome.value}</strong>
                  <span className={styles.outcomeBar} aria-hidden="true" />
                  <div className={styles.outcomeLabel}>{outcome.label}</div>
                  <p className={styles.outcomeDetail}>{outcome.detail}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Problem Statement & Constraints */}
          <section className={styles.twoColBand} aria-labelledby="challenge-heading">
            <div className={styles.colLeft}>
              <h2 id="challenge-heading" className={styles.sectionTitle}>
                Problem statement
              </h2>
              <p className={styles.bodyCopy}>{study.challenge}</p>
            </div>
            <div className={styles.colRight}>
              <h3 className={styles.subHeading}>Key operational constraints</h3>
              <ul className={styles.constraintList}>
                {study.constraints.map((constraint) => (
                  <li key={constraint} className={styles.constraintItem}>
                    <CheckCircle
                      size={18}
                      weight="regular"
                      className={styles.constraintIcon}
                      aria-hidden="true"
                    />
                    <span>{constraint}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* System Architecture */}
          <section className={styles.architectureBand} aria-labelledby="architecture-heading">
            <div className={styles.architectureHeader}>
              <div>
                <p className={styles.bandKicker}>System architecture</p>
                <h2 id="architecture-heading" className={styles.sectionTitle}>
                  Engineered for resilience and auditability
                </h2>
              </div>
              <p className={styles.architectureLead}>{study.architectureSummary}</p>
            </div>

            <div className={styles.layersGrid}>
              {study.architectureLayers.map((layer, index) => (
                <div key={layer.layer} className={styles.layerCard}>
                  <span className={styles.layerIndex}>0{index + 1}</span>
                  <h3 className={styles.layerTitle}>{layer.layer}</h3>
                  <p className={styles.layerSummary}>{layer.summary}</p>
                  <div className={styles.layerTags}>
                    {layer.technologies.map((tech) => (
                      <span key={tech} className={styles.tag}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Technology Stack & Capabilities */}
          <section className={styles.stackBand} aria-labelledby="stack-heading">
            <div className={styles.stackCol}>
              <h2 id="stack-heading" className={styles.bandKicker}>
                Core technology stack
              </h2>
              <div className={styles.stackTags}>
                {study.stack.map((tech) => (
                  <span key={tech} className={styles.stackBadge}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div className={styles.stackCol}>
              <h2 className={styles.bandKicker}>Delivered capabilities</h2>
              <div className={styles.stackTags}>
                {study.capabilities.map((capability) => (
                  <span key={capability} className={styles.capabilityBadge}>
                    {capability}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* Consultation CTA & Next Case Study */}
          <section className={styles.ctaBand} aria-label="Consultation and next case study">
            <div className={styles.ctaContent}>
              <p className={styles.bandKicker}>Plan a similar engagement</p>
              <h2 className={styles.ctaTitle}>
                Discuss your architecture requirements with our principal engineers.
              </h2>
              <p className={styles.ctaCopy}>
                We review legacy bottlenecks, compliance scope, and delivery
                milestones before writing production code.
              </p>
              <div className={styles.ctaActions}>
                <ButtonLink href="/#contact" variant="primary">
                  Book a consultation
                </ButtonLink>
                <ButtonLink href="/work" variant="secondary">
                  Explore all case studies
                </ButtonLink>
              </div>
            </div>

            {nextStudy && (
              <Link href={`/work/${nextStudy.slug}`} className={styles.nextCard}>
                <span className={styles.bandKicker}>Next case study</span>
                <span className={styles.nextTitle}>{nextStudy.title}</span>
                <span className={styles.nextOutcome}>
                  {nextStudy.verifiedOutcome}
                </span>
                <span className={styles.nextLink}>
                  <span>Read case study</span>
                  <ArrowRight size={15} weight="bold" aria-hidden="true" />
                </span>
              </Link>
            )}
          </section>
        </div>
      </article>
      <SectionDivider />
    </>
  );
}
