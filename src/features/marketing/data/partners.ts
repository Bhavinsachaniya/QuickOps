export type PartnerId =
  | "orchestra"
  | "hospitable"
  | "juicebox"
  | "netcraft"
  | "mine"
  | "astrisnexus"
  | "kira"
  | "flow"
  | "vocalvideo"
  | "framer"
  | "contra"
  | "teachfx";

export interface PartnerLogo {
  id: PartnerId;
  name: string;
  caseStudySlug?: string;
}

export const partnerLogos: readonly PartnerLogo[] = [
  {
    id: "orchestra",
    name: "orchestra",
    caseStudySlug: "operations-analytics-dashboard",
  },
  {
    id: "hospitable",
    name: "hospitable",
    caseStudySlug: "real-estate-discovery-platform",
  },
  {
    id: "juicebox",
    name: "Juicebox",
  },
  {
    id: "netcraft",
    name: "netcraft",
    caseStudySlug: "mortgage-financing-experience",
  },
  {
    id: "mine",
    name: "Mine",
    caseStudySlug: "loan-management-dashboard",
  },
  {
    id: "astrisnexus",
    name: "AstrisNexus",
  },
  {
    id: "kira",
    name: "kira",
  },
  {
    id: "flow",
    name: "Flow",
  },
  {
    id: "vocalvideo",
    name: "VOCALVIDEO",
  },
  {
    id: "framer",
    name: "Framer",
  },
  {
    id: "contra",
    name: "contra",
  },
  {
    id: "teachfx",
    name: "TeachFX",
  },
] as const;
