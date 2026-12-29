export interface CapabilityPillar {
  id: string;
  title: string;
  summary: string;
  practices: readonly string[];
  deliverables: readonly string[];
}

export interface TechStackGroup {
  category: string;
  technologies: readonly string[];
}

export const capabilityPillars: readonly CapabilityPillar[] = [
  {
    id: "architecture-engineering",
    title: "Application architecture & full-stack engineering",
    summary:
      "Modular TypeScript, React, and Next.js applications engineered for long-term maintainability, strict type safety, and predictable release velocity.",
    practices: [
      "Feature-based architecture with clean dependency boundaries",
      "Strict TypeScript contracts across UI, API, and data layers",
      "Static export and hybrid rendering strategies matched to workload",
      "Automated linting, typechecking, and regression test suites",
    ],
    deliverables: [
      "Architecture decision records (ADRs)",
      "Production web & mobile applications",
      "Versioned REST & GraphQL APIs",
    ],
  },
  {
    id: "design-systems",
    title: "Product design & tokenised UI systems",
    summary:
      "Accessible, cohesive design systems built with semantic CSS tokens and reusable Atomic Design primitives that scale across teams.",
    practices: [
      "Primitive and semantic design token hierarchies",
      "WCAG 2.2 AA accessibility & keyboard navigation ergonomics",
      "Responsive Swiss-grid layouts tested across desktop and mobile",
      "Tight design-to-code parity with co-located CSS Modules",
    ],
    deliverables: [
      "Interactive prototypes & user journey maps",
      "Reusable atom & molecule component libraries",
      "Design system documentation",
    ],
  },
  {
    id: "cloud-devops",
    title: "Cloud infrastructure & DevOps automation",
    summary:
      "Repeatable infrastructure, automated CI/CD pipelines, and full-stack observability that keep production platforms resilient under load.",
    practices: [
      "Infrastructure as Code for reproducible staging and production",
      "Zero-downtime deployment and instant rollback workflows",
      "Structured logging, metrics, and uptime SLO alerting",
      "Security hardening, least-privilege IAM, and backup drills",
    ],
    deliverables: [
      "Automated CI/CD build & release pipelines",
      "Cloud topology & cost optimisation plans",
      "Incident response & operational runbooks",
    ],
  },
  {
    id: "ai-integrations",
    title: "AI engineering & system integrations",
    summary:
      "Reliable LLM workflows, semantic retrieval, and event-driven middleware connecting ERP, CRM, payment, and analytics platforms.",
    practices: [
      "Evaluation-driven AI feature development with guardrails",
      "Idempotent webhook processing and dead-letter recovery",
      "Contract-first third-party API connectors",
      "Data governance and role-scoped retrieval boundaries",
    ],
    deliverables: [
      "Production AI assistants & document pipelines",
      "Bidirectional SaaS & ERP sync services",
      "Integration observability dashboards",
    ],
  },
];

export const techStackGroups: readonly TechStackGroup[] = [
  {
    category: "Frontend & Design Systems",
    technologies: ["Next.js", "React", "TypeScript", "CSS Modules", "Design Tokens", "WCAG 2.2"],
  },
  {
    category: "Backend & APIs",
    technologies: ["Node.js", "Python", "REST / OpenAPI", "GraphQL", "Webhooks", "Event Queues"],
  },
  {
    category: "Data & AI",
    technologies: ["PostgreSQL", "Redis", "Vector Search", "LLM Orchestration", "ETL Pipelines"],
  },
  {
    category: "Cloud & Delivery",
    technologies: ["AWS", "Google Cloud", "Docker", "Terraform", "GitHub Actions", "Static Edge CDN"],
  },
];
