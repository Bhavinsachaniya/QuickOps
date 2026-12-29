import type { Metadata } from "next";
import { SectionDivider } from "@/components/atoms/SectionDivider";
import { WorkCatalogSection } from "@/features/marketing/sections/WorkCatalogSection";

export const metadata: Metadata = {
  title: "Work & Case Studies — QuickOps",
  description:
    "Explore outcome-backed digital product engineering and consulting case studies from QuickOps.",
};

export default function WorkPage() {
  return (
    <>
      <WorkCatalogSection />
      <SectionDivider />
    </>
  );
}
