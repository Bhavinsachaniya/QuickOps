export interface ResourceSection {
  heading: string;
  body: string;
}

export interface ResourceArticle {
  slug: string;
  category: string;
  title: string;
  readTime: string;
  publishedAt: string;
  summary: string;
  keyTakeaways: readonly string[];
  sections: readonly ResourceSection[];
}

export const resources: readonly ResourceArticle[] = [
  {
    slug: "phased-legacy-modernisation-playbook",
    category: "Architecture Guide",
    title: "The phased playbook for modernising legacy software without downtime",
    readTime: "7 min read",
    publishedAt: "March 2026",
    summary:
      "How engineering leaders replace aging monoliths incrementally using strangler-fig routing, contract testing, and domain boundaries.",
    keyTakeaways: [
      "Avoid big-bang rewrites by isolating high-value user journeys first.",
      "Establish automated contract tests around legacy APIs before refactoring.",
      "Track release frequency and incident rates as modernisation milestones.",
    ],
    sections: [
      {
        heading: "Why big-bang rewrites stall",
        body: "Attempting to freeze business features while rebuilding an entire legacy platform from scratch almost always creates scope drift. By the time the new platform is ready, business requirements have moved on and stakeholder confidence has eroded.",
      },
      {
        heading: "Carving out clean vertical slices",
        body: "Start by mapping domain boundaries and selecting one high-friction workflow—such as onboarding, checkout, or reporting—to migrate first. Place a routing layer in front of both systems so traffic can shift progressively with instant rollback.",
      },
      {
        heading: "De-risking data synchronisation",
        body: "During transition periods, treat one database as the authoritative writer per entity and emit structured events to keep read replicas consistent. Pair every cutover with automated verification checks comparing legacy and modern outputs.",
      },
    ],
  },
  {
    slug: "design-systems-for-scaling-product-teams",
    category: "Design & Engineering",
    title: "Building a tokenised design system that engineers actually adopt",
    readTime: "6 min read",
    publishedAt: "February 2026",
    summary:
      "A practical guide to separating primitive and semantic CSS tokens, structuring Atomic components, and keeping accessibility built in.",
    keyTakeaways: [
      "Separate raw palette values (primitives) from functional roles (semantic tokens).",
      "Co-locate component stylesheets and TypeScript contracts to prevent drift.",
      "Bake keyboard focus states and contrast ratios into base atoms.",
    ],
    sections: [
      {
        heading: "Two-layer token architecture",
        body: "Hardcoding hex values across dozens of pages makes brand updates painful. Defining a primitive palette once and mapping semantic aliases like --color-border-subtle and --color-action-primary keeps every new page visually consistent by default.",
      },
      {
        heading: "Keep primitives boring and composable",
        body: "The most effective component libraries stay focused on durable primitives—buttons, typography, containers, dividers, and form fields—while allowing feature modules to compose domain-specific layouts freely.",
      },
      {
        heading: "Accessibility as a default, not a retrofit",
        body: "When visible focus rings, semantic landmarks, and proper ARIA attributes live inside shared components, every new route inherits strong accessibility automatically.",
      },
    ],
  },
  {
    slug: "production-ready-ai-workflows-checklist",
    category: "AI & Automation",
    title: "From prototype to production: checklist for enterprise AI workflows",
    readTime: "8 min read",
    publishedAt: "January 2026",
    summary:
      "The evaluation harnesses, retrieval boundaries, and operational guardrails required before shipping AI features to customers.",
    keyTakeaways: [
      "Define deterministic evaluation datasets before tuning prompts or models.",
      "Enforce tenant and role permissions at the retrieval layer, not in the prompt.",
      "Instrument latency, fallback paths, and per-workflow cost from day one.",
    ],
    sections: [
      {
        heading: "Start with a concrete workflow metric",
        body: "Successful AI integrations target a measurable operational bottleneck—such as reducing ticket triage time or automating document extraction—rather than adding a generic chat box.",
      },
      {
        heading: "Grounding and access control",
        body: "When connecting LLMs to internal documents, filter retrieval queries by the authenticated user's permissions before assembling context. Never rely on model instructions alone to protect sensitive records.",
      },
      {
        heading: "Observability and human-in-the-loop review",
        body: "Log inputs, retrieved citations, model versions, and user feedback so teams can spot quality regressions early and route low-confidence outputs to human reviewers.",
      },
    ],
  },
  {
    slug: "static-export-performance-for-corporate-sites",
    category: "Engineering",
    title: "Why static-exported Next.js App Router excels for corporate web platforms",
    readTime: "5 min read",
    publishedAt: "December 2025",
    summary:
      "How pre-rendered static bundles combine modern React component architecture with near-instant global CDN delivery and minimal operational overhead.",
    keyTakeaways: [
      "Pre-generating every route at build time eliminates server cold starts.",
      "Typed domain data modules keep multi-page catalogs consistent without CMS lock-in.",
      "Static hosting simplifies security posture and scales effortlessly under traffic spikes.",
    ],
    sections: [
      {
        heading: "Predictable speed at global edge",
        body: "Serving pre-rendered HTML and assets directly from a CDN removes runtime database queries from the critical path, delivering fast Time to First Byte for visitors in every region.",
      },
      {
        heading: "Type-safe content architecture",
        body: "Using typed TypeScript data modules with generateStaticParams ensures every service page, case study, and guide is validated at compile time—catching broken links or missing metadata before deployment.",
      },
    ],
  },
];

export function getResourceBySlug(slug: string): ResourceArticle | undefined {
  return resources.find((article) => article.slug === slug);
}
