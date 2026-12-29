import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  caseStudies,
  getCaseStudyBySlug,
  getRelatedCaseStudies,
} from "@/features/marketing/data/caseStudies";
import { CaseStudyDetail } from "@/features/marketing/sections/CaseStudyDetail";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((study) => ({
    slug: study.slug,
  }));
}

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    return {
      title: "Case study not found — QuickOps",
      description: "The requested QuickOps case study could not be found.",
    };
  }

  return {
    metadataBase: new URL("https://quickops.in"),
    title: `${study.title} — QuickOps Case Study`,
    description: study.summary,
    openGraph: {
      title: `${study.title} — QuickOps Case Study`,
      description: study.summary,
      images: [
        {
          url: study.heroImage,
          width: study.imageWidth,
          height: study.imageHeight,
          alt: study.imageAlt,
        },
      ],
    },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    notFound();
  }

  const relatedStudies = getRelatedCaseStudies(study.slug, 3);

  return <CaseStudyDetail study={study} relatedStudies={relatedStudies} />;
}
