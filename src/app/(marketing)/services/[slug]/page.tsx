import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "@phosphor-icons/react/dist/ssr";
import { ButtonLink } from "@/components/atoms/Button";
import { SectionDivider } from "@/components/atoms/SectionDivider";
import { PageHero } from "@/features/marketing/components/PageHero";
import { getServiceBySlug, servicesCatalog } from "@/features/services/data/services";
import styles from "@/features/marketing/styles/subpage.module.css";

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return servicesCatalog.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Service Not Found" };
  }
  return {
    title: service.title,
    description: service.summary,
  };
}

export default async function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const related = servicesCatalog
    .filter((item) => item.category === service.category && item.slug !== service.slug)
    .slice(0, 3);

  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.navLabel },
        ]}
        eyebrow={service.categoryLabel}
        title={service.title}
        description={service.summary}
        primaryCta={{ label: "Discuss this service", href: "/contact" }}
        secondaryCta={{ label: "View all services", href: "/services" }}
      />
      <SectionDivider />

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.detailLayout}>
            <div className={styles.prose}>
              <div>
                <span className={styles.eyebrow}>Overview</span>
                <h2>How QuickOps delivers {service.navLabel}</h2>
                <p>{service.overview}</p>
              </div>

              <div>
                <h2>Key deliverables</h2>
                <ul className={styles.checkList}>
                  {service.deliverables.map((item) => (
                    <li key={item}>
                      <Check size={16} className={styles.checkIcon} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2>Business outcomes</h2>
                <ul className={styles.checkList}>
                  {service.outcomes.map((item) => (
                    <li key={item}>
                      <Check size={16} className={styles.checkIcon} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <Link href="/services" className={styles.backLink}>
                  <ArrowLeft size={16} aria-hidden="true" />
                  <span>Back to all services</span>
                </Link>
              </div>
            </div>

            <aside style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <div className={styles.panel}>
                <h3>Technical capabilities</h3>
                <div className={styles.tagList}>
                  {service.capabilities.map((cap) => (
                    <span key={cap} className={styles.tag}>
                      {cap}
                    </span>
                  ))}
                </div>
              </div>

              <div className={styles.panel}>
                <h3>Best fit</h3>
                <p>{service.engagementFit}</p>
                <div style={{ marginTop: "20px" }}>
                  <ButtonLink href="/contact" size="xl">
                    Start a conversation
                  </ButtonLink>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
      <SectionDivider />

      {related.length > 0 && (
        <>
          <section className={styles.section}>
            <div className={styles.container}>
              <div className={styles.sectionHeader}>
                <div>
                  <span className={styles.eyebrow}>Related in {service.categoryLabel}</span>
                  <h2>Explore adjacent offerings</h2>
                </div>
              </div>
              <div className={styles.gridThree}>
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/services/${item.slug}`}
                    className={`${styles.card} ${styles.cardInteractive}`}
                  >
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.summary}</p>
                    </div>
                    <div className={styles.cardFooter}>
                      <span>Explore offering</span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
          <SectionDivider />
        </>
      )}
    </>
  );
}
