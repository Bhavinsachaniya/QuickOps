export type ServiceCategoryKey =
  | "software-engineering"
  | "ai-automation"
  | "cloud-infrastructure"
  | "industries"
  | "strategy-design";

export type ServiceTone = "peach" | "sky" | "lavender" | "cobalt" | "mint" | "amber";

export type ServiceArt = "strategy" | "design" | "code" | "responsive" | "pipeline" | "workflow";

export interface ServiceItem {
  slug: string;
  title: string;
  navLabel: string;
  category: ServiceCategoryKey;
  categoryLabel: string;
  summary: string;
  overview: string;
  deliverables: readonly string[];
  capabilities: readonly string[];
  outcomes: readonly string[];
  engagementFit: string;
  featuredOnHome?: {
    title: string;
    description: string;
    tone: ServiceTone;
    art: ServiceArt;
    order: number;
  };
}

export interface ServiceGroup {
  key: ServiceCategoryKey;
  title: string;
  description: string;
  items: readonly ServiceItem[];
}

export const servicesCatalog: readonly ServiceItem[] = [
  // Software Engineering
  {
    slug: "custom-software",
    title: "Custom software development",
    navLabel: "Custom software",
    category: "software-engineering",
    categoryLabel: "Software Engineering",
    summary:
      "Build reliable, scalable software tailored to your workflows, technical requirements and business objectives.",
    overview:
      "We architect and engineer bespoke business platforms, internal tools, and customer-facing products designed around your exact operational workflows. Every codebase is structured for long-term maintainability, automated testing, and predictable iteration.",
    deliverables: [
      "Domain architecture & technical specification",
      "Full-stack application engineering & API design",
      "Automated test suites and CI/CD delivery pipelines",
      "Documentation and internal team handover",
    ],
    capabilities: [
      "TypeScript, React, Next.js & Node.js",
      "Relational & distributed data modelling",
      "Role-based access control & audit logging",
      "Performance profiling & scalability planning",
    ],
    outcomes: [
      "Eliminate manual spreadsheet workflows with purpose-built software",
      "Own a clean, modular codebase that internal teams can extend",
      "Ship predictable releases with lower defect rates",
    ],
    engagementFit:
      "Ideal for organisations replacing fragmented tools or launching a core proprietary platform.",
    featuredOnHome: {
      title: "Custom software development",
      description:
        "Build reliable, scalable software tailored to your workflows, technical requirements and business objectives.",
      tone: "lavender",
      art: "code",
      order: 3,
    },
  },
  {
    slug: "web-and-mobile-applications",
    title: "Web & mobile applications",
    navLabel: "Web & mobile applications",
    category: "software-engineering",
    categoryLabel: "Software Engineering",
    summary:
      "Deliver responsive digital products that provide consistent experiences across browsers, devices and platforms.",
    overview:
      "From high-traffic web applications to cross-platform mobile experiences, we design and build fast, accessible interfaces backed by resilient APIs. We focus on responsive ergonomics, offline resilience, and smooth cross-device continuity.",
    deliverables: [
      "Responsive web applications & progressive web apps",
      "Cross-platform mobile apps with shared domain logic",
      "Component libraries and design-system integration",
      "Core Web Vitals & accessibility optimisation",
    ],
    capabilities: [
      "Next.js App Router & React architectures",
      "Cross-platform mobile engineering",
      "WCAG 2.2 AA accessibility compliance",
      "Real-time state sync & edge caching",
    ],
    outcomes: [
      "Consistent user experience across desktop, tablet, and mobile",
      "Faster page loads and higher engagement conversion",
      "Reduced maintenance overhead through shared UI primitives",
    ],
    engagementFit:
      "Built for product teams launching customer portals, SaaS apps, or multi-device consumer experiences.",
    featuredOnHome: {
      title: "Web & mobile applications",
      description:
        "Deliver responsive digital products that provide consistent experiences across browsers, devices and platforms.",
      tone: "cobalt",
      art: "responsive",
      order: 4,
    },
  },
  {
    slug: "e-commerce-development",
    title: "E-commerce development",
    navLabel: "E-commerce development",
    category: "software-engineering",
    categoryLabel: "Software Engineering",
    summary:
      "Engineer high-converting storefronts, custom checkout flows, and omnichannel commerce back-offices.",
    overview:
      "We build fast, reliable commerce experiences that connect merchandising, inventory, payments, and fulfilment. Whether launching a composable storefront or extending an existing commerce engine, we optimise for conversion speed and operational clarity.",
    deliverables: [
      "Custom storefronts and catalog discovery experiences",
      "Payment gateway, tax, and shipping integrations",
      "Inventory, ERP, and order-management synchronisation",
      "Conversion funnel instrumentation & SEO architecture",
    ],
    capabilities: [
      "Headless & composable commerce architecture",
      "High-volume catalog filtering & search",
      "Multi-currency and multi-region localisation",
      "Checkout reliability & fraud-check integration",
    ],
    outcomes: [
      "Higher checkout completion with sub-second storefront interactions",
      "Real-time inventory accuracy across warehouses and channels",
      "Flexible merchandising without engineering bottlenecks",
    ],
    engagementFit:
      "Suited for retail brands, B2B distributors, and marketplaces scaling online revenue.",
  },
  {
    slug: "product-modernisation",
    title: "Product modernisation",
    navLabel: "Product modernisation",
    category: "software-engineering",
    categoryLabel: "Software Engineering",
    summary:
      "Upgrade legacy platforms, untangle technical debt, and migrate critical systems without disrupting operations.",
    overview:
      "Legacy software slows down product teams and increases operational risk. We run structured architecture audits and execute phased strangler-fig migrations so you can modernise UI, APIs, and infrastructure while keeping business operations live.",
    deliverables: [
      "Architecture & codebase health assessment",
      "Phased migration roadmap with zero-downtime cutovers",
      "UI refresh & modular frontend re-architecture",
      "Legacy database & API decoupling",
    ],
    capabilities: [
      "Incremental legacy-to-modern migration patterns",
      "Automated regression testing harnesses",
      "Dependency & security vulnerability remediation",
      "Performance bottleneck analysis",
    ],
    outcomes: [
      "Restore feature delivery velocity for engineering teams",
      "Reduce unplanned downtime and infrastructure spend",
      "Deliver a modern, accessible UX on proven domain logic",
    ],
    engagementFit:
      "Designed for established businesses outgrowing aging monoliths or unsupported frameworks.",
  },

  // AI & Automation
  {
    slug: "ai-solutions",
    title: "AI solutions",
    navLabel: "AI solutions",
    category: "ai-automation",
    categoryLabel: "AI & Automation",
    summary:
      "Integrate practical AI copilots, semantic search, and intelligent document workflows with measurable ROI.",
    overview:
      "We help businesses move beyond prototypes to dependable AI features embedded directly into existing products and operations. Every solution is grounded in clear evaluation metrics, data governance, and human-in-the-loop controls.",
    deliverables: [
      "AI feasibility assessment & use-case prioritisation",
      "Retrieval-augmented knowledge assistants & semantic search",
      "Document extraction, classification, and summarisation pipelines",
      "Evaluation benchmarks, guardrails, and cost monitoring",
    ],
    capabilities: [
      "LLM orchestration & structured tool calling",
      "Vector indexing & hybrid search retrieval",
      "Prompt evaluation & regression testing",
      "Privacy-conscious data handling & access boundaries",
    ],
    outcomes: [
      "Cut manual triage and research hours across support and ops teams",
      "Surface accurate answers from internal knowledge bases in seconds",
      "Maintain predictable latency, quality, and token budgets",
    ],
    engagementFit:
      "Best for teams ready to embed reliable AI workflows into customer or internal products.",
  },
  {
    slug: "process-automation",
    title: "Process automation",
    navLabel: "Process automation",
    category: "ai-automation",
    categoryLabel: "AI & Automation",
    summary:
      "Automate repetitive operational handoffs, approvals, and reporting pipelines across departments.",
    overview:
      "Manual data re-entry and brittle spreadsheets drain team capacity. We map your end-to-end operational processes and build resilient, observable automations that keep CRM, finance, operations, and customer notifications in sync.",
    deliverables: [
      "Operational workflow audit & bottleneck mapping",
      "Event-driven automation services & scheduled jobs",
      "Approval workflows, alerts, and exception dashboards",
      "Retry logic, idempotency, and audit trail logging",
    ],
    capabilities: [
      "Webhook & queue-based workflow orchestration",
      "Automated invoicing, onboarding, and compliance reporting",
      "Cross-platform data reconciliation",
      "Failure alerting & dead-letter recovery",
    ],
    outcomes: [
      "Reclaim hours of repetitive administrative work each week",
      "Eliminate copy-paste errors across finance and operations",
      "Gain real-time visibility into operational queues and SLAs",
    ],
    engagementFit:
      "Tailored for scaling operations teams handling growing order, client, or back-office volume.",
  },
  {
    slug: "api-integrations",
    title: "API integrations",
    navLabel: "API integrations",
    category: "ai-automation",
    categoryLabel: "AI & Automation",
    summary:
      "Connect your tools, data and workflows through seamless integrations and efficient automation.",
    overview:
      "Modern businesses rely on dozens of specialised SaaS tools. We design clean API layers, webhook processors, and bidirectional connectors that unify your payments, CRM, ERP, analytics, and third-party partner ecosystems.",
    deliverables: [
      "REST & GraphQL API design and OpenAPI contracts",
      "Third-party SaaS, payment, and ERP connectors",
      "Webhook ingestion, rate-limiting, and sync monitoring",
      "Partner developer documentation & SDKs",
    ],
    capabilities: [
      "Contract-first API architecture",
      "OAuth2, HMAC signing & secure credential management",
      "Fault-tolerant sync queues & backoff strategies",
      "Data schema transformation & validation",
    ],
    outcomes: [
      "Single source of truth across disconnected SaaS platforms",
      "Faster onboarding for external partners and integrations",
      "Resilient sync pipelines that recover gracefully from upstream outages",
    ],
    engagementFit:
      "Essential for businesses connecting core products with payments, logistics, CRM, or partner APIs.",
    featuredOnHome: {
      title: "APIs & automation",
      description:
        "Connect your tools, data and workflows through seamless integrations and efficient automation.",
      tone: "amber",
      art: "workflow",
      order: 6,
    },
  },

  // Cloud & Infrastructure
  {
    slug: "cloud-and-devops",
    title: "Cloud & DevOps",
    navLabel: "Cloud & DevOps",
    category: "cloud-infrastructure",
    categoryLabel: "Cloud & Infrastructure",
    summary:
      "Build adaptable infrastructure and reliable delivery workflows that support stable, evolving digital products.",
    overview:
      "We design reproducible cloud infrastructure, automated deployment pipelines, and observability stacks so your engineering teams can ship confidently every day without infrastructure firefighting.",
    deliverables: [
      "Cloud architecture & Infrastructure-as-Code templates",
      "Automated CI/CD pipelines with preview environments",
      "Centralised logging, metrics, and uptime alerting",
      "Security hardening, backups, and disaster recovery plans",
    ],
    capabilities: [
      "AWS, GCP & containerised workloads",
      "Terraform / IaC & zero-downtime deployments",
      "Observability, tracing, and SLO dashboards",
      "Cloud cost optimisation & right-sizing",
    ],
    outcomes: [
      "Faster, safer production releases with automated rollbacks",
      "High availability backed by proactive monitoring",
      "Transparent and optimised monthly cloud expenditure",
    ],
    engagementFit:
      "Ideal for teams scaling production traffic or standardising release reliability.",
    featuredOnHome: {
      title: "Cloud & DevOps",
      description:
        "Build adaptable infrastructure and reliable delivery workflows that support stable, evolving digital products.",
      tone: "mint",
      art: "pipeline",
      order: 5,
    },
  },
  {
    slug: "system-integrations",
    title: "System integrations",
    navLabel: "System integrations",
    category: "cloud-infrastructure",
    categoryLabel: "Cloud & Infrastructure",
    summary:
      "Unify enterprise databases, ERP platforms, and distributed services into a cohesive operational backbone.",
    overview:
      "When acquisitions, regional offices, or legacy tools create data silos, we architect reliable integration hubs and middleware layers that keep records synchronised and governance intact across your entire enterprise estate.",
    deliverables: [
      "Enterprise integration architecture & data flow mapping",
      "Middleware services and event-driven synchronisation",
      "Master data reconciliation & validation rules",
      "End-to-end integration observability & runbooks",
    ],
    capabilities: [
      "ERP, warehouse, and accounting system connectivity",
      "Message queues & event streaming",
      "Legacy protocol adapters & batch ETL",
      "Data integrity checks & audit compliance",
    ],
    outcomes: [
      "Accurate cross-system reporting without manual reconciliation",
      "Reduced operational friction between front-office and back-office teams",
      "Scalable foundation for adding future business tools",
    ],
    engagementFit:
      "Built for multi-system enterprises eliminating data silos across departments.",
  },
  {
    slug: "support-and-maintenance",
    title: "Support & maintenance",
    navLabel: "Support & maintenance",
    category: "cloud-infrastructure",
    categoryLabel: "Cloud & Infrastructure",
    summary:
      "Protect uptime, security, and product momentum with structured SLA-backed engineering support.",
    overview:
      "Launching a product is only the beginning. Our support and maintenance teams provide proactive dependency updates, security patching, performance tuning, and continuous enhancements so your platform stays fast and dependable.",
    deliverables: [
      "Proactive uptime monitoring & incident response",
      "Scheduled framework, dependency, and security upgrades",
      "Performance tuning & database health maintenance",
      "Monthly engineering retainer for iterative enhancements",
    ],
    capabilities: [
      "Defined response SLAs & escalation runbooks",
      "Automated vulnerability scanning & patching",
      "Regression testing & release verification",
      "Quarterly technical health reviews",
    ],
    outcomes: [
      "Peace of mind with predictable ongoing product reliability",
      "Zero backlog of neglected security updates or broken dependencies",
      "Continuous small improvements that keep users satisfied",
    ],
    engagementFit:
      "Ideal for organisations seeking a dependable long-term engineering partner after launch.",
  },

  // Strategy & Design (Featured on Homepage)
  {
    slug: "product-strategy-and-consulting",
    title: "Product strategy & consulting",
    navLabel: "Product strategy & consulting",
    category: "strategy-design",
    categoryLabel: "Strategy & Design",
    summary:
      "Define the right product direction through research, business understanding and a clear technology roadmap.",
    overview:
      "Before writing a single line of code, we align stakeholders on user needs, technical feasibility, and commercial priorities. Our discovery sprints turn complex ambitions into a sequenced, de-risked delivery roadmap.",
    deliverables: [
      "Stakeholder & user discovery synthesis",
      "Product scope, prioritisation, and release roadmap",
      "Technical architecture & build-vs-buy advisory",
      "Effort estimates and phased investment plan",
    ],
    capabilities: [
      "Product discovery & domain modelling",
      "System architecture advisory",
      "MVP scoping & roadmap governance",
      "Technical due diligence",
    ],
    outcomes: [
      "Clear alignment between leadership, product, and engineering",
      "Reduced delivery risk before committing full build budgets",
      "Actionable roadmap tied directly to business KPIs",
    ],
    engagementFit:
      "Best for founders and enterprise leaders planning a new initiative or major platform pivot.",
    featuredOnHome: {
      title: "Product strategy & consulting",
      description:
        "Define the right product direction through research, business understanding and a clear technology roadmap.",
      tone: "peach",
      art: "strategy",
      order: 1,
    },
  },
  {
    slug: "ui-ux-and-product-design",
    title: "UI/UX & product design",
    navLabel: "UI/UX & product design",
    category: "strategy-design",
    categoryLabel: "Strategy & Design",
    summary:
      "Create intuitive, accessible digital experiences that connect user needs with business objectives.",
    overview:
      "We craft crisp, functional digital interfaces backed by reusable design systems. Every screen is designed in close collaboration with our engineers so prototypes translate faithfully into fast, accessible production code.",
    deliverables: [
      "Information architecture & end-to-end user flows",
      "Interactive prototypes & usability validation",
      "Tokenised design systems & component specifications",
      "Accessible responsive layouts for web and mobile",
    ],
    capabilities: [
      "Complex workflow & dashboard UX",
      "Design tokens & multi-brand systems",
      "WCAG 2.2 accessibility & keyboard ergonomics",
      "Design-to-engineering handoff",
    ],
    outcomes: [
      "Higher user adoption with lower onboarding friction",
      "Faster frontend development via reusable UI patterns",
      "Cohesive visual quality across every customer touchpoint",
    ],
    engagementFit:
      "Suited for teams launching new products or elevating the usability of existing workflows.",
    featuredOnHome: {
      title: "UI/UX & product design",
      description:
        "Create intuitive, accessible digital experiences that connect user needs with business objectives.",
      tone: "sky",
      art: "design",
      order: 2,
    },
  },

  // Industries
  {
    slug: "e-commerce",
    title: "E-commerce industry solutions",
    navLabel: "E-commerce",
    category: "industries",
    categoryLabel: "Industries",
    summary:
      "Digital storefronts, omnichannel inventory platforms, and automated fulfilment for modern retail brands.",
    overview:
      "We partner with direct-to-consumer and B2B commerce businesses to build fast storefronts, connect ERP and warehouse systems, and unlock operational visibility across orders, returns, and merchandising.",
    deliverables: [
      "High-speed custom storefronts & search discovery",
      "Omnichannel inventory and order management portals",
      "Automated fulfilment, shipping, and returns workflows",
      "Customer loyalty and analytics dashboards",
    ],
    capabilities: [
      "Composable commerce engineering",
      "Catalog & pricing automation",
      "Payment and logistics integrations",
      "Conversion & Core Web Vitals optimisation",
    ],
    outcomes: [
      "Faster browsing and higher mobile checkout conversion",
      "Unified stock visibility across online and physical channels",
      "Lower manual order-processing overhead during peak seasons",
    ],
    engagementFit:
      "Designed for scaling D2C brands, multi-brand retailers, and B2B commerce operators.",
  },
  {
    slug: "hospitality",
    title: "Hospitality technology solutions",
    navLabel: "Hospitality",
    category: "industries",
    categoryLabel: "Industries",
    summary:
      "Booking engines, guest experience apps, and host operations platforms built for hospitality teams.",
    overview:
      "From boutique hotel groups to short-term rental platforms, we engineer booking flows, channel integrations, and property operations dashboards that help hospitality teams deliver seamless stays at scale.",
    deliverables: [
      "Direct booking platforms & availability calendars",
      "Host and property management operations dashboards",
      "Channel manager, PMS, and payment integrations",
      "Automated guest messaging & check-in workflows",
    ],
    capabilities: [
      "Real-time pricing & availability synchronisation",
      "Multi-property scheduling & housekeeping workflows",
      "Mobile-first guest portals",
      "High-reliability reservation pipelines",
    ],
    outcomes: [
      "Increase direct bookings with frictionless reservation UX",
      "Automate repetitive guest communication and turnovers",
      "Give operations teams real-time visibility across every property",
    ],
    engagementFit:
      "Ideal for hospitality operators, travel startups, and property management platforms.",
  },
  {
    slug: "jewellery",
    title: "Jewellery & luxury commerce solutions",
    navLabel: "Jewellery",
    category: "industries",
    categoryLabel: "Industries",
    summary:
      "Bespoke digital showcases, live metal-rate pricing engines, and inventory portals for jewellery houses.",
    overview:
      "Jewellery retail demands refined visual presentation alongside complex SKU attributes, purity certificates, and dynamic pricing. We build tailored storefronts and B2B wholesale portals crafted specifically for jewellery manufacturers and retailers.",
    deliverables: [
      "High-resolution luxury storefronts & custom ring/product builders",
      "Dynamic gold, diamond, and making-charge pricing engines",
      "B2B wholesale ordering & certification management portals",
      "ERP, hallmarking, and insured-shipping integrations",
    ],
    capabilities: [
      "Complex variant & carat/clarity attribute filtering",
      "Live bullion rate calculation workflows",
      "High-trust visual merchandising & appointment booking",
      "Secure B2B dealer portals",
    ],
    outcomes: [
      "Elevate brand perception with editorial-grade product discovery",
      "Automate complex SKU pricing updates across thousands of pieces",
      "Streamline wholesale orders and bespoke customer inquiries",
    ],
    engagementFit:
      "Built for jewellery brands, diamond wholesalers, and multi-store luxury retailers.",
  },
  {
    slug: "furniture",
    title: "Furniture & homeware digital solutions",
    navLabel: "Furniture",
    category: "industries",
    categoryLabel: "Industries",
    summary:
      "Configurable product catalogs, trade portals, and white-glove logistics tracking for furniture brands.",
    overview:
      "Selling furniture online involves custom finishes, dimensions, lead times, and scheduled delivery. We engineer rich catalog experiences, trade buyer portals, and supply-chain integrations tailored to furniture and interior brands.",
    deliverables: [
      "Configurable finish, fabric, and dimension selectors",
      "Trade & interior-designer ordering portals",
      "Made-to-order lead-time and delivery scheduling workflows",
      "Warehouse, supplier, and showroom inventory sync",
    ],
    capabilities: [
      "Multi-variant product configuration UI",
      "Quote-to-order B2B workflows",
      "Visual swatch and room-collection merchandising",
      "Scheduled freight & delivery notifications",
    ],
    outcomes: [
      "Help buyers configure complex products with confidence",
      "Reduce return rates through clear specs and delivery expectations",
      "Empower interior designers and trade partners with self-serve ordering",
    ],
    engagementFit:
      "Suited for furniture manufacturers, D2C homeware brands, and trade showrooms.",
  },
  {
    slug: "real-estate",
    title: "Real estate & proptech solutions",
    navLabel: "Real estate",
    category: "industries",
    categoryLabel: "Industries",
    summary:
      "Property discovery platforms, interactive map search, and broker CRM workflows for modern proptech.",
    overview:
      "We build intuitive property discovery experiences, saved-home portals, guided tour scheduling, and back-office brokerage tools that connect buyers, tenants, and agents seamlessly across devices.",
    deliverables: [
      "Property search platforms with map & multi-criteria filters",
      "Saved properties, comparison tools, and guided tour booking",
      "Agent & brokerage CRM and listing management portals",
      "Mortgage calculator and financing partner integrations",
    ],
    capabilities: [
      "Geospatial search & high-volume listing indexing",
      "MLS / property feed ingestion pipelines",
      "Lead routing & automated tour scheduling",
      "Responsive web and mobile buyer portals",
    ],
    outcomes: [
      "Accelerate buyer discovery from search to booked property tour",
      "Equip brokers with structured lead tracking and listing workflows",
      "Deliver fast, media-rich property pages across all devices",
    ],
    engagementFit:
      "Designed for residential brokerages, commercial real estate groups, and proptech startups.",
  },
];

