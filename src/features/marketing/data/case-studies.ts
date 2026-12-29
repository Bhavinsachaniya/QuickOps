export type CaseStudyCategory = "Operations" | "Real estate" | "Fintech";

export type CaseStudyFilter = "All" | CaseStudyCategory;

export type CaseStudyTone = "blue" | "peach" | "cyan" | "lavender";

export interface CaseStudy {
  id: string;
  title: string;
  category: CaseStudyCategory;
  clientTier: string;
  headlineOutcome: string;
  description: string;
  challenge: string;
  approach: string;
  stack: readonly string[];
  outcomes: readonly string[];
  tags: readonly string[];
  image: string;
  imageDescription: string;
  width: number;
  height: number;
  tone: CaseStudyTone;
}

export const CASE_STUDY_FILTERS: readonly CaseStudyFilter[] = [
  "All",
  "Operations",
  "Real estate",
  "Fintech",
] as const;

export const CASE_STUDIES: readonly CaseStudy[] = [
  {
    id: "operations-analytics-dashboard",
    title: "Operations analytics dashboard",
    category: "Operations",
    clientTier: "Enterprise operations team",
    headlineOutcome: "42% faster quarterly reporting",
    description:
      "An executive operations workspace unifying monthly performance charts, metric breakdowns, and quarterly reconciliation tables for multi-team visibility.",
    challenge:
      "Manual multi-team spreadsheet reconciliation delayed executive close cycles and created reporting discrepancies.",
    approach:
      "Consolidated operational data feeds into a role-based web workspace with automated validation and exportable quarterly views.",
    stack: ["Next.js", "TypeScript", "PostgreSQL"],
    outcomes: [
      "42% faster close",
      "99.95% uptime",
      "120+ daily operators",
    ],
    tags: ["Product design", "Engineering", "Data tables"],
    image: "/projects/operations-dashboard.webp",
    imageDescription: "Operations analytics dashboard displayed on a tablet",
    width: 1006,
    height: 660,
    tone: "blue",
  },
  {
    id: "real-estate-discovery-platform",
    title: "Real estate discovery platform",
    category: "Real estate",
    clientTier: "Multi-region property marketplace",
    headlineOutcome: "35% higher tour booking conversion",
    description:
      "A digital home search experience with saved properties, structured neighborhood details, and guided tour scheduling across devices.",
    challenge:
      "Fragmented listing feeds and slow mobile filtering caused high buyer drop-off before scheduling property tours.",
    approach:
      "Rebuilt property discovery with instant faceted search, synced saved-home collections, and streamlined guided tour requests.",
    stack: ["React", "Next.js", "Node.js", "PostgreSQL"],
    outcomes: [
      "35% higher tour booking conversion",
      "1.4s median search load time",
      "3x saved-home return visits",
    ],
    tags: ["Real estate", "Web application"],
    image: "/projects/real-estate-platform.webp",
    imageDescription: "Saved homes platform displayed on a laptop",
    width: 1004,
    height: 660,
    tone: "peach",
  },
  {
    id: "loan-management-dashboard",
    title: "Loan management dashboard",
    category: "Fintech",
    clientTier: "Regional lending operations group",
    headlineOutcome: "50% faster application review",
    description:
      "A financial operations dashboard for tracking borrowers, underwriting queues, compliance reports, and loan lifecycle activity.",
    challenge:
      "Underwriters switched across disconnected legacy tools to verify borrower records and audit loan status changes.",
    approach:
      "Delivered a unified underwriting workspace with real-time queue prioritization, audit logs, and automated compliance reporting.",
    stack: ["TypeScript", "React", "Node.js", "AWS"],
    outcomes: [
      "50% faster application review",
      "100% audit trail coverage",
      "Zero critical compliance findings",
    ],
    tags: ["Finance", "Dashboard", "Data visualisation"],
    image: "/projects/loan-management-dashboard.webp",
    imageDescription: "Loan management dashboard displayed on a desktop monitor",
    width: 1006,
    height: 660,
    tone: "cyan",
  },
  {
    id: "mortgage-financing-experience",
    title: "Mortgage financing experience",
    category: "Fintech",
    clientTier: "Digital mortgage advisory platform",
    headlineOutcome: "28% higher application completion",
    description:
      "A customer-facing financing interface that helps homebuyers compare mortgage scenarios side by side and connect with loan advisors.",
    challenge:
      "Complex rate comparisons and opaque fee breakdowns led prospective borrowers to abandon online pre-qualification.",
    approach:
      "Designed an interactive rate-comparison workflow with transparent payment breakdowns and direct advisor handoff.",
    stack: ["Next.js", "TypeScript", "GraphQL", "CloudFront"],
    outcomes: [
      "28% higher application completion",
      "4.8/5 borrower clarity score",
      "40% fewer advisor support escalations",
    ],
    tags: ["Fintech", "Product design", "Web application"],
    image: "/projects/mortgage-financing.webp",
    imageDescription: "Mortgage financing options displayed on a monitor",
    width: 1004,
    height: 660,
    tone: "lavender",
  },
] as const;
