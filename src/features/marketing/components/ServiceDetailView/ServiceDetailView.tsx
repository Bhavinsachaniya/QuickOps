import Link from "next/link";
import { ArrowRight, CalendarBlank, CaretRight, Check } from "@phosphor-icons/react/dist/ssr";
import { ButtonLink } from "@/components/atoms/Button";
import { SectionDivider } from "@/components/atoms/SectionDivider";
import {
  QUICKOPS_SCHEDULING_URL,
  getServiceHref,
  getServiceMailtoHref,
  type ServiceCatalogEntry,
} from "@/features/marketing/data/serviceCatalog";
import styles from "./ServiceDetailView.module.css";

interface ServiceDetailViewProps {
  service: ServiceCatalogEntry;
  relatedServices: readonly ServiceCatalogEntry[];
}

export function ServiceDetailView({ service, relatedServices }: ServiceDetailViewProps) {
  const mailtoHref = getServiceMailtoHref(service);
  const relatedHeading =
    service.kind === "industry"
      ? "Relevant capabilities for this sector"
      : "Related capabilities & offerings";

  return (
    <>
      <section className={styles.hero} aria-labelledby="service-detail-heading">
        <div className={styles.heroContainer}>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <CaretRight size={14} aria-hidden="true" />
            <Link href="/#services">Services</Link>
            <CaretRight size={14} aria-hidden="true" />
            <span aria-current="page">{service.title}</span>
          </nav>

          <span className={styles.eyebrow}>{service.eyebrow}</span>
          <h1 id="service-detail-heading">{service.title}</h1>
          <p className={styles.lead}>{service.summary}</p>
          <p className={styles.overview}>{service.overview}</p>

          <div className={styles.heroActions}>
            <ButtonLink href={mailtoHref} size="xl">
              {service.cta.primaryLabel}
            </ButtonLink>
            <a
              className={styles.scheduleLink}
              href={QUICKOPS_SCHEDULING_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <CalendarBlank size={18} aria-hidden="true" />
              <span>{service.cta.secondaryLabel}</span>
            </a>
          </div>
        </div>
      </section>

      <SectionDivider />

      <section className={styles.section} aria-labelledby="scope-heading">
        <div className={styles.container}>
          <div className={styles.scopeLayout}>
            <div>
              <header className={styles.sectionHeader}>
                <p className={styles.sectionEyebrow}>
                  {service.kind === "industry" ? "Domain focus" : "Scope"}
                </p>
                <h2 id="scope-heading">{service.scopeHeading}</h2>
              </header>
              <div className={styles.scopeGrid}>
                {service.scopeItems.map((item) => (
                  <article className={styles.scopeCard} key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </article>
                ))}
              </div>
            </div>

            <aside className={styles.deliverablesPanel} aria-labelledby="deliverables-heading">
              <p className={styles.sectionEyebrow}>Outputs</p>
              <h2 id="deliverables-heading">Typical deliverables</h2>
              <p className={styles.deliverablesIntro}>
                Tangible engineering and product artefacts delivered throughout the engagement.
              </p>
              <ul className={styles.deliverablesList}>
                {service.deliverables.map((deliverable) => (
                  <li key={deliverable}>
                    <Check size={16} aria-hidden="true" />
                    <span>{deliverable}</span>
                  </li>
                ))}
              </ul>
              <Link className={styles.inlineLink} href="/#work">
                <span>Explore illustrative project concepts</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </aside>
          </div>
        </div>
      </section>

      <SectionDivider />

      <section className={styles.section} aria-labelledby="approach-heading">
        <div className={styles.container}>
          <header className={styles.sectionHeader}>
            <p className={styles.sectionEyebrow}>How we deliver</p>
            <h2 id="approach-heading">Structured from discovery to ongoing evolution.</h2>
          </header>

          <div className={styles.approachGrid}>
            {service.deliveryApproach.map((item, index) => (
              <article className={styles.approachCard} key={item.stage}>
                <span className={styles.stageNumber}>0{index + 1}</span>
                <h3>{item.stage}</h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>

          <div className={styles.engagementBox}>
            <div className={styles.engagementHeader}>
              <div>
                <p className={styles.sectionEyebrow}>Engagement details</p>
                <h3>Flexible collaboration matched to your goals</h3>
              </div>
              <Link className={styles.inlineLink} href="/#engagement">
                <span>Compare engagement models</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
            <p className={styles.engagementSummary}>{service.engagement.summary}</p>
            <dl className={styles.engagementMeta}>
              <div>
                <dt>Recommended model</dt>
                <dd>{service.engagement.model}</dd>
              </div>
              <div>
                <dt>Delivery cadence</dt>
                <dd>{service.engagement.cadence}</dd>
              </div>
              <div>
                <dt>Cross-functional team</dt>
                <dd>{service.engagement.team}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <SectionDivider />

      <section className={styles.section} aria-labelledby="related-heading">
        <div className={styles.container}>
          <header className={styles.sectionHeaderRow}>
            <div>
              <p className={styles.sectionEyebrow}>Continue exploring</p>
              <h2 id="related-heading">{relatedHeading}</h2>
            </div>
            <Link className={styles.inlineLink} href="/#services">
              <span>View all core services</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </header>

          <div className={styles.relatedGrid}>
            {relatedServices.map((related) => (
              <Link
                key={related.slug}
                href={getServiceHref(related.slug)}
                className={styles.relatedCard}
              >
                <span className={styles.relatedCategory}>{related.category}</span>
                <h3>{related.title}</h3>
                <p>{related.summary}</p>
                <span className={styles.relatedCta}>
                  <span>Explore details</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      <section className={styles.ctaSection} aria-labelledby="service-cta-heading">
        <div className={styles.container}>
          <div className={styles.ctaBand}>
            <div>
              <p className={styles.sectionEyebrow}>Next step</p>
              <h2 id="service-cta-heading">{service.cta.heading}</h2>
              <p className={styles.ctaDescription}>{service.cta.description}</p>
            </div>
            <div className={styles.ctaActions}>
              <ButtonLink href={mailtoHref} size="xl">
                {service.cta.primaryLabel}
              </ButtonLink>
              <a
                className={styles.scheduleLink}
                href={QUICKOPS_SCHEDULING_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <CalendarBlank size={18} aria-hidden="true" />
                <span>{service.cta.secondaryLabel}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />
    </>
  );
}
