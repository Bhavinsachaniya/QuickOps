import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, CaretRight, CheckCircle } from "@phosphor-icons/react/dist/ssr";
import { ButtonLink } from "@/components/atoms/Button";
import { SectionDivider } from "@/components/atoms/SectionDivider";
import type { CaseStudy } from "@/features/marketing/data/caseStudies";
import styles from "./CaseStudyDetail.module.css";

interface CaseStudyDetailProps {
  study: CaseStudy;
  relatedStudies: CaseStudy[];
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function CaseStudyDetail({ study, relatedStudies }: CaseStudyDetailProps) {
  const narrativeBlocks = [
    { number: "01", label: "Problem", data: study.problem },
    { number: "02", label: "Approach", data: study.approach },
    { number: "03", label: "Result", data: study.result },
  ];

  return (
    <article className={styles.page}>
      <div className={styles.heroBand}>
        <div className={styles.container}>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li aria-hidden="true" className={styles.breadcrumbSep}>
                <CaretRight size={14} />
              </li>
              <li>
                <Link href="/#work">Our work</Link>
              </li>
              <li aria-hidden="true" className={styles.breadcrumbSep}>
                <CaretRight size={14} />
              </li>
              <li aria-current="page" className={styles.breadcrumbCurrent}>
                {study.title}
              </li>
            </ol>
          </nav>

          <div className={styles.heroHeader}>
            <div className={styles.heroMeta}>
              <span className={styles.eyebrow}>{study.clientOrDomain}</span>
              <span className={styles.categoryBadge}>{study.category}</span>
            </div>
            <h1 className={styles.title}>{study.title}</h1>
            <p className={styles.summary}>{study.summary}</p>
            <div className={styles.heroActions}>
              <ButtonLink href="#contact" size="xl">
                Discuss a similar project
              </ButtonLink>
              <Link href="/#work" className={styles.backLink}>
                <ArrowLeft size={16} weight="bold" aria-hidden="true" />
                <span>Back to all work</span>
              </Link>
            </div>
          </div>

          <div className={`${styles.heroMedia} ${styles[study.tone]}`}>
            <div className={styles.heroFrame}>
              <Image
                src={study.heroImage}
                alt={study.imageAlt}
                width={study.imageWidth}
                height={study.imageHeight}
                className={styles.heroPicture}
                priority
              />
            </div>
          </div>

          {study.clientQuote.isPlaceholder && (
            <p className={styles.proofNote}>{study.proofDisclaimer}</p>
          )}
        </div>
      </div>

      <SectionDivider />

      <div className={styles.band}>
        <div className={styles.container}>
          <div className={styles.sectionIntro}>
            <span className={styles.sectionLabel}>Measurable outcomes</span>
            <h2>Key performance highlights</h2>
          </div>
          <div className={styles.kpiGrid}>
            {study.kpis.map((kpi) => (
              <div key={kpi.label} className={styles.kpiCell}>
                <strong className={styles.kpiValue}>{kpi.value}</strong>
                <span className={styles.kpiBar} aria-hidden="true" />
                <h3 className={styles.kpiLabel}>{kpi.label}</h3>
                <p className={styles.kpiDetail}>{kpi.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <SectionDivider />

      <div className={styles.band}>
        <div className={styles.container}>
          <div className={styles.sectionIntro}>
            <span className={styles.sectionLabel}>Engagement story</span>
            <h2>From challenge to production outcome</h2>
          </div>
          <div className={styles.narrativeList}>
            {narrativeBlocks.map((block) => (
              <section key={block.label} className={styles.narrativeRow}>
                <div className={styles.narrativeAside}>
                  <span className={styles.narrativeNumber}>{block.number}</span>
                  <h3 className={styles.narrativeStage}>{block.label}</h3>
                </div>
                <div className={styles.narrativeBody}>
                  <h4>{block.data.heading}</h4>
                  <p>{block.data.summary}</p>
                  <ul className={styles.narrativePoints}>
                    {block.data.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>

      <SectionDivider />

      <div className={styles.band}>
        <div className={styles.container}>
          <div className={styles.specsGrid}>
            <div className={styles.specsPanel}>
              <span className={styles.sectionLabel}>Scope &amp; execution</span>
              <h2>Deliverables</h2>
              <ul className={styles.deliverablesList}>
                {study.deliverables.map((item) => (
                  <li key={item}>
                    <CheckCircle size={20} weight="fill" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.specsPanel}>
              <span className={styles.sectionLabel}>Architecture &amp; tooling</span>
              <h2>Tech stack</h2>
              <div className={styles.stackGrid}>
                {study.techStack.map((tech) => (
                  <span key={tech} className={styles.stackTag}>
                    {tech}
                  </span>
                ))}
              </div>
              <div className={styles.disciplineGroup}>
                <h3>Disciplines</h3>
                <div className={styles.disciplineTags}>
                  {study.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <SectionDivider />

      <div className={styles.band}>
        <div className={styles.container}>
          <div className={styles.quoteBox}>
            <span className={styles.sectionLabel}>Stakeholder perspective</span>
            <blockquote>&ldquo;{study.clientQuote.quote}&rdquo;</blockquote>
            <div className={styles.quoteAuthor}>
              <span className={styles.authorInitials} aria-hidden="true">
                {getInitials(study.clientQuote.author)}
              </span>
              <div>
                <strong>{study.clientQuote.author}</strong>
                <span>{study.clientQuote.role}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <SectionDivider />

      <div className={styles.band}>
        <div className={styles.container}>
          <div className={styles.relatedHeader}>
            <div>
              <span className={styles.sectionLabel}>Continue exploring</span>
              <h2>Related case studies</h2>
            </div>
            <Link href="/#work" className={styles.allWorkLink}>
              <span>View all work</span>
              <ArrowRight size={16} weight="bold" aria-hidden="true" />
            </Link>
          </div>

          <div className={styles.relatedGrid}>
            {relatedStudies.map((related) => {
              const primaryKpi = related.kpis[0];
              return (
                <Link
                  key={related.slug}
                  href={`/work/${related.slug}`}
                  className={styles.relatedCard}
                >
                  <div className={`${styles.relatedMedia} ${styles[related.tone]}`}>
                    <div className={styles.relatedFrame}>
                      <Image
                        src={related.heroImage}
                        alt={related.imageAlt}
                        width={related.imageWidth}
                        height={related.imageHeight}
                        className={styles.relatedPicture}
                      />
                    </div>
                  </div>
                  <div className={styles.relatedContent}>
                    <span className={styles.relatedEyebrow}>{related.clientOrDomain}</span>
                    <h3>{related.title}</h3>
                    {primaryKpi && (
                      <p className={styles.relatedMetric}>
                        <strong>{primaryKpi.value}</strong> {primaryKpi.label}
                      </p>
                    )}
                    <span className={styles.relatedCta}>
                      <span>Read case study</span>
                      <ArrowRight size={15} weight="bold" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      <SectionDivider />

      <div className={styles.band}>
        <div className={styles.container}>
          <div className={styles.ctaPanel}>
            <div className={styles.ctaCopy}>
              <span className={styles.sectionLabel}>Start a conversation</span>
              <h2>
                Planning {/^[aeiou]/i.test(study.category) ? "an" : "a"}{" "}
                {study.category.toLowerCase()} initiative?
              </h2>
              <p>
                Share your goals, timeline, and technical constraints with our engineering team.
                We&apos;ll help you scope a pragmatic path from discovery to launch.
              </p>
            </div>
            <div className={styles.ctaActions}>
              <ButtonLink href="#contact" size="xl">
                Book a consultation
              </ButtonLink>
              <ButtonLink href="/#work" variant="secondary" size="md">
                Explore more work
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>

      <SectionDivider />
    </article>
  );
}
