export type ProjectTone = "blue" | "peach" | "cyan" | "lavender";

export interface ProjectCaseStudy {
  slug: string;
  eyebrow: string;
  title: string;
  description: string;
  tags: readonly string[];
  image: string;
  imageDescription: string;
  width: number;
  height: number;
  tone: ProjectTone;
  clientSector: string;
  timeline: string;
  challenge: string;
  solution: string;
  deliverables: readonly string[];
  outcomes: readonly string[];
  techStack: readonly string[];
}

export const projects: readonly ProjectCaseStudy[] = [
  {
    slug: "operations-analytics-dashboard",
    eyebrow: "Illustrative project concept",
    title: "Operations analytics dashboard",
    description:
      "A conceptual operations workspace featuring monthly performance charts, metric breakdowns and quarterly data tables for team visibility.",
    tags: ["Product design", "Engineering", "Data tables"],
    image: "/projects/operations-dashboard.webp",
    imageDescription: "Operations analytics dashboard displayed on a tablet",
    width: 1006,
    height: 660,
    tone: "blue",
    clientSector: "B2B SaaS & Operations",
    timeline: "10 weeks",
    challenge:
      "Operations leaders relied on disconnected weekly CSV exports to monitor regional throughput, SLA compliance, and quarterly revenue trends, delaying key resource decisions.",
    solution:
      "We designed and engineered a unified analytics workspace combining interactive monthly KPI charts, drill-down metric breakdowns, and high-density filterable quarterly tables with sub-second query performance.",
    deliverables: [
      "Information architecture & executive dashboard UX",
      "Reusable data-table and chart component library",
      "Real-time aggregation API and role-based filtering",
      "Exportable quarterly reporting views",
    ],
    outcomes: [
      "Replaced 12+ recurring manual spreadsheet reports with one live workspace",
      "Reduced weekly leadership reporting prep time by over 70%",
      "Delivered consistent tablet and desktop ergonomics for field managers",
    ],
    techStack: ["Next.js", "TypeScript", "CSS Modules", "PostgreSQL", "REST APIs"],
  },
  {
    slug: "real-estate-discovery-platform",
    eyebrow: "Illustrative project concept",
    title: "Real estate discovery platform",
    description:
      "A digital home search experience with saved properties, property details and guided tours across devices.",
    tags: ["Real estate", "Web application"],
    image: "/projects/real-estate-platform.webp",
    imageDescription: "Saved homes platform displayed on a laptop",
    width: 1004,
    height: 660,
    tone: "peach",
    clientSector: "Real Estate & Proptech",
    timeline: "12 weeks",
    challenge:
      "Homebuyers struggled with slow listing pages, cluttered comparison workflows, and fragmented tour scheduling across desktop and mobile browsers.",
    solution:
      "We built a responsive property discovery experience with instant filtering, synchronised saved-property collections, structured neighbourhood details, and frictionless guided tour booking.",
    deliverables: [
      "Responsive property search and detail page architecture",
      "Saved collections & side-by-side home comparison",
      "Guided tour scheduling & agent notification workflows",
      "SEO-friendly static and dynamic listing templates",
    ],
    outcomes: [
      "Faster listing discovery with clean visual hierarchy",
      "Higher tour-booking completion rates from mobile visitors",
      "Streamlined lead handoff for brokerage teams",
    ],
    techStack: ["Next.js", "React", "TypeScript", "Search Indexing", "CRM Webhooks"],
  },
  {
    slug: "loan-management-dashboard",
    eyebrow: "Illustrative project concept",
    title: "Loan management dashboard",
    description:
      "A financial operations dashboard for tracking customers, applications, reports and loan activity.",
    tags: ["Finance", "Dashboard", "Data visualisation"],
    image: "/projects/loan-management-dashboard.webp",
    imageDescription: "Loan management dashboard displayed on a desktop monitor",
    width: 1006,
    height: 660,
    tone: "cyan",
    clientSector: "Financial Services & Lending",
    timeline: "14 weeks",
    challenge:
      "Underwriting and servicing teams had to switch across multiple legacy screens to review borrower profiles, application statuses, repayment schedules, and compliance reports.",
    solution:
      "We architected a centralised loan servicing workspace featuring real-time application queues, customer dossiers, automated risk indicators, and structured audit trails.",
    deliverables: [
      "Borrower & loan lifecycle workspace UI",
      "Application review queues & status workflows",
      "Interactive portfolio health visualisations",
      "Role-based permissions & audit logging",
    ],
    outcomes: [
      "Faster underwriting turnaround with consolidated borrower views",
      "Improved compliance visibility through structured activity trails",
      "Consistent design system ready for future financial products",
    ],
    techStack: ["React", "TypeScript", "Node.js", "PostgreSQL", "Automated Testing"],
  },
  {
    slug: "mortgage-financing-experience",
    eyebrow: "Illustrative project concept",
    title: "Mortgage financing experience",
    description:
      "A financing interface that helps customers compare mortgage options and connect with support.",
    tags: ["Fintech", "Product design", "Web application"],
    image: "/projects/mortgage-financing.webp",
    imageDescription: "Mortgage financing options displayed on a monitor",
    width: 1004,
    height: 660,
    tone: "lavender",
    clientSector: "Fintech & Consumer Lending",
    timeline: "8 weeks",
    challenge:
      "Prospective borrowers abandoned complex rate tables and unclear jargon before comparing fixed versus variable mortgage options or speaking with an advisor.",
    solution:
      "We crafted a transparent, guided financing comparison interface with clear monthly payment breakdowns, side-by-side option cards, and contextual advisor handoff.",
    deliverables: [
      "Interactive mortgage comparison & calculator UX",
      "Plain-language rate and fee breakdown components",
      "Guided advisor callback & document checklist flow",
      "Accessible, WCAG-compliant form patterns",
    ],
    outcomes: [
      "Clearer borrower comprehension across rate tiers and terms",
      "Higher qualified advisor consultation bookings",
      "Reduced drop-off during pre-qualification",
    ],
    techStack: ["Next.js", "TypeScript", "Design Tokens", "Accessibility QA"],
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return projects.find((project) => project.slug === slug);
}
