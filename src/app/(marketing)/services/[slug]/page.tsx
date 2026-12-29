import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailView } from "@/features/marketing/components/ServiceDetailView";
import {
  getAllServiceSlugs,
  getRelatedServices,
  getServiceBySlug,
} from "@/features/marketing/data/serviceCatalog";

export const dynamicParams = false;

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found | QuickOps",
      description: "Explore QuickOps technology consulting and digital engineering services.",
    };
  }

  return {
    title: service.metaTitle,
    description: service.metaDescription,
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedServices = getRelatedServices(service);

  return <ServiceDetailView service={service} relatedServices={relatedServices} />;
}
