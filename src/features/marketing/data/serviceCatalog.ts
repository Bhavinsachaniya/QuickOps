export type ServiceCategory =
  | "Strategy & Design"
  | "Software Engineering"
  | "AI & Automation"
  | "Cloud & Infrastructure"
  | "Industries";

export type ServiceTone = "peach" | "sky" | "lavender" | "cobalt" | "mint" | "amber";

export type ServiceVisualArt =
  | "strategy"
  | "design"
  | "code"
  | "responsive"
  | "pipeline"
  | "workflow";

export type ServiceSlug =
  | "product-strategy-consulting"
  | "ui-ux-product-design"
  | "custom-software"
  | "web-mobile-applications"
  | "ecommerce-development"
  | "product-modernisation"
  | "ai-solutions"
  | "process-automation"
  | "api-integrations"
  | "apis-automation"
  | "cloud-devops"
  | "system-integrations"
  | "support-maintenance"
  | "ecommerce"
  | "hospitality"
  | "jewellery"
  | "furniture"
  | "real-estate";

export interface ServiceScopeItem {
  readonly title: string;
  readonly description: string;
}

export interface ServiceApproachStage {
  readonly stage: "Discover" | "Design" | "Build" | "Evolve";
  readonly detail: string;
}

export interface ServiceEngagementDetails {
  readonly model: string;
  readonly cadence: string;
  readonly team: string;
  readonly summary: string;
}

export interface ServiceCtaConfig {
  readonly heading: string;
  readonly description: string;
  readonly primaryLabel: string;
  readonly emailSubject: string;
  readonly secondaryLabel: string;
}

export interface FeaturedServiceCardMeta {
  readonly order: number;
  readonly tone: ServiceTone;
  readonly art: ServiceVisualArt;
  readonly description: string;
}

export interface ServiceCatalogEntry {
  readonly slug: ServiceSlug;
  readonly title: string;
  readonly category: ServiceCategory;
  readonly kind: "service" | "industry";
  readonly eyebrow: string;
  readonly summary: string;
  readonly overview: string;
  readonly scopeHeading: string;
  readonly scopeItems: readonly ServiceScopeItem[];
  readonly deliverables: readonly string[];
  readonly deliveryApproach: readonly ServiceApproachStage[];
  readonly engagement: ServiceEngagementDetails;
  readonly relatedSlugs: readonly ServiceSlug[];
  readonly cta: ServiceCtaConfig;
  readonly metaTitle: string;
  readonly metaDescription: string;
  readonly featuredCard?: FeaturedServiceCardMeta;
}

export interface FooterServiceLink {
  readonly label: string;
  readonly slug: ServiceSlug;
}

export interface FooterServiceColumn {
  readonly title: Exclude<ServiceCategory, "Strategy & Design">;
  readonly links: readonly FooterServiceLink[];
}

export interface FooterCompanyLink {
  readonly label: string;
  readonly href: string;
}

export const QUICKOPS_EMAIL = "hello@quickops.in";
export const QUICKOPS_SCHEDULING_URL =
  "https://calendly.com/malaydelwadiya3031/consulting-service";

