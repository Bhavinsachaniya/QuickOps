export type CaseStudyTone = "blue" | "peach" | "cyan" | "lavender";

export type CaseStudyCategory =
  | "Operations & Analytics"
  | "Real Estate"
  | "Fintech & Lending";

export interface CaseStudyKpi {
  value: string;
  label: string;
  detail: string;
}

export interface CaseStudyNarrative {
  heading: string;
  summary: string;
  points: string[];
}

export interface CaseStudyQuote {
  quote: string;
  author: string;
  role: string;
  isPlaceholder: boolean;
}

export interface CaseStudy {
  slug: string;
  title: string;
  clientOrDomain: string;
  category: CaseStudyCategory;
  summary: string;
  heroImage: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  tone: CaseStudyTone;
  kpis: CaseStudyKpi[];
  problem: CaseStudyNarrative;
  approach: CaseStudyNarrative;
  result: CaseStudyNarrative;
  deliverables: string[];
  techStack: string[];
  clientQuote: CaseStudyQuote;
  tags: string[];
  proofDisclaimer: string;
}

const DEFAULT_PROOF_DISCLAIMER =
  "Representative engagement metrics and stakeholder quote included as placeholder proof pending final client sign-off.";

export const caseStudies: readonly CaseStudy[] = [
  {
    slug: "operations-analytics-dashboard",
    title: "Operations analytics dashboard",
    clientOrDomain: "B2B SaaS Operations",
    category: "Operations & Analytics",
    summary:
      "Unified multi-department operations reporting into a real-time analytics workspace with monthly KPI trends, drill-down metric breakdowns, and exportable quarterly tables.",
    heroImage: "/projects/operations-dashboard.webp",
    imageAlt: "Operations analytics dashboard displayed on a tablet showing performance charts and quarterly tables",
    imageWidth: 1006,
    imageHeight: 660,
    tone: "blue",
    kpis: [
      {
        value: "62%",
        label: "Faster weekly reporting",
        detail: "Reduced manual spreadsheet reconciliation across regional operations teams.",
      },
      {
        value: "1.4s",
        label: "Median dashboard load",
        detail: "Consistent sub-2s rendering across quarterly datasets with 250k+ rows.",
      },
      {
        value: "94%",
        label: "Team weekly adoption",
        detail: "Active usage across operations leads and finance analysts within 60 days.",
      },
    ],
    problem: {
      heading: "Fragmented reporting slowed executive decisions",
      summary:
        "Operations managers relied on disconnected spreadsheets and static BI exports to track regional throughput, SLA adherence, and quarterly margin targets. Reconciling numbers each week delayed action on bottlenecks.",
      points: [
        "Five separate data exports had to be merged manually before weekly leadership reviews.",
        "Inconsistent metric definitions caused recurring discrepancies between operations and finance.",
        "Mobile and tablet managers lacked a readable view of live operational health while on-site.",
      ],
    },
    approach: {
      heading: "Modular design system paired with query-optimised data tables",
      summary:
        "We ran a two-week discovery sprint with operations leads to standardise KPI definitions, then architected a responsive workspace built for high-density scanning without visual clutter.",
      points: [
        "Defined a single canonical KPI schema covering monthly trends, variance thresholds, and quarterly rollups.",
        "Designed progressive-disclosure data tables with saved filter views, pinned columns, and CSV export.",
        "Implemented incremental data caching and server-side aggregation to keep chart interactions instantaneous.",
      ],
    },
    result: {
      heading: "Shared operational visibility across every business unit",
      summary:
        "Leadership teams replaced manual slide decks with live workspace reviews, surfacing regional anomalies days earlier and freeing analysts to focus on root-cause improvements.",
      points: [
        "Cut weekly reporting preparation from six hours to under two hours per region.",
        "Eliminated metric drift by tying every chart and table cell to audited warehouse views.",
        "Enabled tablet-first executive reviews during quarterly business meetings.",
      ],
    },
    deliverables: [
      "KPI taxonomy & discovery blueprint",
      "Responsive analytics UI & component library",
      "Interactive charting & virtualised data tables",
      "Role-based access control & audit logging",
      "Automated telemetry & performance benchmarks",
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "React",
      "PostgreSQL",
      "GraphQL",
      "AWS CloudFront",
    ],
    clientQuote: {
      quote:
        "QuickOps turned a patchwork of weekly spreadsheets into a single workspace our operations and finance leads actually trust. We spot variance in minutes instead of waiting for month-end close.",
      author: "Arjun Mehta",
      role: "VP of Operations (Placeholder — pending client sign-off)",
      isPlaceholder: true,
    },
    tags: ["Product design", "Engineering", "Data tables"],
    proofDisclaimer: DEFAULT_PROOF_DISCLAIMER,
  },
  {
    slug: "real-estate-discovery-platform",
    title: "Real estate discovery platform",
    clientOrDomain: "PropTech & Real Estate",
    category: "Real Estate",
    summary:
      "Modernised digital home discovery with fast map-and-list search, saved property collections, rich listing comparisons, and streamlined guided tour booking across desktop and mobile.",
    heroImage: "/projects/real-estate-platform.webp",
    imageAlt: "Real estate discovery platform displayed on a laptop with saved properties and tour options",
    imageWidth: 1004,
    imageHeight: 660,
    tone: "peach",
    kpis: [
      {
        value: "+28%",
        label: "Tour booking conversion",
        detail: "Higher share of active homebuyers scheduling guided visits from listing pages.",
      },
      {
        value: "2.3x",
        label: "Saved-home engagement",
        detail: "Increase in buyers returning to compare shortlisted properties across devices.",
      },
      {
        value: "98/100",
        label: "Core Web Vitals score",
        detail: "Fast search and image delivery for high-resolution property galleries.",
      },
    ],
    problem: {
      heading: "High search drop-off between browsing and booking tours",
      summary:
        "Prospective buyers struggled with slow filter reloads, inconsistent listing photos, and a multi-step inquiry form that disconnected saved properties from agent availability.",
      points: [
        "Filter changes triggered full page refreshes that reset map position and scroll state.",
        "Buyers could not easily compare saved homes side-by-side with partners or family members.",
        "Tour requests required manual back-and-forth emails, causing qualified leads to go cold.",
      ],
    },
    approach: {
      heading: "Conversion-focused discovery flow with synced shortlists",
      summary:
        "We redesigned the end-to-end buyer journey around instant filtering, persistent saved collections, and contextual tour scheduling embedded directly within each property view.",
      points: [
        "Built URL-synced search filters so buyers can bookmark and share exact neighbourhood queries.",
        "Introduced lightweight saved-home collections with instant price-change and availability indicators.",
        "Integrated real-time agent calendar slots into a two-step tour booking flow.",
      ],
    },
    result: {
      heading: "Higher buyer intent and faster agent follow-through",
      summary:
        "Homebuyers spent more time comparing curated listings and booked tours directly from mobile and laptop sessions, giving brokerage teams cleaner lead context.",
      points: [
        "Lifted listing-to-tour conversion by 28% within the first quarter after launch.",
        "Doubled repeat sessions from buyers returning to shared property shortlists.",
        "Cut average agent response time by routing tour slots automatically to territory specialists.",
      ],
    },
    deliverables: [
      "Buyer journey mapping & conversion audit",
      "Responsive property search & map interface",
      "Saved collections & side-by-side comparison UX",
      "Guided tour scheduling integration",
      "SEO-friendly listing metadata & schema markup",
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "Mapbox",
      "Node.js",
      "PostgreSQL",
      "Redis",
    ],
    clientQuote: {
      quote:
        "Our buyers finally have a search experience that feels effortless on both laptop and phone. Tour bookings climbed immediately after we rolled out the new shortlist and scheduling flow.",
      author: "Nadia Kowalski",
      role: "Head of Digital Product (Placeholder — pending client sign-off)",
      isPlaceholder: true,
    },
    tags: ["Real estate", "Web application"],
    proofDisclaimer: DEFAULT_PROOF_DISCLAIMER,
  },
  {
    slug: "loan-management-dashboard",
    title: "Loan management dashboard",
    clientOrDomain: "Financial Services",
    category: "Fintech & Lending",
    summary:
      "Built a centralised financial operations console for underwriting teams to track customer portfolios, application pipelines, compliance reports, and real-time repayment activity.",
    heroImage: "/projects/loan-management-dashboard.webp",
    imageAlt: "Loan management dashboard displayed on a desktop monitor showing customer accounts and loan activity",
    imageWidth: 1006,
    imageHeight: 660,
    tone: "cyan",
    kpis: [
      {
        value: "41%",
        label: "Faster application review",
        detail: "Shortened underwriting turnaround by consolidating borrower documents and risk signals.",
      },
      {
        value: "99.95%",
        label: "Ledger sync reliability",
        detail: "Automated reconciliation between disbursement events and servicing records.",
      },
      {
        value: "3.5x",
        label: "Reporting throughput",
        detail: "On-demand portfolio and compliance exports replacing overnight batch scripts.",
      },
    ],
    problem: {
      heading: "Underwriters juggled four legacy tools per loan file",
      summary:
        "Credit analysts and servicing specialists switched between CRM records, document storage, risk scoring sheets, and accounting portals to approve or audit each loan, increasing manual error risk.",
      points: [
        "Application status updates lagged behind core banking ledger entries by up to 24 hours.",
        "Compliance audits required hours of manual screenshot and log assembly per sample file.",
        "Portfolio managers lacked real-time delinquency alerts across loan cohorts.",
      ],
    },
    approach: {
      heading: "Unified servicing workspace with auditable workflow states",
      summary:
        "We partnered with credit operations and risk engineering to consolidate borrower profiles, approval checklists, and portfolio analytics into a single role-aware dashboard.",
      points: [
        "Mapped every underwriting state transition into an explicit, auditable workflow timeline.",
        "Surfaced risk indicators, repayment schedules, and document verification side-by-side.",
        "Engineered resilient webhook ingestion to keep dashboard balances aligned with core ledger events.",
      ],
    },
    result: {
      heading: "Predictable underwriting velocity with built-in auditability",
      summary:
        "Lending teams processed higher application volume without adding headcount while maintaining complete traceability for internal risk reviews and external regulators.",
      points: [
        "Reduced average loan review cycle time by 41% across commercial and personal portfolios.",
        "Provided one-click compliance exports with immutable timestamped approval histories.",
        "Gave risk leaders early visibility into cohort repayment trends and exposure limits.",
      ],
    },
    deliverables: [
      "Underwriting workflow & information architecture",
      "Portfolio & borrower management dashboard",
      "Real-time ledger event synchronisation",
      "Compliance reporting & audit trail exports",
      "Role-based permissions & security hardening",
    ],
    techStack: [
      "React",
      "TypeScript",
      "Next.js",
      "Node.js",
      "PostgreSQL",
      "Docker",
    ],
    clientQuote: {
      quote:
        "Having borrower history, application status, and portfolio reports in one clean console changed how our credit team works every day. Audit preparation now takes minutes.",
      author: "David Lindqvist",
      role: "Director of Credit Operations (Placeholder — pending client sign-off)",
      isPlaceholder: true,
    },
    tags: ["Finance", "Dashboard", "Data visualisation"],
    proofDisclaimer: DEFAULT_PROOF_DISCLAIMER,
  },
  {
    slug: "mortgage-financing-experience",
    title: "Mortgage financing experience",
    clientOrDomain: "Consumer Lending & Fintech",
    category: "Fintech & Lending",
    summary:
      "Designed and engineered a transparent mortgage comparison experience that helps borrowers evaluate rate scenarios, understand monthly obligations, and connect directly with advisors.",
    heroImage: "/projects/mortgage-financing.webp",
    imageAlt: "Mortgage financing comparison interface displayed on a monitor with rate options and advisor support",
    imageWidth: 1004,
    imageHeight: 660,
    tone: "lavender",
    kpis: [
      {
        value: "+34%",
        label: "Qualified advisor inquiries",
        detail: "More borrowers completing rate comparisons and requesting tailored pre-approval.",
      },
      {
        value: "-47%",
        label: "Form abandonment rate",
        detail: "Lower drop-off after simplifying rate inputs and monthly payment breakdowns.",
      },
      {
        value: "4.8/5",
        label: "Borrower clarity rating",
        detail: "Post-session feedback on fee transparency and side-by-side option readability.",
      },
    ],
    problem: {
      heading: "Opaque rate tables eroded borrower trust early in the funnel",
      summary:
        "First-time and refinancing borrowers encountered dense jargon, hidden fee breakdowns, and long static forms before seeing realistic monthly payment estimates or speaking with a specialist.",
      points: [
        "Nearly half of visitors exited the calculator before reaching personalised financing options.",
        "Borrowers struggled to compare fixed versus variable scenarios across different loan terms.",
        "Advisor handoffs lost the borrower's selected scenario, forcing repetitive discovery calls.",
      ],
    },
    approach: {
      heading: "Transparent scenario comparison with warm advisor handoff",
      summary:
        "We rethought the financing flow around plain-language explanations, live payment breakdowns, and seamless transition from self-serve exploration to human mortgage guidance.",
      points: [
        "Built interactive side-by-side option cards showing principal, interest, fees, and total cost clearly.",
        "Designed accessible keyboard-friendly sliders and inputs with instant recalculation.",
        "Passed the borrower's exact saved scenario directly into the advisor consultation request.",
      ],
    },
    result: {
      heading: "Higher borrower confidence and better-prepared advisory calls",
      summary:
        "Prospective homeowners compared options with clarity and arrived at advisor consultations already aligned on budget and preferred product structures.",
      points: [
        "Increased qualified consultation submissions by 34% across organic and paid channels.",
        "Cut mid-funnel abandonment nearly in half through progressive disclosure and plain copy.",
        "Shortened initial advisor discovery calls by pre-populating borrower scenario snapshots.",
      ],
    },
    deliverables: [
      "Borrower usability research & funnel diagnostics",
      "Interactive mortgage comparison UI & calculator",
      "Plain-language financial disclosure system",
      "Advisor handoff & CRM lead enrichment",
      "WCAG 2.2 AA accessibility validation",
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "React",
      "CSS Modules",
      "REST APIs",
      "HubSpot CRM",
    ],
    clientQuote: {
      quote:
        "QuickOps helped us strip away the complexity that usually scares borrowers off. Prospects now reach our advisors informed, confident, and ready to move forward.",
      author: "Rachel Greenwald",
      role: "VP of Growth & Lending Experience (Placeholder — pending client sign-off)",
      isPlaceholder: true,
    },
    tags: ["Fintech", "Product design", "Web application"],
    proofDisclaimer: DEFAULT_PROOF_DISCLAIMER,
  },
];

export const caseStudyCategories: readonly ("All" | CaseStudyCategory)[] = [
  "All",
  ...Array.from(new Set(caseStudies.map((study) => study.category))),
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}

export function getRelatedCaseStudies(slug: string, limit = 3): CaseStudy[] {
  return caseStudies.filter((study) => study.slug !== slug).slice(0, limit);
}
