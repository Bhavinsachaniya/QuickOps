export type SecurityStandardIcon = "shield" | "lock" | "pulse";

export interface SecurityStandard {
  id: string;
  title: string;
  detail: string;
  icon: SecurityStandardIcon;
}

export interface TechnicalCapability {
  id: string;
  title: string;
  summary: string;
  technologies: readonly string[];
}

export interface LeadershipProfile {
  id: string;
  name: string;
  role: string;
  initials: string;
  credentials: string;
  focus: string;
}

export const securityStandards: readonly SecurityStandard[] = [
  {
    id: "soc2",
    title: "SOC 2 Type II Ready",
    detail: "Audit-ready access controls, encrypted pipelines, and immutable change logs.",
    icon: "shield",
  },
  {
    id: "iso27001",
    title: "ISO 27001 Aligned",
    detail: "Risk-managed SDLC, least-privilege IAM, and documented incident response.",
    icon: "lock",
  },
  {
    id: "sla",
    title: "99.9% SLA",
    detail: "Production uptime commitments backed by automated observability and on-call runbooks.",
    icon: "pulse",
  },
] as const;

export const technicalCapabilities: readonly TechnicalCapability[] = [
  {
    id: "web-api",
    title: "Distributed Web & API Architecture",
    summary:
      "Type-safe full-stack platforms built for high-volume workflows, low latency, and long-term maintainability.",
    technologies: ["Next.js", "React", "TypeScript", "Node.js", "GraphQL"],
  },
  {
    id: "cloud-devsecops",
    title: "Cloud & DevSecOps Infrastructure",
    summary:
      "Repeatable infrastructure-as-code environments with zero-downtime CI/CD and automated security scanning.",
    technologies: ["AWS", "Terraform", "Docker", "Kubernetes", "OpenTelemetry"],
  },
  {
    id: "data-security",
    title: "Data Systems & Enterprise Security",
    summary:
      "Partitioned relational stores, role-based access control, KMS encryption, and tamper-evident audit logging.",
    technologies: ["PostgreSQL", "Redis", "RBAC", "KMS Encryption", "Audit Trails"],
  },
] as const;

export const leadershipProfiles: readonly LeadershipProfile[] = [
  {
    id: "marcus-chen",
    name: "Marcus Chen",
    role: "Principal Systems Architect",
    initials: "MC",
    credentials: "14+ years architecting financial ledgers, multi-tenant platforms, and core API systems.",
    focus: "Distributed architecture & data integrity",
  },
  {
    id: "elena-rostova",
    name: "Elena Rostova",
    role: "Principal Cloud Architect",
    initials: "ER",
    credentials: "12+ years leading enterprise AWS security, compliance readiness, and high-availability rollouts.",
    focus: "Cloud resilience & DevSecOps",
  },
] as const;