export const SERVICE_CATALOG: readonly ServiceCatalogEntry[] = [
  {
    slug: "product-strategy-consulting",
    title: "Product strategy & consulting",
    category: "Strategy & Design",
    kind: "service",
    eyebrow: "Strategy & Design",
    summary:
      "Define the right product direction through research, business understanding and a clear technology roadmap.",
    overview:
      "Before committing engineering budget, we align stakeholders on customer problems, commercial priorities, and technical feasibility. You get a practical roadmap that connects product decisions to measurable business outcomes.",
    scopeHeading: "Capabilities & strategic scope",
    scopeItems: [
      {
        title: "Product discovery & framing",
        description:
          "Clarify user workflows, operational bottlenecks, and core value propositions before writing production code.",
      },
      {
        title: "Technical feasibility & architecture",
        description:
          "Evaluate build-versus-buy trade-offs, integration constraints, and target system architecture early.",
      },
      {
        title: "Release roadmap & prioritisation",
        description:
          "Sequence features into lean, high-value milestones that validate assumptions and reduce delivery risk.",
      },
      {
        title: "Modernisation & investment planning",
        description:
          "Assess existing software estates and define phased transition plans without disrupting day-to-day operations.",
      },
    ],
    deliverables: [
      "Stakeholder alignment brief and problem definition",
      "Prioritised product roadmap with phased release milestones",
      "High-level system architecture and integration blueprint",
      "Risk register, technical trade-off analysis, and delivery estimate",
      "Recommended team structure and engagement plan",
    ],
    deliveryApproach: [
      {
        stage: "Discover",
        detail: "Interview stakeholders, map current workflows, and surface business constraints.",
      },
      {
        stage: "Design",
        detail: "Shape user journeys, solution architecture, and milestone boundaries.",
      },
      {
        stage: "Build",
        detail: "Validate assumptions with clickable prototypes or technical spikes where needed.",
      },
      {
        stage: "Evolve",
        detail: "Transition smoothly into delivery with shared success criteria and backlog clarity.",
      },
    ],
    engagement: {
      model: "Project-based discovery or advisory retainer",
      cadence: "Focused discovery sprints with weekly executive reviews",
      team: "Product strategist, solution architect, and lead UX designer",
      summary:
        "Ideal when launching a new digital product, replatforming a legacy system, or aligning leadership on a multi-quarter technology plan.",
    },
    relatedSlugs: ["ui-ux-product-design", "custom-software", "product-modernisation"],
    cta: {
      heading: "Align your roadmap before you build.",
      description:
        "Share your business goals and current product landscape. We will help you define a practical path from concept to launch.",
      primaryLabel: "Discuss product strategy",
      emailSubject: "Product strategy & consulting inquiry",
      secondaryLabel: "Schedule a discovery call",
    },
    metaTitle: "Product Strategy & Consulting | QuickOps",
    metaDescription:
      "Define the right product direction through research, business understanding, and a clear technology roadmap with QuickOps.",
    featuredCard: {
      order: 1,
      tone: "peach",
      art: "strategy",
      description:
        "Define the right product direction through research, business understanding and a clear technology roadmap.",
    },
  },
  {
    slug: "ui-ux-product-design",
    title: "UI/UX & product design",
    category: "Strategy & Design",
    kind: "service",
    eyebrow: "Strategy & Design",
    summary:
      "Create intuitive, accessible digital experiences that connect user needs with business objectives.",
    overview:
      "We design interfaces for complex B2B workflows, customer-facing web apps, and mobile products. Every screen is grounded in clear information hierarchy, accessibility fundamentals, and reusable component systems that engineers can ship cleanly.",
    scopeHeading: "Design capabilities & scope",
    scopeItems: [
      {
        title: "Information architecture & user flows",
        description:
          "Structure navigation, multi-step tasks, and role-based dashboards so users complete work with less friction.",
      },
      {
        title: "Interactive wireframes & prototypes",
        description:
          "Test concepts with stakeholders and users before engineering investment begins.",
      },
      {
        title: "Design systems & UI libraries",
        description:
          "Establish reusable tokens, typography scales, and accessible components for consistent product growth.",
      },
      {
        title: "Usability & accessibility refinement",
        description:
          "Audit existing products for keyboard navigation, contrast, responsive behaviour, and conversion friction.",
      },
    ],
    deliverables: [
      "User journey maps and end-to-end task flows",
      "Responsive high-fidelity UI designs for desktop and mobile",
      "Interactive clickable prototypes for stakeholder review",
      "Component-based design system with states and accessibility notes",
      "Developer-ready handoff specs paired with design QA during implementation",
    ],
    deliveryApproach: [
      {
        stage: "Discover",
        detail: "Audit existing interfaces, user roles, and operational pain points.",
      },
      {
        stage: "Design",
        detail: "Iterate from wireframes to polished, accessible interface systems.",
      },
      {
        stage: "Build",
        detail: "Collaborate directly with frontend engineers to preserve interaction fidelity.",
      },
      {
        stage: "Evolve",
        detail: "Expand the design system and refine flows based on real customer feedback.",
      },
    ],
    engagement: {
      model: "Project-based design sprint or embedded product designer",
      cadence: "Iterative weekly design reviews and interactive prototype walkthroughs",
      team: "Product designer collaborating closely with frontend engineering",
      summary:
        "Built for teams launching new digital products, refreshing complex operational tools, or standardising UI across multiple applications.",
    },
    relatedSlugs: ["product-strategy-consulting", "web-mobile-applications", "ecommerce-development"],
    cta: {
      heading: "Design products your users can navigate with confidence.",
      description:
        "Tell us about the experience you are building or improving and we will outline a focused design engagement.",
      primaryLabel: "Start a design conversation",
      emailSubject: "UI/UX & product design inquiry",
      secondaryLabel: "Schedule a design review",
    },
    metaTitle: "UI/UX & Product Design | QuickOps",
    metaDescription:
      "Create intuitive, accessible digital experiences and scalable design systems that connect user needs with business objectives.",
    featuredCard: {
      order: 2,
      tone: "sky",
      art: "design",
      description:
        "Create intuitive, accessible digital experiences that connect user needs with business objectives.",
    },
  },
  {
    slug: "custom-software",
    title: "Custom software development",
    category: "Software Engineering",
    kind: "service",
    eyebrow: "Software Engineering",
    summary:
      "Build reliable, scalable software tailored to your workflows, technical requirements and business objectives.",
    overview:
      "Off-the-shelf tools rarely fit core operational processes without costly workarounds. QuickOps engineers bespoke internal platforms, customer portals, and business-critical applications designed for maintainability, security, and long-term ownership.",
    scopeHeading: "Engineering scope & capabilities",
    scopeItems: [
      {
        title: "Bespoke operational platforms",
        description:
          "Replace fragmented spreadsheets and manual handoffs with purpose-built software tailored to your domain.",
      },
      {
        title: "Domain modelling & backend architecture",
        description:
          "Design clean data models, role-based access controls, and modular services built to evolve.",
      },
      {
        title: "Automated testing & quality gates",
        description:
          "Embed type safety, automated test suites, and code review standards into every delivery cycle.",
      },
      {
        title: "Third-party & legacy integration",
        description:
          "Connect your new software cleanly with ERP, CRM, billing, and reporting systems already in use.",
      },
    ],
    deliverables: [
      "Technical architecture specification and data model documentation",
      "Production-ready application source code with clear repository ownership",
      "Automated test coverage and continuous integration checks",
      "Role-based administration, audit logging, and operational documentation",
      "Deployment runbooks and structured team handover",
    ],
    deliveryApproach: [
      {
        stage: "Discover",
        detail: "Map domain rules, edge cases, and integration boundaries with your team.",
      },
      {
        stage: "Design",
        detail: "Define system architecture, data contracts, and intuitive user interfaces.",
      },
      {
        stage: "Build",
        detail: "Ship working software in transparent, testable increments.",
      },
      {
        stage: "Evolve",
        detail: "Support post-launch stabilisation, new features, and scaling needs.",
      },
    ],
    engagement: {
      model: "Project-based delivery or dedicated engineering squad",
      cadence: "Two-week delivery iterations with live demos and shared backlog",
      team: "Tech lead, full-stack engineers, product designer, and QA",
      summary:
        "Suited for organisations building proprietary digital products, internal operations tools, or multi-tenant B2B platforms.",
    },
    relatedSlugs: ["web-mobile-applications", "product-modernisation", "system-integrations"],
    cta: {
      heading: "Build software around how your business actually works.",
      description:
        "Share your technical requirements and target outcomes. We will propose a clear architecture and delivery plan.",
      primaryLabel: "Discuss custom software",
      emailSubject: "Custom software development inquiry",
      secondaryLabel: "Schedule a technical call",
    },
    metaTitle: "Custom Software Development | QuickOps",
    metaDescription:
      "Build reliable, scalable custom software tailored to your workflows, technical requirements, and business objectives.",
    featuredCard: {
      order: 3,
      tone: "lavender",
      art: "code",
      description:
        "Build reliable, scalable software tailored to your workflows, technical requirements and business objectives.",
    },
  },
  {
    slug: "web-mobile-applications",
    title: "Web & mobile applications",
    category: "Software Engineering",
    kind: "service",
    eyebrow: "Software Engineering",
    summary:
      "Deliver responsive digital products that provide consistent experiences across browsers, devices and platforms.",
    overview:
      "We engineer fast, resilient web and mobile applications that serve both customer-facing audiences and field or operational teams. From responsive web apps to cross-platform mobile experiences, we focus on performance, accessibility, and dependable release pipelines.",
    scopeHeading: "Application engineering scope",
    scopeItems: [
      {
        title: "Modern web applications",
        description:
          "Build responsive, SEO-ready, and high-performance web applications using modern TypeScript and React stacks.",
      },
      {
        title: "Cross-platform mobile apps",
        description:
          "Deliver cohesive iOS and Android experiences with shared business logic and native-feeling interactions.",
      },
      {
        title: "Client portals & dashboards",
        description:
          "Provide customers and partners with real-time visibility, self-service workflows, and secure account access.",
      },
      {
        title: "Performance & accessibility engineering",
        description:
          "Optimise load times, responsive layouts, and keyboard/screen-reader support across devices.",
      },
    ],
    deliverables: [
      "Responsive web and/or mobile application built to modern standards",
      "Shared API integration layer and state management architecture",
      "Cross-browser and multi-device QA verification checklist",
      "Performance optimisation and accessibility baseline",
      "Release automation for web hosting or app store distribution",
    ],
    deliveryApproach: [
      {
        stage: "Discover",
        detail: "Identify target devices, user contexts, and core journeys.",
      },
      {
        stage: "Design",
        detail: "Craft responsive layouts and interactive component states.",
      },
      {
        stage: "Build",
        detail: "Develop modular frontend and backend features with continuous previews.",
      },
      {
        stage: "Evolve",
        detail: "Monitor production health and iterate rapidly on user feedback.",
      },
    ],
    engagement: {
      model: "Project-based build or dedicated product team",
      cadence: "Two-week sprints with staging previews for every milestone",
      team: "Frontend, mobile, and backend engineers paired with UI/UX design",
      summary:
        "Designed for businesses launching customer-facing apps, partner portals, or multi-device operational workspaces.",
    },
    relatedSlugs: ["ui-ux-product-design", "custom-software", "api-integrations"],
    cta: {
      heading: "Ship a consistent experience on every screen.",
      description:
        "Tell us about your web or mobile product goals and we will map out the right stack and delivery timeline.",
      primaryLabel: "Start your web or mobile project",
      emailSubject: "Web & mobile applications inquiry",
      secondaryLabel: "Schedule a consultation",
    },
    metaTitle: "Web & Mobile Applications | QuickOps",
    metaDescription:
      "Deliver responsive web and mobile applications that provide consistent, high-performance experiences across browsers and devices.",
    featuredCard: {
      order: 4,
      tone: "cobalt",
      art: "responsive",
      description:
        "Deliver responsive digital products that provide consistent experiences across browsers, devices and platforms.",
    },
  },
  {
    slug: "ecommerce-development",
    title: "E-commerce development",
    category: "Software Engineering",
    kind: "service",
    eyebrow: "Software Engineering",
    summary:
      "Engineer fast, conversion-focused storefronts and commerce backends tailored to complex catalogues, pricing, and fulfilment.",
    overview:
      "Growing commerce brands quickly outgrow rigid templates. QuickOps builds custom storefronts, headless commerce architectures, and back-office integrations that connect catalogue management, checkout, inventory, and ERP workflows into one dependable platform.",
    scopeHeading: "Commerce engineering scope",
    scopeItems: [
      {
        title: "Custom storefronts & headless commerce",
        description:
          "Create fast, brand-distinctive shopping experiences with clean merchandising, filtering, and mobile checkout.",
      },
      {
        title: "Catalogue, variant & pricing logic",
        description:
          "Support configurable products, tiered B2B pricing, custom attributes, and multi-currency catalogues.",
      },
      {
        title: "Payment, shipping & tax integrations",
        description:
          "Integrate regional and global payment gateways, real-time shipping rates, and automated invoicing.",
      },
      {
        title: "Order & inventory synchronisation",
        description:
          "Keep stock levels, order statuses, and returns synchronised between your storefront, warehouse, and ERP.",
      },
    ],
    deliverables: [
      "Responsive storefront optimised for speed, SEO, and mobile conversion",
      "Configured commerce backend with catalogue, checkout, and order workflows",
      "Integrated payment, shipping, and inventory synchronisation",
      "Analytics and conversion event instrumentation",
      "Merchant operations guide and post-launch support readiness",
    ],
    deliveryApproach: [
      {
        stage: "Discover",
        detail: "Review catalogue complexity, checkout friction, and fulfilment workflows.",
      },
      {
        stage: "Design",
        detail: "Design intuitive product discovery, cart, and checkout experiences.",
      },
      {
        stage: "Build",
        detail: "Implement storefront, commerce APIs, and back-office integrations.",
      },
      {
        stage: "Evolve",
        detail: "Optimise conversion rates, seasonal campaigns, and new sales channels.",
      },
    ],
    engagement: {
      model: "Project-based storefront build or ongoing commerce partnership",
      cadence: "Milestone-driven sprints with staging storefront reviews",
      team: "Commerce engineers, UI/UX designer, and integration specialist",
      summary:
        "Built for D2C and B2B merchants launching a new store, migrating off legacy platforms, or unifying multi-channel commerce.",
    },
    relatedSlugs: ["ecommerce", "web-mobile-applications", "system-integrations"],
    cta: {
      heading: "Build a commerce experience engineered to convert.",
      description:
        "Share your current storefront setup and growth bottlenecks. We will recommend a practical commerce architecture.",
      primaryLabel: "Discuss e-commerce development",
      emailSubject: "E-commerce development inquiry",
      secondaryLabel: "Schedule a commerce call",
    },
    metaTitle: "E-commerce Development | QuickOps",
    metaDescription:
      "Engineer fast, conversion-focused storefronts and integrated commerce backends tailored to your catalogue and fulfilment workflows.",
  },
  {
    slug: "product-modernisation",
    title: "Product modernisation",
    category: "Software Engineering",
    kind: "service",
    eyebrow: "Software Engineering",
    summary:
      "Upgrade legacy applications, architectures, and user experiences incrementally without halting ongoing business operations.",
    overview:
      "Aging codebases slow down feature delivery, increase maintenance cost, and frustrate users. QuickOps helps you modernise legacy software through structured audits, strangler-pattern migrations, UI refreshes, and cloud-ready re-architecture—minimising operational disruption at every step.",
    scopeHeading: "Modernisation scope & focus areas",
    scopeItems: [
      {
        title: "Codebase & architecture assessment",
        description:
          "Identify technical debt hotspots, security risks, dependency bottlenecks, and high-leverage refactoring targets.",
      },
      {
        title: "Incremental migration & re-platforming",
        description:
          "Replace legacy modules step by step so your business keeps running smoothly during transition.",
      },
      {
        title: "UI/UX & accessibility refresh",
        description:
          "Modernise dated interfaces into responsive, accessible experiences without forcing users to relearn core workflows.",
      },
      {
        title: "Performance & delivery pipeline upgrades",
        description:
          "Introduce automated testing, CI/CD pipelines, and observability to restore confidence in every release.",
      },
    ],
    deliverables: [
      "Legacy system health audit and modernisation roadmap",
      "Phased migration plan with rollback and data-integrity safeguards",
      "Modernised application modules, APIs, and refreshed user interfaces",
      "Automated regression test suite and CI/CD release pipeline",
      "Updated technical documentation for long-term team maintainability",
    ],
    deliveryApproach: [
      {
        stage: "Discover",
        detail: "Audit existing code, infrastructure, data stores, and operational dependencies.",
      },
      {
        stage: "Design",
        detail: "Define the target architecture and low-risk phased migration sequence.",
      },
      {
        stage: "Build",
        detail: "Execute incremental upgrades with automated verification and zero-surprise cutovers.",
      },
      {
        stage: "Evolve",
        detail: "Continue retiring legacy constraints while shipping new product capabilities.",
      },
    ],
    engagement: {
      model: "Technology partnership or phased modernisation project",
      cadence: "Incremental release cycles aligned with business continuity windows",
      team: "Principal engineer, full-stack modernisation specialists, and cloud engineer",
      summary:
        "Ideal for established products held back by brittle legacy frameworks, slow release cycles, or outdated interfaces.",
    },
    relatedSlugs: ["custom-software", "cloud-devops", "support-maintenance"],
    cta: {
      heading: "Modernise your product without disrupting your business.",
      description:
        "Tell us about your current stack and where delivery is slowing down. We will outline a pragmatic, low-risk modernisation plan.",
      primaryLabel: "Plan your modernisation",
      emailSubject: "Product modernisation inquiry",
      secondaryLabel: "Schedule an architecture review",
    },
    metaTitle: "Product Modernisation | QuickOps",
    metaDescription:
      "Upgrade legacy software, architectures, and user experiences incrementally with QuickOps without disrupting ongoing operations.",
  },
  {
    slug: "ai-solutions",
    title: "AI solutions",
    category: "AI & Automation",
    kind: "service",
    eyebrow: "AI & Automation",
    summary:
      "Apply practical AI workflows, intelligent search, and document automation grounded in your business data and governance needs.",
    overview:
      "We help businesses move past AI prototypes into reliable production capabilities. QuickOps designs and integrates applied AI features—such as knowledge retrieval, document extraction, workflow copilots, and classification pipelines—with clear guardrails, evaluation checks, and human-in-the-loop controls.",
    scopeHeading: "Applied AI capabilities",
    scopeItems: [
      {
        title: "Knowledge search & retrieval assistants",
        description:
          "Enable teams and customers to query internal documentation, catalogues, and policies with grounded answers.",
      },
      {
        title: "Document parsing & data extraction",
        description:
          "Automate intake of invoices, forms, quotes, and operational records into structured downstream systems.",
      },
      {
        title: "AI-assisted operational workflows",
        description:
          "Embed summarisation, triage, and drafting directly inside existing internal tools where teams already work.",
      },
      {
        title: "Evaluation, guardrails & integration",
        description:
          "Design prompt/model workflows with structured outputs, fallback handling, access controls, and observability.",
      },
    ],
    deliverables: [
      "AI use-case feasibility assessment and data-readiness review",
      "Production-integrated AI workflow or assistant embedded in your product",
      "Structured output schemas, safety guardrails, and fallback paths",
      "Evaluation harness and monitoring benchmarks for ongoing quality",
      "Operational guidelines for cost, privacy, and model governance",
    ],
    deliveryApproach: [
      {
        stage: "Discover",
        detail: "Identify high-leverage workflows where AI creates measurable operational value.",
      },
      {
        stage: "Design",
        detail: "Define data boundaries, user interaction patterns, and evaluation criteria.",
      },
      {
        stage: "Build",
        detail: "Implement, integrate, and test AI pipelines against real domain examples.",
      },
      {
        stage: "Evolve",
        detail: "Track accuracy, latency, and user feedback to refine prompts and models over time.",
      },
    ],
    engagement: {
      model: "Focused AI pilot or integrated product engineering engagement",
      cadence: "Rapid validation sprint followed by production hardening iterations",
      team: "Applied AI engineer, backend architect, and product designer",
      summary:
        "Built for teams looking to integrate dependable AI features into customer products or internal operations without unnecessary complexity.",
    },
    relatedSlugs: ["process-automation", "api-integrations", "custom-software"],
    cta: {
      heading: "Turn practical AI use cases into dependable software.",
      description:
        "Share the workflow or customer experience you want to enhance with AI. We will help you evaluate feasibility and build cleanly.",
      primaryLabel: "Discuss AI solutions",
      emailSubject: "AI solutions inquiry",
      secondaryLabel: "Schedule an AI consultation",
    },
    metaTitle: "AI Solutions | QuickOps",
    metaDescription:
      "Design and integrate practical AI workflows, knowledge retrieval, and document automation grounded in your business data.",
  },
  {
    slug: "process-automation",
    title: "Process automation",
    category: "AI & Automation",
    kind: "service",
    eyebrow: "AI & Automation",
    summary:
      "Eliminate repetitive manual tasks and connect operational handoffs with reliable, auditable workflow automation.",
    overview:
      "Manual data entry, spreadsheet reconciliation, and disconnected approval chains slow teams down and introduce avoidable errors. QuickOps maps your operational workflows and builds resilient automations that keep systems synchronised and give teams clear exception visibility.",
    scopeHeading: "Automation scope & workflows",
    scopeItems: [
      {
        title: "Lead, order & onboarding workflows",
        description:
          "Automate handoffs across CRM, invoicing, project tools, and customer notifications.",
      },
      {
        title: "Back-office reconciliation & reporting",
        description:
          "Schedule automated data aggregation, validation checks, and recurring operational summaries.",
      },
      {
        title: "Event-driven triggers & approvals",
        description:
          "Route requests, alerts, and escalations automatically based on business rules and thresholds.",
      },
      {
        title: "Error handling & audit visibility",
        description:
          "Build retry logic, dead-letter alerts, and clear activity logs so nothing fails silently.",
      },
    ],
    deliverables: [
      "Current-state workflow map and automation opportunity backlog",
      "Automated event-driven and scheduled workflow pipelines",
      "Retry, alerting, and exception-handling dashboards or logs",
      "Operational runbooks for business and technical teams",
      "Documentation of triggers, rules, and connected systems",
    ],
    deliveryApproach: [
      {
        stage: "Discover",
        detail: "Trace manual bottlenecks, handoff delays, and recurring error sources.",
      },
      {
        stage: "Design",
        detail: "Model automated triggers, business rules, and human-approval checkpoints.",
      },
      {
        stage: "Build",
        detail: "Implement tested automation workflows with clear monitoring and fallbacks.",
      },
      {
        stage: "Evolve",
        detail: "Expand coverage to adjacent workflows as operational needs grow.",
      },
    ],
    engagement: {
      model: "Project-based workflow automation or ongoing operations support",
      cadence: "Quick-win delivery milestones prioritised by operational impact",
      team: "Automation engineer and backend integration specialist",
      summary:
        "Ideal for operations-heavy teams ready to reclaim hours lost to repetitive cross-system coordination.",
    },
    relatedSlugs: ["apis-automation", "api-integrations", "ai-solutions"],
    cta: {
      heading: "Automate the manual work slowing your team down.",
      description:
        "Walk us through your highest-friction internal workflows and we will identify where automation delivers immediate clarity.",
      primaryLabel: "Discuss process automation",
      emailSubject: "Process automation inquiry",
      secondaryLabel: "Schedule a workflow review",
    },
    metaTitle: "Process Automation | QuickOps",
    metaDescription:
      "Eliminate repetitive manual tasks and connect operational handoffs with reliable, auditable process automation from QuickOps.",
  },
  {
    slug: "api-integrations",
    title: "API integrations",
    category: "AI & Automation",
    kind: "service",
    eyebrow: "AI & Automation",
    summary:
      "Design and integrate reliable APIs that connect third-party platforms, payment providers, and internal services cleanly.",
    overview:
      "Modern businesses rely on dozens of specialised SaaS tools and internal services. QuickOps designs clean REST and webhook integrations, custom middleware, and partner APIs with strong authentication, idempotency, and observability so data moves accurately between systems.",
    scopeHeading: "API integration scope",
    scopeItems: [
      {
        title: "Third-party SaaS & platform connectors",
        description:
          "Connect payment gateways, CRMs, ERPs, shipping carriers, and marketing platforms reliably.",
      },
      {
        title: "Custom API design & documentation",
        description:
          "Build well-structured internal and partner-facing APIs with clear schemas and versioning.",
      },
      {
        title: "Webhook ingestion & event pipelines",
        description:
          "Process real-time events safely with signature verification, queuing, and idempotent handling.",
      },
      {
        title: "Rate limiting, resilience & monitoring",
        description:
          "Protect integrations with backoff policies, structured logging, and actionable failure alerts.",
      },
    ],
    deliverables: [
      "API contract specifications and data-mapping documentation",
      "Production-grade API services, connectors, and webhook handlers",
      "Authentication, secret management, and rate-limit safeguards",
      "Automated contract and integration test suites",
      "Monitoring, alerting, and troubleshooting playbooks",
    ],
    deliveryApproach: [
      {
        stage: "Discover",
        detail: "Inventory source/target systems, payload formats, and rate or compliance constraints.",
      },
      {
        stage: "Design",
        detail: "Define clean contracts, error semantics, and data transformation rules.",
      },
      {
        stage: "Build",
        detail: "Develop and test integrations against sandbox and staging environments.",
      },
      {
        stage: "Evolve",
        detail: "Maintain compatibility across vendor API updates and expanding partner needs.",
      },
    ],
    engagement: {
      model: "Project-based integration delivery or dedicated backend capacity",
      cadence: "Focused integration milestones with sandbox-to-production verification",
      team: "Backend integration engineer and QA automation specialist",
      summary:
        "Built for teams connecting business-critical platforms or exposing clean APIs to customers and partners.",
    },
    relatedSlugs: ["apis-automation", "system-integrations", "process-automation"],
    cta: {
      heading: "Connect your platforms with dependable APIs.",
      description:
        "Share the systems you need to integrate and we will design a resilient, maintainable integration layer.",
      primaryLabel: "Discuss API integrations",
      emailSubject: "API integrations inquiry",
      secondaryLabel: "Schedule a technical call",
    },
    metaTitle: "API Integrations | QuickOps",
    metaDescription:
      "Design and integrate reliable REST APIs, webhooks, and third-party connectors that keep your business systems in sync.",
  },
  {
    slug: "apis-automation",
    title: "APIs & automation",
    category: "AI & Automation",
    kind: "service",
    eyebrow: "AI & Automation",
    summary:
      "Connect your tools, data and workflows through seamless integrations and efficient automation.",
    overview:
      "Disconnected tools create data silos and slow down everyday execution. QuickOps brings API engineering and workflow automation together—building clean integration layers, event-driven automations, and operational visibility across your entire software stack.",
    scopeHeading: "APIs & automation scope",
    scopeItems: [
      {
        title: "End-to-end system connectivity",
        description:
          "Unify data across customer-facing apps, CRMs, ERPs, billing tools, and analytics workspaces.",
      },
      {
        title: "Workflow & business-rule automation",
        description:
          "Automate approvals, notifications, data synchronisation, and recurring operational tasks.",
      },
      {
        title: "Custom middleware & API layers",
        description:
          "Build clean orchestration services that abstract vendor quirks and simplify future changes.",
      },
      {
        title: "Observability & fault tolerance",
        description:
          "Ensure every automated job and API sync is traceable, retry-safe, and easy to diagnose.",
      },
    ],
    deliverables: [
      "Integration architecture and data-flow blueprint",
      "Production APIs, webhooks, and automated workflow pipelines",
      "Automated test suites covering happy paths and failure recovery",
      "Logging, alerting, and operational status visibility",
      "Runbooks and handover documentation for your team",
    ],
    deliveryApproach: [
      {
        stage: "Discover",
        detail: "Map connected tools, manual bottlenecks, and data ownership boundaries.",
      },
      {
        stage: "Design",
        detail: "Specify API schemas, event triggers, and failure-recovery strategies.",
      },
      {
        stage: "Build",
        detail: "Deliver tested connectors and workflows with staged rollouts.",
      },
      {
        stage: "Evolve",
        detail: "Monitor throughput and extend automation as new tools join your stack.",
      },
    ],
    engagement: {
      model: "Project-based delivery or ongoing automation partnership",
      cadence: "Iterative milestones focused on highest-value workflow bottlenecks first",
      team: "Backend engineer and workflow automation specialist",
      summary:
        "Ideal for growing teams ready to replace brittle glue code and manual syncs with reliable APIs and automation.",
    },
    relatedSlugs: ["api-integrations", "process-automation", "system-integrations"],
    cta: {
      heading: "Unify your tools and automate repetitive workflows.",
      description:
        "Tell us which systems need to work together and we will propose a clean integration and automation architecture.",
      primaryLabel: "Discuss APIs & automation",
      emailSubject: "APIs & automation inquiry",
      secondaryLabel: "Schedule a consultation",
    },
    metaTitle: "APIs & Automation | QuickOps",
    metaDescription:
      "Connect your tools, data, and workflows through seamless API integrations and reliable process automation with QuickOps.",
    featuredCard: {
      order: 6,
      tone: "amber",
      art: "workflow",
      description:
        "Connect your tools, data and workflows through seamless integrations and efficient automation.",
    },
  },
  {
    slug: "cloud-devops",
    title: "Cloud & DevOps",
    category: "Cloud & Infrastructure",
    kind: "service",
    eyebrow: "Cloud & Infrastructure",
    summary:
      "Build adaptable infrastructure and reliable delivery workflows that support stable, evolving digital products.",
    overview:
      "Dependable software needs dependable infrastructure behind it. QuickOps helps teams design cloud environments, automate CI/CD pipelines, strengthen security postures, and establish clear monitoring so releases stay calm and predictable as traffic grows.",
    scopeHeading: "Cloud & DevOps capabilities",
    scopeItems: [
      {
        title: "Cloud architecture & provisioning",
        description:
          "Design resilient, cost-aware environments using infrastructure as code for repeatable setups.",
      },
      {
        title: "CI/CD & release automation",
        description:
          "Automate builds, tests, preview environments, and safe production deployments.",
      },
      {
        title: "Observability, logging & alerting",
        description:
          "Give engineering teams clear insight into uptime, latency, errors, and resource utilisation.",
      },
      {
        title: "Security hardening & backups",
        description:
          "Implement least-privilege access, secrets management, automated backups, and recovery drills.",
      },
    ],
    deliverables: [
      "Infrastructure-as-code templates for staging and production environments",
      "Automated CI/CD build, test, and deployment pipelines",
      "Centralised logging, health checks, and incident alerting",
      "Backup, disaster-recovery, and access-control configuration",
      "Cloud operations handbook and cost-visibility baseline",
    ],
    deliveryApproach: [
      {
        stage: "Discover",
        detail: "Audit current hosting, deployment friction, reliability risks, and cloud spend.",
      },
      {
        stage: "Design",
        detail: "Architect repeatable environments, network boundaries, and release workflows.",
      },
      {
        stage: "Build",
        detail: "Codify infrastructure, automate pipelines, and validate failover behaviour.",
      },
      {
        stage: "Evolve",
        detail: "Continuously tune performance, security patches, and scaling policies.",
      },
    ],
    engagement: {
      model: "Project-based cloud setup or ongoing DevOps partnership",
      cadence: "Structured infrastructure sprints with zero-downtime rollout planning",
      team: "Cloud infrastructure engineer and DevOps specialist",
      summary:
        "Built for teams moving off manual deployments, preparing for growth, or improving production reliability.",
    },
    relatedSlugs: ["support-maintenance", "product-modernisation", "system-integrations"],
    cta: {
      heading: "Make every release predictable and resilient.",
      description:
        "Share your current hosting setup and delivery challenges. We will design a cleaner cloud and DevOps foundation.",
      primaryLabel: "Discuss Cloud & DevOps",
      emailSubject: "Cloud & DevOps inquiry",
      secondaryLabel: "Schedule an infrastructure call",
    },
    metaTitle: "Cloud & DevOps | QuickOps",
    metaDescription:
      "Build adaptable cloud infrastructure, automated CI/CD pipelines, and reliable delivery workflows with QuickOps.",
    featuredCard: {
      order: 5,
      tone: "mint",
      art: "pipeline",
      description:
        "Build adaptable infrastructure and reliable delivery workflows that support stable, evolving digital products.",
    },
  },
  {
    slug: "system-integrations",
    title: "System integrations",
    category: "Cloud & Infrastructure",
    kind: "service",
    eyebrow: "Cloud & Infrastructure",
    summary:
      "Bridge ERP, CRM, commerce, finance, and custom internal systems so your organisation operates from consistent data.",
    overview:
      "When core business platforms do not share data cleanly, teams spend hours reconciling records across disconnected tools. QuickOps engineers durable system integrations that align data models, handle asynchronous syncing, and keep mission-critical operations consistent.",
    scopeHeading: "System integration scope",
    scopeItems: [
      {
        title: "ERP, CRM & commerce synchronisation",
        description:
          "Keep customers, products, orders, invoices, and inventory aligned across core business platforms.",
      },
      {
        title: "Legacy-to-modern data bridges",
        description:
          "Connect established on-premise or legacy databases with modern cloud applications safely.",
      },
      {
        title: "Data transformation & validation",
        description:
          "Normalise schemas, enforce business rules, and catch malformed records before they spread.",
      },
      {
        title: "Reconciliation & operational visibility",
        description:
          "Provide clear sync logs, health indicators, and recovery controls for operations teams.",
      },
    ],
    deliverables: [
      "System landscape diagram and canonical data-mapping specification",
      "Resilient integration services with queuing and idempotent sync logic",
      "Data validation rules and reconciliation reporting",
      "End-to-end integration test suite and staging validation",
      "Operational monitoring and exception-handling documentation",
    ],
    deliveryApproach: [
      {
        stage: "Discover",
        detail: "Map source-of-truth systems, sync frequency needs, and data conflicts.",
      },
      {
        stage: "Design",
        detail: "Architect decoupled sync patterns, schema mappings, and failure isolation.",
      },
      {
        stage: "Build",
        detail: "Implement, verify with production-like datasets, and roll out incrementally.",
      },
      {
        stage: "Evolve",
        detail: "Adapt integrations cleanly as your organisation adds or replaces platforms.",
      },
    ],
    engagement: {
      model: "Project-based integration or long-term technology partnership",
      cadence: "Phased cutovers by data domain to protect business continuity",
      team: "Solution architect and backend integration engineers",
      summary:
        "Ideal for growing enterprises unifying ERP, storefront, warehouse, and reporting platforms.",
    },
    relatedSlugs: ["api-integrations", "cloud-devops", "custom-software"],
    cta: {
      heading: "Bring your core business systems into alignment.",
      description:
        "Tell us which platforms need to share data reliably and we will map out a clean integration architecture.",
      primaryLabel: "Discuss system integrations",
      emailSubject: "System integrations inquiry",
      secondaryLabel: "Schedule a systems review",
    },
    metaTitle: "System Integrations | QuickOps",
    metaDescription:
      "Bridge ERP, CRM, commerce, and internal applications so your organisation operates from consistent, reliable data.",
  },
  {
    slug: "support-maintenance",
    title: "Support & maintenance",
    category: "Cloud & Infrastructure",
    kind: "service",
    eyebrow: "Cloud & Infrastructure",
    summary:
      "Protect uptime, security, and product momentum with structured ongoing engineering care and proactive improvements.",
    overview:
      "Launching a digital product is only the beginning. QuickOps provides dependable post-launch support, dependency and security updates, performance monitoring, and continuous enhancements so your software stays healthy and aligned with evolving business needs.",
    scopeHeading: "Ongoing care & maintenance scope",
    scopeItems: [
      {
        title: "Proactive updates & security patching",
        description:
          "Keep frameworks, libraries, and cloud dependencies current to reduce security and compatibility risks.",
      },
      {
        title: "Incident triage & bug resolution",
        description:
          "Diagnose production issues quickly with structured root-cause analysis and regression tests.",
      },
      {
        title: "Performance & uptime monitoring",
        description:
          "Track application health, slow queries, and infrastructure capacity before users feel impact.",
      },
      {
        title: "Continuous incremental improvements",
        description:
          "Deliver small feature enhancements, UX refinements, and technical debt cleanup each month.",
      },
    ],
    deliverables: [
      "Structured support workflow with clear communication channels",
      "Scheduled dependency, security, and infrastructure maintenance",
      "Uptime, error-tracking, and performance health reviews",
      "Prioritised backlog for ongoing bug fixes and minor enhancements",
      "Monthly maintenance summary and technical recommendations",
    ],
    deliveryApproach: [
      {
        stage: "Discover",
        detail: "Onboard onto your repositories, hosting, monitoring, and known pain points.",
      },
      {
        stage: "Design",
        detail: "Establish triage priorities, release cadence, and maintenance checklists.",
      },
      {
        stage: "Build",
        detail: "Resolve issues, ship patches, and add automated safeguards against regressions.",
      },
      {
        stage: "Evolve",
        detail: "Continuously improve stability, speed, and product capabilities over time.",
      },
    ],
    engagement: {
      model: "Technology partnership or dedicated monthly support capacity",
      cadence: "Predictable maintenance cycles with transparent reporting",
      team: "Assigned full-stack and cloud engineers familiar with your codebase",
      summary:
        "Designed for businesses that want reliable long-term engineering stewardship after launch or after taking over an existing codebase.",
    },
    relatedSlugs: ["cloud-devops", "product-modernisation", "custom-software"],
    cta: {
      heading: "Keep your digital products stable, secure, and moving forward.",
      description:
        "Share your current stack and support requirements. We will tailor a practical ongoing maintenance plan.",
      primaryLabel: "Discuss support & maintenance",
      emailSubject: "Support & maintenance inquiry",
      secondaryLabel: "Schedule a support call",
    },
    metaTitle: "Support & Maintenance | QuickOps",
    metaDescription:
      "Protect uptime, security, and product momentum with structured ongoing software support and maintenance from QuickOps.",
  },
  {
    slug: "ecommerce",
    title: "E-commerce",
    category: "Industries",
    kind: "industry",
    eyebrow: "Industry vertical · E-commerce",
    summary:
      "Digital commerce engineering for retail and B2B brands scaling storefronts, omnichannel inventory, and customer retention.",
    overview:
      "Retail and D2C teams operate on thin margins where slow pages, broken inventory syncs, or clunky checkouts directly cost revenue. QuickOps partners with e-commerce leaders to build fast storefronts, connect ERP and fulfilment operations, and automate back-office workflows.",
    scopeHeading: "Sector challenges we help solve",
    scopeItems: [
      {
        title: "Conversion friction on mobile & desktop",
        description:
          "Streamline search, product discovery, variant selection, and checkout speed for higher-intent journeys.",
      },
      {
        title: "Multi-channel inventory & order accuracy",
        description:
          "Synchronise stock, pricing, and fulfilment status across online stores, marketplaces, and warehouses.",
      },
      {
        title: "Rigid templates limiting brand growth",
        description:
          "Move to flexible custom or headless storefronts that support rich merchandising and B2B buying rules.",
      },
      {
        title: "Manual post-purchase operations",
        description:
          "Automate invoicing, shipping updates, returns workflows, and customer notifications.",
      },
    ],
    deliverables: [
      "High-performance customer storefront and merchandising templates",
      "Unified inventory, order, and ERP/CRM integration layer",
      "Streamlined checkout with regional payment and shipping providers",
      "Automated order status, invoicing, and returns workflows",
      "Ongoing performance optimisation and seasonal readiness support",
    ],
    deliveryApproach: [
      {
        stage: "Discover",
        detail: "Audit storefront performance, checkout drop-offs, and back-office bottlenecks.",
      },
      {
        stage: "Design",
        detail: "Craft clear merchandising flows and mobile-first shopping journeys.",
      },
      {
        stage: "Build",
        detail: "Engineer storefront, commerce APIs, and fulfilment integrations.",
      },
      {
        stage: "Evolve",
        detail: "Support continuous conversion improvements, new catalogues, and peak traffic.",
      },
    ],
    engagement: {
      model: "Project-based commerce build or ongoing technology partnership",
      cadence: "Iterative releases timed around merchandising and seasonal calendars",
      team: "Commerce engineers, UI/UX designer, and systems integration specialist",
      summary:
        "Tailored for D2C brands, multi-brand retailers, and wholesale B2B commerce teams modernising their digital stack.",
    },
    relatedSlugs: ["ecommerce-development", "system-integrations", "process-automation"],
    cta: {
      heading: "Scale your e-commerce operations with fewer bottlenecks.",
      description:
        "Share your storefront goals and back-office challenges. We will help you build a faster, more connected commerce stack.",
      primaryLabel: "Discuss your e-commerce roadmap",
      emailSubject: "E-commerce industry inquiry",
      secondaryLabel: "Schedule a consultation",
    },
    metaTitle: "E-commerce Industry Solutions | QuickOps",
    metaDescription:
      "Digital commerce engineering for retail and B2B brands scaling storefronts, omnichannel inventory, and fulfilment automation.",
  },
  {
    slug: "hospitality",
    title: "Hospitality",
    category: "Industries",
    kind: "industry",
    eyebrow: "Industry vertical · Hospitality",
    summary:
      "Connected booking, guest experience, and property operations software for hotels, resorts, and hospitality groups.",
    overview:
      "Hospitality teams juggle direct booking conversion, guest expectations, and multi-property operational coordination every day. QuickOps builds intuitive digital guest experiences, direct-booking platforms, and back-office integrations that connect PMS, CRM, and payment systems seamlessly.",
    scopeHeading: "Hospitality challenges we address",
    scopeItems: [
      {
        title: "Direct booking & mobile guest journeys",
        description:
          "Create frictionless room discovery, package selection, and direct booking flows that reduce reliance on intermediaries.",
      },
      {
        title: "Disconnected property & guest systems",
        description:
          "Integrate PMS, channel managers, payment gateways, and CRM platforms so staff work from accurate guest records.",
      },
      {
        title: "Pre-arrival & on-property self-service",
        description:
          "Deliver mobile-friendly itineraries, requests, dining bookings, and digital concierge touchpoints.",
      },
      {
        title: "Multi-property operational visibility",
        description:
          "Build internal dashboards and automated reporting for occupancy, requests, and service coordination.",
      },
    ],
    deliverables: [
      "Responsive direct-booking web experience and property showcase",
      "Guest portal or mobile companion workflow for stays and requests",
      "Integrations with PMS, channel management, and payment providers",
      "Operations dashboard and automated guest communication workflows",
      "Reliable cloud hosting and ongoing seasonal maintenance",
    ],
    deliveryApproach: [
      {
        stage: "Discover",
        detail: "Map guest booking touchpoints alongside front-desk and back-office workflows.",
      },
      {
        stage: "Design",
        detail: "Design calm, hospitality-grade interfaces for guests and property teams.",
      },
      {
        stage: "Build",
        detail: "Develop web/mobile experiences and connect core hospitality platforms.",
      },
      {
        stage: "Evolve",
        detail: "Refine guest journeys and add property capabilities without disrupting operations.",
      },
    ],
    engagement: {
      model: "Project-based platform delivery or long-term digital partnership",
      cadence: "Phased rollouts aligned with property launch and seasonal schedules",
      team: "Product designer, web/mobile engineers, and integration specialist",
      summary:
        "Built for boutique hotels, resort groups, and hospitality operators modernising guest booking and internal operations.",
    },
    relatedSlugs: ["web-mobile-applications", "system-integrations", "ui-ux-product-design"],
    cta: {
      heading: "Elevate your digital guest experience and operations.",
      description:
        "Tell us about your properties and guest technology goals. We will outline a practical path to modern hospitality software.",
      primaryLabel: "Discuss hospitality solutions",
      emailSubject: "Hospitality industry inquiry",
      secondaryLabel: "Schedule a consultation",
    },
    metaTitle: "Hospitality Industry Solutions | QuickOps",
    metaDescription:
      "Connected booking, guest experience, and property operations software for hotels, resorts, and hospitality groups.",
  },
  {
    slug: "jewellery",
    title: "Jewellery",
    category: "Industries",
    kind: "industry",
    eyebrow: "Industry vertical · Jewellery",
    summary:
      "Precision digital catalogues, customisation workflows, and omnichannel commerce for fine jewellery brands and wholesalers.",
    overview:
      "Jewellery commerce combines high-consideration buying with intricate product specifications—metal purity, stone grading, sizing, custom orders, and fluctuating pricing. QuickOps engineers refined digital showrooms, B2B ordering portals, and inventory integrations built for jewellery businesses.",
    scopeHeading: "Jewellery sector challenges we solve",
    scopeItems: [
      {
        title: "Complex attribute & pricing logic",
        description:
          "Model carat, clarity, cut, metal type, sizing, and dynamic pricing rules cleanly across retail and wholesale catalogues.",
      },
      {
        title: "High-trust digital showrooms",
        description:
          "Present craftsmanship with high-resolution media, certification details, and appointment or consultation booking.",
      },
      {
        title: "B2B wholesale & custom order portals",
        description:
          "Give trade buyers private catalogue access, customisation requests, quote tracking, and order status visibility.",
      },
      {
        title: "Inventory & ERP synchronisation",
        description:
          "Keep serialized pieces, showroom stock, and manufacturing statuses accurate across channels.",
      },
    ],
    deliverables: [
      "Refined D2C storefront or private B2B wholesale ordering portal",
      "Structured jewellery catalogue engine with rich filtering and variants",
      "Appointment booking, custom inquiry, and quote-management workflows",
      "ERP, inventory, and pricing feed integrations",
      "High-performance media delivery and responsive mobile design",
    ],
    deliveryApproach: [
      {
        stage: "Discover",
        detail: "Understand your catalogue taxonomy, pricing rules, and buyer journey.",
      },
      {
        stage: "Design",
        detail: "Craft an elevated visual experience that builds buyer confidence.",
      },
      {
        stage: "Build",
        detail: "Engineer catalogue, commerce, and back-office inventory integrations.",
      },
      {
        stage: "Evolve",
        detail: "Support new collections, trade channels, and operational automation.",
      },
    ],
    engagement: {
      model: "Project-based storefront/portal build or ongoing technology partnership",
      cadence: "Structured milestones with catalogue and staging reviews",
      team: "UI/UX designer, commerce engineers, and backend integration specialist",
      summary:
        "Tailored for fine jewellery retailers, heritage brands, and B2B manufacturers scaling digital sales and operations.",
    },
    relatedSlugs: ["ecommerce-development", "custom-software", "ui-ux-product-design"],
    cta: {
      heading: "Bring your jewellery catalogue and trade workflows online.",
      description:
        "Share your retail or B2B requirements and we will design a digital experience that reflects your craftsmanship.",
      primaryLabel: "Discuss jewellery solutions",
      emailSubject: "Jewellery industry inquiry",
      secondaryLabel: "Schedule a consultation",
    },
    metaTitle: "Jewellery Industry Solutions | QuickOps",
    metaDescription:
      "Precision digital catalogues, customisation workflows, and omnichannel commerce for fine jewellery brands and wholesalers.",
  },
  {
    slug: "furniture",
    title: "Furniture",
    category: "Industries",
    kind: "industry",
    eyebrow: "Industry vertical · Furniture",
    summary:
      "Configurable product catalogues, trade portals, and order-to-delivery workflows for furniture brands and manufacturers.",
    overview:
      "Selling furniture online and through trade channels involves made-to-order configurations, fabric and finish variants, lead times, and white-glove logistics. QuickOps builds clear product discovery, configurator-ready storefronts, and backend order workflows tailored to furniture businesses.",
    scopeHeading: "Furniture sector challenges we solve",
    scopeItems: [
      {
        title: "Multi-variant & finish configuration",
        description:
          "Help shoppers and interior designers select dimensions, materials, upholstery, and finishes without confusion.",
      },
      {
        title: "Trade & interior designer portals",
        description:
          "Support trade accounts with project boards, quote requests, tier pricing, and sample ordering.",
      },
      {
        title: "Made-to-order & delivery tracking",
        description:
          "Communicate lead times clearly and synchronise production milestones with customer delivery scheduling.",
      },
      {
        title: "Showroom-to-online alignment",
        description:
          "Connect in-store sales tools, warehouse inventory, and online catalogues into a single operational view.",
      },
    ],
    deliverables: [
      "Responsive storefront with rich variant and finish selection",
      "Trade buyer portal for quotes, specs, and project ordering",
      "Order, lead-time, and logistics integration layer",
      "Structured product data architecture for large catalogues",
      "Ongoing storefront optimisation and catalogue tooling",
    ],
    deliveryApproach: [
      {
        stage: "Discover",
        detail: "Map product variants, trade workflows, and fulfilment constraints.",
      },
      {
        stage: "Design",
        detail: "Design clean product pages, swatch selectors, and quote flows.",
      },
      {
        stage: "Build",
        detail: "Implement storefront, trade portal, and ERP/logistics integrations.",
      },
      {
        stage: "Evolve",
        detail: "Expand configurability and automate post-order customer updates.",
      },
    ],
    engagement: {
      model: "Project-based commerce platform or dedicated engineering team",
      cadence: "Two-week sprints with interactive catalogue and checkout demos",
      team: "Product designer, frontend/commerce engineers, and backend architect",
      summary:
        "Built for furniture retailers, D2C home brands, and B2B manufacturers modernising digital merchandising and fulfilment.",
    },
    relatedSlugs: ["ecommerce-development", "web-mobile-applications", "process-automation"],
    cta: {
      heading: "Simplify how customers configure and order furniture.",
      description:
        "Tell us about your catalogue complexity and trade channels. We will outline a practical digital architecture.",
      primaryLabel: "Discuss furniture solutions",
      emailSubject: "Furniture industry inquiry",
      secondaryLabel: "Schedule a consultation",
    },
    metaTitle: "Furniture Industry Solutions | QuickOps",
    metaDescription:
      "Configurable product catalogues, trade portals, and order-to-delivery workflows for furniture brands and manufacturers.",
  },
  {
    slug: "real-estate",
    title: "Real estate",
    category: "Industries",
    kind: "industry",
    eyebrow: "Industry vertical · Real estate",
    summary:
      "Property discovery platforms, lead workflows, and operational dashboards for real estate developers, brokerages, and proptech teams.",
    overview:
      "Property buyers and agents expect fast search, rich listing details, and responsive follow-up across devices. QuickOps designs and engineers real estate discovery platforms, client portals, CRM-connected lead workflows, and internal operations dashboards built for clarity and scale.",
    scopeHeading: "Real estate challenges we address",
    scopeItems: [
      {
        title: "Property search & saved-home experiences",
        description:
          "Deliver fast filtering, rich property detail views, saved lists, and guided tour scheduling across devices.",
      },
      {
        title: "Lead capture & CRM automation",
        description:
          "Route buyer inquiries, tour bookings, and agent follow-ups automatically into your CRM without dropped leads.",
      },
      {
        title: "Developer & portfolio dashboards",
        description:
          "Give teams real-time visibility into inventory availability, inquiries, milestones, and client documentation.",
      },
      {
        title: "Listing feed & third-party integrations",
        description:
          "Synchronise property listings, maps, financing calculators, and external portals reliably.",
      },
    ],
    deliverables: [
      "Responsive property discovery web and/or mobile platform",
      "Listing management, search filtering, and tour-booking workflows",
      "CRM, lead-routing, and notification automation",
      "Internal portfolio or operations analytics dashboard",
      "Scalable cloud infrastructure and ongoing product support",
    ],
    deliveryApproach: [
      {
        stage: "Discover",
        detail: "Align on buyer journeys, listing data sources, and sales-team workflows.",
      },
      {
        stage: "Design",
        detail: "Design intuitive search, map/detail views, and tour-scheduling interfaces.",
      },
      {
        stage: "Build",
        detail: "Engineer the discovery platform, backend APIs, and CRM integrations.",
      },
      {
        stage: "Evolve",
        detail: "Add new project launches, analytics, and buyer self-service tools.",
      },
    ],
    engagement: {
      model: "Project-based platform build or dedicated proptech team",
      cadence: "Two-week delivery sprints with live staging previews",
      team: "Product designer, full-stack engineers, and integration specialist",
      summary:
        "Ideal for real estate developers, agencies, and proptech businesses building modern property search and client platforms.",
    },
    relatedSlugs: ["web-mobile-applications", "custom-software", "api-integrations"],
    cta: {
      heading: "Build property experiences that convert interest into tours.",
      description:
        "Share your listing workflow or proptech roadmap and we will propose a focused engineering plan.",
      primaryLabel: "Discuss real estate solutions",
      emailSubject: "Real estate industry inquiry",
      secondaryLabel: "Schedule a consultation",
    },
    metaTitle: "Real Estate Industry Solutions | QuickOps",
    metaDescription:
      "Property discovery platforms, CRM-connected lead workflows, and operational dashboards for real estate and proptech teams.",
  },
] as const;

