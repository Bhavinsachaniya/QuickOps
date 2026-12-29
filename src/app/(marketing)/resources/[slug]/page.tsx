import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "@phosphor-icons/react/dist/ssr";
import { ButtonLink } from "@/components/atoms/Button";
import { SectionDivider } from "@/components/atoms/SectionDivider";
import { PageHero } from "@/features/marketing/components/PageHero";
import { getResourceBySlug, resources } from "@/features/resources/data/resources";
import styles from "@/features/marketing/styles/subpage.module.css";

interface ResourceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return resources.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: ResourceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getResourceBySlug(slug);
  if (!article) {
    return { title: "Resource Not Found" };
  }
  return {
    title: article.title,
    description: article.summary,
  };
}

export default async function ResourceDetailPage({ params }: ResourceDetailPageProps) {
  const { slug } = await params;
  const article = getResourceBySlug(slug);

  if (!article) {
    notFound();
  }

  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Resources", href: "/resources" },
          { label: article.category },
        ]}
        eyebrow={`${article.category} · ${article.readTime} · ${article.publishedAt}`}
        title={article.title}
        description={article.summary}
      />
      <SectionDivider />

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.detailLayout}>
            <article className={styles.prose}>
              {article.sections.map((section) => (
                <div key={section.heading}>
                  <h2>{section.heading}</h2>
                  <p>{section.body}</p>
                </div>
              ))}
              <div>
                <Link href="/resources" className={styles.backLink}>
                  <ArrowLeft size={16} aria-hidden="true" />
                  <span>Back to all resources</span>
                </Link>
              </div>
            </article>

            <aside style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <div className={styles.panel}>
                <h3>Key takeaways</h3>
                <ul className={styles.checkList}>
                  {article.keyTakeaways.map((takeaway) => (
                    <li key={takeaway}>
                      <Check size={16} className={styles.checkIcon} aria-hidden="true" />
                      <span>{takeaway}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.panel}>
                <h3>Need hands-on support?</h3>
                <p>
                  Our engineering and product design teams can help apply these practices directly
                  to your roadmap.
                </p>
                <div style={{ marginTop: "20px" }}>
                  <ButtonLink href="/contact" size="xl">
                    Book a consultation
                  </ButtonLink>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
      <SectionDivider />
    </>
  );
}
