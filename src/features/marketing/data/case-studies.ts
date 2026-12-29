export type CaseStudyIndustry = "Fintech" | "Operations" | "Real estate";

export type CaseStudyCapability =
  | "Product engineering"
  | "Data & analytics"
  | "Cloud & security"
  | "Workflow automation";

export type CaseStudyTone = "blue" | "peach" | "cyan" | "lavender";

export interface CaseStudyOutcome {
  value: string;
  label: string;
  detail: string;
}

export interface CaseStudyArchitectureLayer {
  layer: string;
  summary: string;
  technologies: readonly string[];
}

export interface CaseStudy {
  slug: string;
  eyebrow: string;
  title: string;
  clientContext: string;
  clientTier: string;
  industry: CaseStudyIndustry;
  categories: readonly CaseStudyIndustry[];
  capabilities: readonly CaseStudyCapability[];
  verifiedOutcome: string;
  summary: string;
  challenge: string;
  constraints: readonly string[];
  architectureSummary: string;
  architectureLayers: readonly CaseStudyArchitectureLayer[];
  outcomes: readonly CaseStudyOutcome[];
  stack: readonly string[];
  timeline: string;
  engagementModel: string;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  tone: CaseStudyTone;
}

export const CASE_STUDY_INDUSTRIES: readonly CaseStudyIndustry[] = [
  "Fintech",
  "Operations",
  "Real estate",
] as const;

export const CASE_STUDY_CAPABILITIES: readonly CaseStudyCapability[] = [
  "Product engineering",
  "Data & analytics",
  "Cloud & security",
  "Workflow automation",
] as const;