const SERVICE_MAP: ReadonlyMap<string, ServiceCatalogEntry> = new Map(
  SERVICE_CATALOG.map((entry) => [entry.slug, entry]),
);

export const FOOTER_SERVICE_COLUMNS: readonly FooterServiceColumn[] = [
  {
    title: "Software Engineering",
    links: [
      { label: "Custom software", slug: "custom-software" },
      { label: "Web & mobile applications", slug: "web-mobile-applications" },
      { label: "E-commerce development", slug: "ecommerce-development" },
      { label: "Product modernisation", slug: "product-modernisation" },
    ],
  },
  {
    title: "AI & Automation",
    links: [
      { label: "AI solutions", slug: "ai-solutions" },
      { label: "Process automation", slug: "process-automation" },
      { label: "API integrations", slug: "api-integrations" },
    ],
  },
  {
    title: "Cloud & Infrastructure",
    links: [
      { label: "Cloud & DevOps", slug: "cloud-devops" },
      { label: "System integrations", slug: "system-integrations" },
      { label: "Support & maintenance", slug: "support-maintenance" },
    ],
  },
  {
    title: "Industries",
    links: [
      { label: "E-commerce", slug: "ecommerce" },
      { label: "Hospitality", slug: "hospitality" },
      { label: "Jewellery", slug: "jewellery" },
      { label: "Furniture", slug: "furniture" },
      { label: "Real estate", slug: "real-estate" },
    ],
  },
] as const;