export const homepageServices = servicesCatalog
  .filter((service): service is ServiceItem & { featuredOnHome: NonNullable<ServiceItem["featuredOnHome"]> } =>
    Boolean(service.featuredOnHome),
  )
  .sort((a, b) => a.featuredOnHome.order - b.featuredOnHome.order);

const categoryDescriptions: Record<ServiceCategoryKey, { title: string; description: string }> = {
  "software-engineering": {
    title: "Software Engineering",
    description:
      "End-to-end engineering for custom platforms, web and mobile products, commerce engines, and legacy modernisation.",
  },
  "ai-automation": {
    title: "AI & Automation",
    description:
      "Practical AI workflows, operational automation, and contract-first API integrations that remove manual bottlenecks.",
  },
  "cloud-infrastructure": {
    title: "Cloud & Infrastructure",
    description:
      "Resilient cloud foundations, enterprise system integrations, and SLA-backed support for production reliability.",
  },
  industries: {
    title: "Industries",
    description:
      "Domain-tailored digital products and integrations informed by deep operational experience across key sectors.",
  },
  "strategy-design": {
    title: "Strategy & Design",
    description:
      "Product discovery, architecture roadmaps, and accessible UI/UX systems that align teams before build begins.",
  },
};

const groupOrder: readonly ServiceCategoryKey[] = [
  "software-engineering",
  "ai-automation",
  "cloud-infrastructure",
  "industries",
  "strategy-design",
];

export const serviceGroups: readonly ServiceGroup[] = groupOrder.map((key) => ({
  key,
  title: categoryDescriptions[key].title,
  description: categoryDescriptions[key].description,
  items: servicesCatalog.filter((item) => item.category === key),
}));

export const serviceMegaMenuGroups: readonly ServiceGroup[] = serviceGroups.filter(
  (group) => group.key !== "strategy-design",
);

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return servicesCatalog.find((service) => service.slug === slug);
}