export const caseStudies: readonly CaseStudy[] = [
  {
    slug: "operations-analytics-dashboard",
    eyebrow: "FINTECH OPERATIONS",
    title: "Operations analytics dashboard",
    clientContext: "Multi-entity enterprise finance group (Anonymized under NDA)",
    clientTier: "Enterprise Fintech · 18 Operating Entities",
    industry: "Fintech",
    categories: ["Fintech", "Operations"],
    capabilities: ["Data & analytics", "Product engineering", "Workflow automation"],
    verifiedOutcome: "42% faster quarterly reporting",
    summary:
      "Replaced fragmented spreadsheet workflows with a unified real-time telemetry and reconciliation platform for multi-entity finance teams.",
    challenge:
      "Finance and operations leaders consolidated monthly and quarterly close data across 18 regional entities using disconnected spreadsheets and manual CSV exports. Data discrepancies routinely delayed board reporting by up to six business days and obscured margin variance at the regional level.",
    constraints: [
      "Zero disruption to existing ERP ledger ingestion during the Q3-Q4 fiscal close window.",
      "Strict role-based access control separating regional controllers, auditors, and executive reviewers.",
      "Sub-second filtering and drill-down across 4.2M+ quarterly ledger rows.",
    ],
    architectureSummary:
      "Designed an event-driven ingestion and analytical read-model pipeline backed by partitioned PostgreSQL tables and a server-rendered Next.js workspace. Automated reconciliation checks flag ledger drift prior to close sign-off.",
    architectureLayers: [
      {
        layer: "Presentation & Workspace",
        summary:
          "Type-safe Next.js App Router interface with virtualized quarterly tables, variance annotations, and audit-ready CSV/PDF exports.",
        technologies: ["Next.js", "TypeScript", "CSS Modules"],
      },
      {
        layer: "Reconciliation & API Layer",
        summary:
          "Deterministic validation workers and GraphQL/REST query endpoints enforcing entity-level RBAC and immutable audit trails.",
        technologies: ["Node.js", "TypeScript", "OpenAPI"],
      },
      {
        layer: "Data & Observability",
        summary:
          "Partitioned PostgreSQL analytical views with scheduled ledger snapshots and automated anomaly alerting.",
        technologies: ["PostgreSQL", "AWS RDS", "OpenTelemetry"],
      },
    ],
    outcomes: [
      {
        value: "42%",
        label: "Faster quarterly reporting",
        detail: "Reduced multi-entity close consolidation from 11 days to 6.4 days.",
      },
      {
        value: "99.94%",
        label: "Automated reconciliation match",
        detail: "Eliminated manual spreadsheet reconciliation across 18 business units.",
      },
      {
        value: "<350ms",
        label: "P95 analytical query latency",
        detail: "Instant filtering across quarterly ledger tables and KPI drill-downs.",
      },
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL"],
    timeline: "14 weeks from discovery to production cutover",
    engagementModel: "Dedicated product engineering pod",
    image: "/projects/operations-dashboard.webp",
    imageAlt: "Operations analytics dashboard showing monthly performance charts and quarterly data tables",
    imageWidth: 1006,
    imageHeight: 660,
    tone: "blue",
  },
  {
    slug: "loan-management-dashboard",
    eyebrow: "ENTERPRISE FINANCE",
    title: "Loan management dashboard",
    clientContext: "Commercial & SMB lending platform (Anonymized under NDA)",
    clientTier: "Enterprise Lending · Regulated Financial Services",
    industry: "Fintech",
    categories: ["Fintech", "Operations"],
    capabilities: ["Workflow automation", "Cloud & security", "Product engineering"],
    verifiedOutcome: "3.2x faster loan review cycle",
    summary:
      "Engineered an automated underwriting and risk-scoring workspace with role-based audit trails and instant document verification.",
    challenge:
      "Underwriters switched across four legacy tools to inspect borrower applications, credit bureau pulls, collateral files, and compliance approvals. Manual handoffs created review bottlenecks and left compliance officers without a single immutable decision log.",
    constraints: [
      "Full compliance audit logging for every status transition, risk override, and document access event.",
      "High-availability deployment on AWS with encrypted document storage and zero-downtime releases.",
      "Seamless integration with external KYC, credit scoring, and core banking webhooks.",
    ],
    architectureSummary:
      "Built a modular React underwriting workbench connected to an event-sourced Node.js decision service on AWS. Automated document verification pipelines pre-score incoming applications before underwriter assignment.",
    architectureLayers: [
      {
        layer: "Underwriter Workbench",
        summary:
          "Keyboard-first React application presenting borrower dossiers, risk score breakdowns, and side-by-side document review.",
        technologies: ["React", "TypeScript", "TanStack Table"],
      },
      {
        layer: "Underwriting & Policy Engine",
        summary:
          "Node.js orchestration services managing state-machine transitions, SLA escalations, and third-party KYC/credit webhooks.",
        technologies: ["Node.js", "TypeScript", "Amazon SQS"],
      },
      {
        layer: "Security & Cloud Infrastructure",
        summary:
          "KMS-encrypted S3 document vaults, VPC-isolated ECS services, and append-only compliance audit ledgers.",
        technologies: ["AWS", "PostgreSQL", "Terraform"],
      },
    ],
    outcomes: [
      {
        value: "3.2x",
        label: "Faster loan review cycle",
        detail: "Cut average commercial underwriting turnaround from 52 hours to 16 hours.",
      },
      {
        value: "100%",
        label: "Audit trail coverage",
        detail: "Every risk override and approval captured with tamper-evident timestamps.",
      },
      {
        value: "99.95%",
        label: "Production platform uptime",
        detail: "Multi-AZ AWS infrastructure with automated failover and health checks.",
      },
    ],
    stack: ["React", "Node.js", "AWS"],
    timeline: "18 weeks across two phased releases",
    engagementModel: "Architecture & full-stack delivery team",
    image: "/projects/loan-management-dashboard.webp",
    imageAlt: "Loan management dashboard tracking applications, borrower risk status, and reporting",
    imageWidth: 1006,
    imageHeight: 660,
    tone: "cyan",
  },
  {
    slug: "real-estate-discovery-platform",
    eyebrow: "PROPTECH MARKETPLACE",
    title: "Real estate discovery platform",
    clientContext: "Regional residential brokerage network (Anonymized under NDA)",
    clientTier: "Growth-Stage PropTech · 45,000+ Active Listings",
    industry: "Real estate",
    categories: ["Real estate"],
    capabilities: ["Product engineering", "Data & analytics"],
    verifiedOutcome: "58% higher qualified tour bookings",
    summary:
      "Built a high-speed property search, saved-homes, and guided tour platform with geospatial filtering and real-time MLS synchronization.",
    challenge:
      "Homebuyers experienced slow map searches, stale listing availability, and disconnected tour scheduling across desktop and mobile devices. High bounce rates on listing detail pages reduced agent conversion.",
    constraints: [
      "Near-real-time MLS feed ingestion updating 45,000+ listings every 5 minutes.",
      "Core Web Vitals compliance across mobile and desktop search landing pages for organic SEO.",
      "Unified saved-home collections and tour scheduling synced directly to agent calendars.",
    ],
    architectureSummary:
      "Delivered a Next.js web application backed by PostGIS geospatial indexing and incremental MLS sync workers. Buyers filter by school district, commute bounds, and availability with instant saved-search alerts.",
    architectureLayers: [
      {
        layer: "Search & Discovery Frontend",
        summary:
          "Responsive Next.js experience with map-synced listing grids, saved property collections, and guided tour booking.",
        technologies: ["Next.js", "TypeScript", "Mapbox GL"],
      },
      {
        layer: "MLS Sync & Search API",
        summary:
          "Incremental listing ingestion pipeline normalizing MLS schemas and serving low-latency geospatial queries.",
        technologies: ["Node.js", "GraphQL", "Redis"],
      },
      {
        layer: "Geospatial Data Store",
        summary:
          "PostgreSQL with PostGIS spatial indexing for polygon bounds, price history, and saved-search notifications.",
        technologies: ["PostgreSQL", "PostGIS", "AWS S3"],
      },
    ],
    outcomes: [
      {
        value: "58%",
        label: "Higher qualified tour bookings",
        detail: "Direct in-listing tour scheduling lifted buyer-to-agent conversion.",
      },
      {
        value: "1.1s",
        label: "Largest Contentful Paint",
        detail: "Improved mobile listing page speed by 61% compared to the legacy portal.",
      },
      {
        value: "5 min",
        label: "MLS inventory freshness",
        detail: "Automated delta sync eliminated stale listings and duplicate inquiries.",
      },
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL"],
    timeline: "12 weeks from UX architecture to launch",
    engagementModel: "Design & engineering squad",
    image: "/projects/real-estate-platform.webp",
    imageAlt: "Real estate discovery platform showing saved properties and guided tour booking",
    imageWidth: 1004,
    imageHeight: 660,
    tone: "peach",
  },
  {
    slug: "mortgage-financing-experience",
    eyebrow: "DIGITAL LENDING",
    title: "Mortgage financing experience",
    clientContext: "Digital mortgage brokerage & rate platform (Anonymized under NDA)",
    clientTier: "Enterprise Fintech · Multi-Lender Marketplace",
    industry: "Fintech",
    categories: ["Fintech", "Real estate"],
    capabilities: ["Product engineering", "Workflow automation", "Cloud & security"],
    verifiedOutcome: "34% lift in completed applications",
    summary:
      "Redesigned multi-step rate comparison, eligibility pre-qualification, and advisor handoff workflows for retail and commercial borrowers.",
    challenge:
      "Borrowers abandoned the legacy mortgage intake form mid-way due to opaque rate comparisons, repeated document uploads, and lack of real-time guidance when comparing fixed versus adjustable scenarios.",
    constraints: [
      "Real-time rate sheet aggregation across 14 participating lending partners.",
      "Strict PII encryption in transit and at rest with resumable authenticated sessions.",
      "WCAG 2.1 AA accessibility across all interactive calculators and form steps.",
    ],
    architectureSummary:
      "Engineered a progressive React application with deterministic rate-comparison calculators, resumable application state, and automated CRM routing to licensed mortgage advisors.",
    architectureLayers: [
      {
        layer: "Borrower Comparison & Intake UI",
        summary:
          "Accessible multi-step React experience with live amortization modeling, side-by-side lender offers, and advisor scheduling.",
        technologies: ["React", "TypeScript", "CSS Modules"],
      },
      {
        layer: "Rate Engine & Pre-Qualification API",
        summary:
          "Node.js pricing aggregator caching partner rate sheets and validating borrower eligibility rules in real time.",
        technologies: ["Node.js", "Redis", "TypeScript"],
      },
      {
        layer: "Compliance & CRM Integration",
        summary:
          "Encrypted borrower document intake with automated advisor handoff and disclosure timestamping on AWS.",
        technologies: ["AWS", "PostgreSQL", "KMS"],
      },
    ],
    outcomes: [
      {
        value: "34%",
        label: "Lift in completed applications",
        detail: "Clearer scenario comparisons and resumable intake steps reduced drop-off.",
      },
      {
        value: "48%",
        label: "Faster advisor handoff",
        detail: "Pre-qualified borrower dossiers synced automatically into advisor workflows.",
      },
      {
        value: "14",
        label: "Live lender rate feeds",
        detail: "Unified multi-lender comparison updated continuously with sub-second response.",
      },
    ],
    stack: ["React", "TypeScript", "AWS"],
    timeline: "10 weeks to production rollout",
    engagementModel: "Product design & engineering partner",
    image: "/projects/mortgage-financing.webp",
    imageAlt: "Mortgage financing experience displaying side-by-side rate comparisons and advisor support",
    imageWidth: 1004,
    imageHeight: 660,
    tone: "lavender",
  },
] as const;

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}

export function getCaseStudySlugs(): string[] {
  return caseStudies.map((study) => study.slug);
}