export const FOOTER_COMPANY_LINKS: readonly FooterCompanyLink[] = [
  { label: "About QuickOps", href: "/#about" },
  { label: "Our projects", href: "/#work" },
  { label: "How we work", href: "/#process" },
  { label: "FAQs", href: "/#faq" },
  { label: "Contact us", href: "#contact" },
] as const;

export function getServiceHref(slug: ServiceSlug): `/services/${ServiceSlug}` {
  return `/services/${slug}`;
}

export function getServiceBySlug(slug: string): ServiceCatalogEntry | undefined {
  return SERVICE_MAP.get(slug);
}

export function getAllServiceSlugs(): ServiceSlug[] {
  return SERVICE_CATALOG.map((entry) => entry.slug);
}

export function getRelatedServices(entry: ServiceCatalogEntry): ServiceCatalogEntry[] {
  return entry.relatedSlugs
    .map((slug) => SERVICE_MAP.get(slug))
    .filter((item): item is ServiceCatalogEntry => item !== undefined);
}

export type FeaturedServiceEntry = ServiceCatalogEntry & {
  readonly featuredCard: FeaturedServiceCardMeta;
};

export function getFeaturedServices(): FeaturedServiceEntry[] {
  return SERVICE_CATALOG.filter(
    (entry): entry is FeaturedServiceEntry => entry.featuredCard !== undefined,
  ).sort((a, b) => a.featuredCard.order - b.featuredCard.order);
}

export function getServiceMailtoHref(entry: ServiceCatalogEntry): string {
  return `mailto:${QUICKOPS_EMAIL}?subject=${encodeURIComponent(entry.cta.emailSubject)}`;
}
