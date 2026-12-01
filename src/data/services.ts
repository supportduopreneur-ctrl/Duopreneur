export type ServiceIconKey =
  | "globe"
  | "layers"
  | "smartphone"
  | "shopping-bag"
  | "cpu"
  | "pen-tool"
  | "server"
  | "sparkles"
  | "cloud"
  | "database"
  | "shield-check"
  | "trending-up";

export interface ServiceItem {
  slug: string;
  code: string;
  title: string;
  shortTitle: string;
  featuredOnHome: boolean;
  icon: ServiceIconKey;
  tagline: string;
  shortDescription: string;
  detailedExplanation: string[];
  capabilities: string[];
  businessBenefits: string[];
  technologies: string[];
  useCases: string[];
  relatedProjectSlugs: string[];
}

export const servicesData: ServiceItem[] = [
  {
    slug: "website-development",
    code: "01",
    title: "Custom Website Development",
    shortTitle: "Website Development",
    featuredOnHome: true,
    icon: "globe",
    tagline: "Fast, accessible, search-ready web experiences built from first principles.",
    shortDescription:
      "Bespoke marketing sites, product launches, and corporate web platforms engineered for speed, clarity, and conversion.",
    detailedExplanation: [
      "Your website is often the first engineering impression a prospective customer or investor has of your business. Rather than shipping bloated templates, we architect custom sites with semantic markup, strict Core Web Vitals budgets, and clear editorial hierarchy.",
      "Every page is built with clean component abstractions, structured metadata for search engines, and maintainable content models so your team can update copy, case studies, and landing pages without developer bottlenecks.",
    ],
    capabilities: [
      "Responsive editorial & marketing architecture",
      "Technical SEO & structured JSON-LD",
      "Accessibility-first WCAG 2.1 AA engineering",
      "CMS & modular content modeling",
    ],
    businessBenefits: [
      "Faster page loads on desktop and mobile networks",
      "Distinctive brand positioning that avoids template fatigue",
      "Cleaner search indexing and higher organic discoverability",
      "Maintainable codebase ready for future product expansion",
    ],
    technologies: ["Next.js", "React.js", "TypeScript", "Tailwind CSS"],
    useCases: [
      "B2B & SaaS marketing websites",
      "Product launch & waitlist hubs",
      "Company rebrands & editorial platforms",
      "High-converting service landing pages",
    ],
    relatedProjectSlugs: ["meridian-logistics-portal", "atelier-commerce-engine"],
  },
  {
    slug: "web-application-development",
    code: "02",
    title: "Full-Stack Web Application Development",
    shortTitle: "Web Application Development",
    featuredOnHome: true,
    icon: "layers",
    tagline: "Interactive, data-intensive web platforms engineered for real operational workflows.",
    shortDescription:
      "End-to-end web applications featuring role-based access, real-time dashboards, and resilient API architectures.",
    detailedExplanation: [
      "Modern businesses run on browser-based software—from customer portals and internal operations consoles to multi-tenant SaaS products. We design and engineer full-stack web applications that stay responsive under heavy state and data loads.",
      "We pair strongly typed TypeScript interfaces across frontend and backend with disciplined database schemas, clean REST APIs, and automated quality checks.",
    ],
    capabilities: [
      "Multi-role authentication & permissions",
      "Interactive dashboards & workflow engines",
      "Server-side rendering & edge-ready routing",
      "End-to-end TypeScript validation",
    ],
    businessBenefits: [
      "Streamlined internal operations and customer self-service",
      "Lower defect rates through shared validation schemas",
      "Architecture designed to scale with growing user concurrency",
      "Clear separation of UI, domain logic, and persistence",
    ],
    technologies: ["Next.js", "React.js", "TypeScript", "Node.js", "PostgreSQL"],
    useCases: [
      "Customer & partner self-service portals",
      "Operations & analytics control planes",
      "Booking, scheduling, and resource systems",
      "B2B SaaS workspaces",
    ],
    relatedProjectSlugs: ["meridian-logistics-portal", "hospital-dops-surgery-management"],
  },
  {
    slug: "mobile-app-development",
    code: "03",
    title: "Mobile Application Development",
    shortTitle: "Mobile App Development",
    featuredOnHome: true,
    icon: "smartphone",
    tagline: "Focused, responsive mobile products designed for everyday reliability.",
    shortDescription:
      "Cross-platform and mobile-first applications engineered for smooth gestures, offline resilience, and clean API sync.",
    detailedExplanation: [
      "Mobile users expect immediate responsiveness, intuitive thumb-friendly navigation, and reliable behavior even on spotty cellular connections. We build mobile experiences grounded in native interaction ergonomics and disciplined API synchronization.",
      "From consumer companions to field-service apps connected to your central backend, we handle architecture, UI/UX flows, push notifications, and release readiness.",
    ],
    capabilities: [
      "iOS & Android cross-platform architecture",
      "Offline-tolerant data caching & sync",
      "Secure token auth & biometric-ready flows",
      "App store release preparation & telemetry",
    ],
    businessBenefits: [
      "Unified product delivery across mobile platforms",
      "Consistent backend APIs shared with your web platform",
      "Higher retention through fast, predictable interactions",
      "Reduced maintenance overhead compared to fragmented codebases",
    ],
    technologies: ["TypeScript", "React.js", "REST APIs", "Node.js", "PostgreSQL"],
    useCases: [
      "On-demand service & booking apps",
      "Field operations & delivery companions",
      "Customer loyalty & membership apps",
      "Startup MVP mobile launches",
    ],
    relatedProjectSlugs: ["meridian-logistics-portal"],
  },
  {
    slug: "ecommerce-development",
    code: "04",
    title: "E-commerce Development",
    shortTitle: "E-commerce Development",
    featuredOnHome: true,
    icon: "shopping-bag",
    tagline: "Conversion-focused storefronts and custom commerce infrastructure.",
    shortDescription:
      "Fast storefronts, custom checkout flows, inventory sync, and payment integrations engineered for modern retail.",
    detailedExplanation: [
      "Off-the-shelf themes often break down once your catalog grows, pricing rules get nuanced, or page speed slips on mobile. We engineer custom e-commerce storefronts and headless commerce backends tailored to your buying journey.",
      "Every storefront prioritizes clean product discovery, frictionless cart and checkout state, reliable payment webhook handling, and structured product schema for search.",
    ],
    capabilities: [
      "Custom storefront UI & instant filtering",
      "Secure payment & webhook orchestration",
      "Inventory, order, and fulfillment sync",
      "Structured product SEO & fast media loading",
    ],
    businessBenefits: [
      "Lower checkout friction across mobile devices",
      "Flexible merchandising without rigid theme constraints",
      "Reliable inventory and order state synchronization",
      "Clear analytics hooks for conversion tracking",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
    useCases: [
      "Direct-to-consumer (D2C) brand flagships",
      "B2B wholesale ordering portals",
      "Multi-category curated marketplaces",
      "Subscription & digital product storefronts",
    ],
    relatedProjectSlugs: ["atelier-commerce-engine"],
  },
  {
    slug: "custom-software-development",
    code: "05",
    title: "Custom Software Development",
    shortTitle: "Custom Software Development",
    featuredOnHome: true,
    icon: "cpu",
    tagline: "Purpose-built software when off-the-shelf tools hold your business back.",
    shortDescription:
      "Tailored business systems, workflow automation, and bespoke tools designed around your exact domain rules.",
    detailedExplanation: [
      "Spreadsheets and disconnected SaaS tools create operational bottlenecks as your business matures. We build custom software that models your exact workflows, approvals, and reporting requirements without forcing compromises.",
      "Our engineering approach emphasizes clean domain boundaries, thorough validation, auditability, and long-term maintainability so your internal team owns a reliable asset.",
    ],
    capabilities: [
      "Bespoke domain modeling & workflow engines",
      "Legacy system modernization & data migration",
      "Role-based audit logs & reporting",
      "Automated background jobs & integrations",
    ],
    businessBenefits: [
      "Eliminates manual copy-paste errors across tools",
      "Adapts directly to your competitive business processes",
      "Full ownership with zero per-seat vendor lock-in",
      "Modular architecture that evolves with your company",
    ],
    technologies: ["TypeScript", "Node.js", "Express.js", "PostgreSQL", "Docker"],
    useCases: [
      "Internal ERP & resource planning tools",
      "Client onboarding & compliance pipelines",
      "Automated invoicing & quoting systems",
      "Custom industry-specific operations platforms",
    ],
    relatedProjectSlugs: ["meridian-logistics-portal", "hospital-dops-surgery-management"],
  },
  {
    slug: "ui-ux-design",
    code: "06",
    title: "UI/UX Design",
    shortTitle: "UI/UX Design",
    featuredOnHome: true,
    icon: "pen-tool",
    tagline: "Editorial clarity, systematic design tokens, and frictionless user journeys.",
    shortDescription:
      "Research-backed user flows, wireframes, interactive prototypes, and scalable design systems built for engineering handoff.",
    detailedExplanation: [
      "Great software feels obvious in hindsight. Before writing application code, we map user journeys, information architecture, edge cases, and interactive states so every screen serves a clear purpose.",
      "We build design systems rooted in real CSS tokens, typography scales, contrast standards, and responsive grids—ensuring design and production code stay in lockstep.",
    ],
    capabilities: [
      "Information architecture & user flow mapping",
      "Wireframing & interactive prototyping",
      "Design systems & component token libraries",
      "Usability & accessibility audits",
    ],
    businessBenefits: [
      "Fewer expensive rework cycles during engineering",
      "Consistent visual language across every product surface",
      "Higher user confidence and task completion rates",
      "Accessible contrast, keyboard focus, and mobile ergonomics",
    ],
    technologies: ["Tailwind CSS", "Next.js", "React.js", "TypeScript"],
    useCases: [
      "0-to-1 SaaS product design",
      "Web application UX modernization",
      "Multi-brand design system foundations",
      "Conversion-focused marketing & checkout redesigns",
    ],
    relatedProjectSlugs: ["atelier-commerce-engine", "hospital-dops-surgery-management"],
  },
  {
    slug: "backend-api-development",
    code: "07",
    title: "Backend & API Development",
    shortTitle: "Backend & API Development",
    featuredOnHome: true,
    icon: "server",
    tagline: "Resilient APIs, clean data contracts, and dependable third-party integrations.",
    shortDescription:
      "Secure REST APIs, authentication systems, payment & webhook pipelines, and scalable server infrastructure.",
    detailedExplanation: [
      "A clean user interface means little without a dependable backend underneath. We engineer Node.js and Express.js services backed by PostgreSQL, MongoDB, MySQL, or Supabase with strict request validation, rate limiting, and predictable error contracts.",
      "Whether you need a fresh API layer for web and mobile clients or reliable integration with payment, CRM, email, and logistics providers, we build backends that are observable and straightforward to maintain.",
    ],
    capabilities: [
      "REST API architecture & OpenAPI-style contracts",
      "Authentication, sessions, and access control",
      "Third-party API, payment & webhook integration",
      "Input validation, rate limiting & security hardening",
    ],
    businessBenefits: [
      "Consistent, well-documented endpoints for all client apps",
      "Stronger protection against malformed payloads and abuse",
      "Reliable synchronization with external business services",
      "Containerized deployments ready for cloud environments",
    ],
    technologies: ["Node.js", "Express.js", "REST APIs", "PostgreSQL", "Docker"],
    useCases: [
      "Unified API backends for web & mobile apps",
      "Payment gateway & billing integrations",
      "CRM, ERP, and webhook orchestration",
      "High-integrity data ingestion pipelines",
    ],
    relatedProjectSlugs: ["meridian-logistics-portal", "synthdesk-ai-knowledge"],
  },
  {
    slug: "ai-solutions",
    code: "08",
    title: "AI-Powered Solutions",
    shortTitle: "AI Solutions",
    featuredOnHome: true,
    icon: "sparkles",
    tagline: "Practical AI workflows grounded in your data, guardrails, and measurable utility.",
    shortDescription:
      "Document search, workflow copilots, structured extraction, and custom LLM integrations built for real production use.",
    detailedExplanation: [
      "AI creates value when it solves a concrete bottleneck—like triaging support requests, searching internal documentation, or summarizing operational records—not when bolted on as a novelty.",
      "We integrate LLM APIs with retrieval pipelines, strict schema outputs, human-in-the-loop review states, and cost/latency controls so your AI features remain accurate, auditable, and safe.",
    ],
    capabilities: [
      "Knowledge retrieval & semantic search workflows",
      "Structured data extraction & classification",
      "Context-aware workflow & support copilots",
      "Prompt guardrails, fallbacks & usage logging",
    ],
    businessBenefits: [
      "Faster retrieval across internal docs and knowledge bases",
      "Reduced manual triage and repetitive data entry",
      "Predictable JSON outputs integrated into existing UI",
      "Clear cost visibility and model-agnostic architecture",
    ],
    technologies: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Supabase"],
    useCases: [
      "Internal knowledge & SOP assistants",
      "Automated document & ticket classification",
      "Guided customer onboarding copilots",
      "Intelligent search across product catalogs",
    ],
    relatedProjectSlugs: ["synthdesk-ai-knowledge"],
  },
  {
    slug: "saas-product-development",
    code: "09",
    title: "SaaS Product Development",
    shortTitle: "SaaS Development",
    featuredOnHome: false,
    icon: "cloud",
    tagline: "From validated MVP to multi-tenant SaaS architecture ready to grow.",
    shortDescription:
      "Multi-tenant workspaces, subscription billing hooks, onboarding flows, and scalable product foundations for founders.",
    detailedExplanation: [
      "Launching a SaaS product requires balancing speed to market with architectural discipline. Over-engineering delays validation; under-engineering creates painful rewrites once paying customers arrive.",
      "We help founders ship focused v1 products with clean multi-tenant data isolation, role management, billing readiness, and telemetry—setting a durable foundation for rapid iteration.",
    ],
    capabilities: [
      "Multi-tenant workspace & team permissions",
      "Subscription billing & plan entitlement logic",
      "Self-serve onboarding & workspace setup",
      "Modular codebase ready for iterative releases",
    ],
    businessBenefits: [
      "Faster path from concept to usable customer product",
      "Clean data isolation and predictable tenant scaling",
      "Built-in instrumentation for activation tracking",
      "Maintainable engineering handoff or ongoing partnership",
    ],
    technologies: ["Next.js", "React.js", "TypeScript", "PostgreSQL", "Supabase"],
    useCases: [
      "B2B SaaS MVPs & v1 launches",
      "Internal tools commercialized into SaaS",
      "Team collaboration & reporting platforms",
    ],
    relatedProjectSlugs: ["hospital-dops-surgery-management"],
  },
  {
    slug: "database-system-integration",
    code: "10",
    title: "Database Design & System Integration",
    shortTitle: "Database & Integration",
    featuredOnHome: false,
    icon: "database",
    tagline: "Clean relational and document schemas paired with reliable cross-system sync.",
    shortDescription:
      "Schema modeling, query optimization, migrations, and unified integrations across PostgreSQL, MongoDB, MySQL, and Supabase.",
    detailedExplanation: [
      "Data integrity issues compound quietly until they stall product velocity. We design normalized schemas, indexing strategies, and clean migration paths across PostgreSQL, MongoDB, MySQL, and Supabase.",
      "We also connect fragmented tools—accounting, CRM, inventory, authentication, and notification services—into cohesive, fault-tolerant pipelines.",
    ],
    capabilities: [
      "Relational & document data modeling",
      "Safe schema migrations & indexing review",
      "Cross-platform API & webhook synchronization",
      "Idempotent sync jobs & error recovery",
    ],
    businessBenefits: [
      "Predictable query performance as datasets expand",
      "Single source of truth across disconnected tools",
      "Cleaner auditability and reduced data drift",
    ],
    technologies: ["PostgreSQL", "MongoDB", "MySQL", "Supabase", "Node.js"],
    useCases: [
      "Multi-source operational data consolidation",
      "Database refactoring & performance tuning",
      "CRM/ERP and payment platform syncing",
    ],
    relatedProjectSlugs: ["meridian-logistics-portal"],
  },
  {
    slug: "maintenance-technical-support",
    code: "11",
    title: "Website Maintenance & Technical Support",
    shortTitle: "Maintenance & Support",
    featuredOnHome: false,
    icon: "shield-check",
    tagline: "Ongoing stewardship, dependency hygiene, security updates, and feature iteration.",
    shortDescription:
      "Proactive monitoring, framework & dependency updates, bug resolution, and steady post-launch engineering support.",
    detailedExplanation: [
      "Shipping v1 is the beginning of a digital product's lifecycle, not the finish line. Frameworks evolve, browser behaviors shift, and business priorities expand.",
      "We provide structured maintenance retainers covering security patches, dependency upgrades, performance checks, CI/CD reliability, and incremental feature enhancements.",
    ],
    capabilities: [
      "Dependency & security patch management",
      "Uptime, error, and Core Web Vitals checks",
      "CI/CD pipeline & deployment stewardship",
      "Iterative feature enhancements & refactoring",
    ],
    businessBenefits: [
      "Reduced operational risk and downtime exposure",
      "Predictable ongoing engineering capacity",
      "Continuity from engineers who understand your stack",
    ],
    technologies: ["GitHub", "CI/CD", "Docker", "Cloud Services", "Next.js"],
    useCases: [
      "Post-launch product stewardship",
      "Taking over & stabilizing existing codebases",
      "Monthly security, backup, and performance care",
    ],
    relatedProjectSlugs: ["hospital-dops-surgery-management"],
  },
  {
    slug: "seo-digital-growth",
    code: "12",
    title: "SEO & Digital Growth Engineering",
    shortTitle: "SEO & Digital Growth",
    featuredOnHome: false,
    icon: "trending-up",
    tagline: "Technical search architecture, semantic structure, and clean conversion instrumentation.",
    shortDescription:
      "Technical SEO audits, schema markup, Core Web Vitals optimization, and privacy-respecting analytics instrumentation.",
    detailedExplanation: [
      "Sustainable organic growth starts with sound technical fundamentals: crawlable URLs, canonical discipline, fast rendering, semantic headings, and clean structured data.",
      "We pair technical SEO engineering with privacy-conscious conversion tracking (GA4 & Search Console readiness) so you can measure what actually drives qualified enquiries.",
    ],
    capabilities: [
      "Technical SEO architecture & canonicals",
      "JSON-LD structured data & dynamic sitemaps",
      "Core Web Vitals & asset optimization",
      "Consent-aware GA4 & conversion event setup",
    ],
    businessBenefits: [
      "Stronger technical foundation for organic search visibility",
      "Accurate attribution for form & project enquiries",
      "Faster landing page experiences across mobile traffic",
    ],
    technologies: ["Next.js", "Tailwind CSS", "TypeScript", "Cloud Services"],
    useCases: [
      "Pre-launch technical SEO readiness",
      "Site migration without ranking loss",
      "Conversion funnel & analytics instrumentation",
    ],
    relatedProjectSlugs: ["atelier-commerce-engine"],
  },
];

export const homeServices = servicesData.filter((s) => s.featuredOnHome);

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return servicesData.find((s) => s.slug === slug);
}
