export interface WalkthroughFrame {
  timestamp: string;
  screenTitle: string;
  routePath: string;
  highlightLabel: string;
  caption: string;
  metricsRow: { label: string; value: string }[];
  rows: { title: string; status: string; tag: string }[];
}

export interface CaseStudy {
  slug: string;
  isDemoSample: true;
  sampleLabel: string;
  title: string;
  category: "Web Application" | "E-commerce" | "SaaS Product" | "AI Solution";
  year: string;
  shortDescription: string;
  technologies: string[];
  accentColor: "lime" | "blue";
  /** Drop a real .mp4 or .webm screen recording in /public/demos/ and set path here */
  videoUrl?: string;
  posterImage?: string;
  liveDemoUrl?: string;
  repositoryUrl?: string;
  walkthroughFrames: WalkthroughFrame[];
  overview: string;
  clientProblem: string;
  ourSolution: string;
  developmentApproach: string[];
  keyFeatures: string[];
  architectureHighlights: {
    label: string;
    detail: string;
  }[];
  outcomes: string[];
}

export const portfolioProjects: CaseStudy[] = [
  {
    slug: "meridian-logistics-portal",
    isDemoSample: true,
    sampleLabel: "Sample Case Study (Demo Architecture)",
    title: "Meridian Dispatch & Fleet Portal",
    category: "Web Application",
    year: "Demo Concept",
    shortDescription:
      "A unified B2B dispatch and shipment visibility platform designed to replace fragmented spreadsheet workflows with real-time operational clarity.",
    technologies: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS"],
    accentColor: "lime",
    walkthroughFrames: [
      {
        timestamp: "00:00",
        screenTitle: "Active Dispatch Board",
        routePath: "/portal/dispatch",
        highlightLabel: "Live Load Queue",
        caption: "Dispatchers inspect active routes, exceptions, and unassigned loads from one keyboard-navigable ledger.",
        metricsRow: [
          { label: "Module", value: "Dispatch Ledger" },
          { label: "Access", value: "Role-Scoped" },
          { label: "Sync", value: "Webhook + REST" },
        ],
        rows: [
          { title: "Shipment #MR-408 — Corridor North", status: "In Transit", tag: "Verified POD" },
          { title: "Shipment #MR-412 — Hub Transfer", status: "Awaiting Dock", tag: "Priority" },
          { title: "Shipment #MR-419 — Regional Drop", status: "Scheduled", tag: "On Schedule" },
        ],
      },
      {
        timestamp: "00:12",
        screenTitle: "Milestone & POD Verification",
        routePath: "/portal/shipments/MR-408",
        highlightLabel: "Audit Timeline",
        caption: "Clicking any row opens a split-pane checkpoint timeline with immutable status logs and document verification.",
        metricsRow: [
          { label: "Checkpoints", value: "Immutable Log" },
          { label: "Documents", value: "Signed URLs" },
          { label: "Notifications", value: "Client Ready" },
        ],
        rows: [
          { title: "Gate Check-In Logged", status: "Complete", tag: "Timestamped" },
          { title: "Bill of Lading Uploaded", status: "Verified", tag: "PDF / Hash" },
          { title: "Client Portal Webhook", status: "Delivered", tag: "200 OK" },
        ],
      },
      {
        timestamp: "00:24",
        screenTitle: "Client Self-Service View",
        routePath: "/client/tracking",
        highlightLabel: "External Portal",
        caption: "Client account teams view live milestone progress and download compliance records without emailing ops.",
        metricsRow: [
          { label: "Visibility", value: "Tenant Isolated" },
          { label: "Exports", value: "CSV & PDF" },
          { label: "Mobile", value: "Responsive" },
        ],
        rows: [
          { title: "Active Consignments Overview", status: "Live", tag: "Filtered" },
          { title: "Exception Escalation Thread", status: "Resolved", tag: "Audited" },
          { title: "Monthly Delivery Archive", status: "Ready", tag: "Download" },
        ],
      },
    ],
    overview:
      "This sample case study illustrates how our team architects operations-heavy B2B web applications. It models a multi-role logistics workspace connecting dispatchers, warehouse coordinators, and client account managers in a single browser interface.",
    clientProblem:
      "Regional logistics operators frequently rely on disconnected email threads, spreadsheets, and legacy desktop tools to track loads, verify proof-of-delivery documents, and update customers—leading to status blind spots and manual reconciliation.",
    ourSolution:
      "We designed a role-based web portal with a unified shipment ledger, milestone timeline tracking, automated status notifications, and filtered exception queues so dispatch teams can resolve delays proactively.",
    developmentApproach: [
      "Mapped dispatcher and client workflows before defining data states.",
      "Modeled normalized PostgreSQL tables for shipments, checkpoints, and audit events.",
      "Built REST API endpoints with strict Zod schema validation and role guards.",
      "Engineered keyboard-accessible data tables and high-contrast status indicators.",
    ],
    keyFeatures: [
      "Role-based views for dispatchers, drivers, and client portals",
      "Filterable shipment ledger with milestone history",
      "Document upload & verification state tracking",
      "Automated webhook-ready status updates",
    ],
    architectureHighlights: [
      { label: "Data Integrity", detail: "Immutable checkpoint log paired with relational shipment state." },
      { label: "UI Pattern", detail: "Split-pane inspection drawer avoiding full-page context loss." },
      { label: "API Layer", detail: "Typed Node.js REST handlers with idempotent status transitions." },
    ],
    outcomes: [
      "Demonstrates end-to-end architecture for B2B operational portals.",
      "Eliminates multi-tool status duplication in the modeled workflow.",
      "Ready to adapt with real client telemetry and ERP integrations.",
    ],
  },
  {
    slug: "atelier-commerce-engine",
    isDemoSample: true,
    sampleLabel: "Sample Case Study (Demo Architecture)",
    title: "Atelier Modular Commerce Storefront",
    category: "E-commerce",
    year: "Demo Concept",
    shortDescription:
      "An editorial direct-to-consumer storefront engineered for rapid catalog filtering, clean variant selection, and mobile-first checkout clarity.",
    technologies: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    accentColor: "blue",
    walkthroughFrames: [
      {
        timestamp: "00:00",
        screenTitle: "URL-Synced Catalog Grid",
        routePath: "/shop/collections",
        highlightLabel: "Instant Filtering",
        caption: "Shoppers filter by material, category, and availability with shareable URL parameters and SSR speed.",
        metricsRow: [
          { label: "Rendering", value: "SSR + Streaming" },
          { label: "Filters", value: "URL-Synced" },
          { label: "SEO", value: "Product JSON-LD" },
        ],
        rows: [
          { title: "Modular Desk System — Matte Ink", status: "In Stock", tag: "3 Variants" },
          { title: "Acoustic Panel Kit — Charcoal", status: "In Stock", tag: "Ships 48h" },
          { title: "Cable Channel Rail — Anodized", status: "Low Stock", tag: "Bundle Ready" },
        ],
      },
      {
        timestamp: "00:10",
        screenTitle: "Accessible Variant Configurator",
        routePath: "/shop/modular-desk",
        highlightLabel: "Zero Layout Shift",
        caption: "Size, finish, and live stock availability update cleanly with keyboard-accessible radio groups.",
        metricsRow: [
          { label: "Selection", value: "Keyboard Safe" },
          { label: "Pricing", value: "Server Verified" },
          { label: "Images", value: "Responsive Src" },
        ],
        rows: [
          { title: "Finish: Brushed Slate", status: "Selected", tag: "SKU-AT-102" },
          { title: "Width: 160cm Studio", status: "Available", tag: "+Add-on" },
          { title: "Slide-Over Bag State", status: "Synced", tag: "Persistent" },
        ],
      },
      {
        timestamp: "00:22",
        screenTitle: "Streamlined Mobile Checkout",
        routePath: "/checkout",
        highlightLabel: "Idempotent Orders",
        caption: "Single-column checkout with autofill support, server-verified totals, and payment webhook safety.",
        metricsRow: [
          { label: "Validation", value: "Zod + Blur" },
          { label: "Payments", value: "Webhook Guarded" },
          { label: "Touch UI", value: "52px Targets" },
        ],
        rows: [
          { title: "Shipping & Tax Calculation", status: "Verified", tag: "Server Side" },
          { title: "Payment Intent Lock", status: "Idempotent", tag: "Secure" },
          { title: "Order Confirmation Receipt", status: "Dispatched", tag: "Email Hook" },
        ],
      },
    ],
    overview:
      "This sample commerce build showcases how we pair editorial brand storytelling with fast, structured e-commerce engineering. Built to handle multi-variant catalogs without sacrificing mobile responsiveness or search visibility.",
    clientProblem:
      "Generic storefront templates often suffer from heavy client-side scripts, sluggish category filtering, and inconsistent mobile checkout ergonomics that erode buyer trust.",
    ourSolution:
      "We structured a lean, server-rendered storefront with URL-synced catalog filters, optimistic cart state, accessible variant selectors, and clean schema markup for product indexing.",
    developmentApproach: [
      "Prioritized semantic HTML and fast Largest Contentful Paint on product pages.",
      "Built URL-driven filtering so curated views remain shareable and crawlable.",
      "Separated pricing, inventory reservation, and webhook payment confirmation on the server.",
      "Implemented responsive touch targets and clear inline validation throughout checkout.",
    ],
    keyFeatures: [
      "Instant category, attribute, and price-tier filtering",
      "Accessible variant & size selector with stock state awareness",
      "Persistent slide-over bag with server-verified totals",
      "Structured JSON-LD product & breadcrumb metadata",
    ],
    architectureHighlights: [
      { label: "Rendering", detail: "Hybrid SSR product pages with lightweight interactive cart islands." },
      { label: "Search Readiness", detail: "Clean canonical URLs and structured product metadata." },
      { label: "Checkout Safety", detail: "Server-authoritative pricing and idempotent order creation." },
    ],
    outcomes: [
      "Reference blueprint for high-craft D2C and B2B digital storefronts.",
      "Maintains crisp visual hierarchy across mobile and desktop viewports.",
      "Extensible to Stripe, Razorpay, or custom ERP inventory feeds.",
    ],
  },
  {
    slug: "pulseflow-saas-workspace",
    isDemoSample: true,
    sampleLabel: "Sample Case Study (Demo Architecture)",
    title: "PulseFlow Multi-Tenant SaaS Starter",
    category: "SaaS Product",
    year: "Demo Concept",
    shortDescription:
      "A multi-tenant client delivery and project milestone SaaS blueprint with workspace isolation, team permissions, and clean reporting.",
    technologies: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS"],
    accentColor: "lime",
    walkthroughFrames: [
      {
        timestamp: "00:00",
        screenTitle: "Organization Workspace Switcher",
        routePath: "/app/org-alpha",
        highlightLabel: "Tenant Isolation",
        caption: "Every database query is scoped to the active organization ID with strict role-based permission checks.",
        metricsRow: [
          { label: "Tenancy", value: "Row-Scoped" },
          { label: "Auth", value: "Session + RBAC" },
          { label: "Roles", value: "Owner / Member" },
        ],
        rows: [
          { title: "Workspace: Northstar Product Build", status: "Active", tag: "Admin" },
          { title: "Workspace: Client Review Sandbox", status: "Shared", tag: "Viewer" },
          { title: "Team Member Invitations", status: "Tokenized", tag: "Expiring" },
        ],
      },
      {
        timestamp: "00:14",
        screenTitle: "Milestone & Deliverable Tracker",
        routePath: "/app/org-alpha/milestones",
        highlightLabel: "Client Visibility",
        caption: "Teams toggle deliverables between internal drafting and client-visible approval states.",
        metricsRow: [
          { label: "Workflow", value: "Draft -> Review" },
          { label: "Audit", value: "Full History" },
          { label: "Alerts", value: "Transactional" },
        ],
        rows: [
          { title: "Phase 01: Architecture Sign-Off", status: "Approved", tag: "Client Signed" },
          { title: "Phase 02: Core API Endpoints", status: "In Review", tag: "Staging Live" },
          { title: "Phase 03: Production Cutover", status: "Queued", tag: "Checklist" },
        ],
      },
      {
        timestamp: "00:26",
        screenTitle: "Plan Entitlements & Audit Log",
        routePath: "/app/org-alpha/settings",
        highlightLabel: "Billing Ready",
        caption: "Centralized feature gates and immutable security logs ready for SaaS subscription tiers.",
        metricsRow: [
          { label: "Billing", value: "Webhook Sync" },
          { label: "Audit Log", value: "Append-Only" },
          { label: "CI/CD", value: "Containerized" },
        ],
        rows: [
          { title: "Role Updated: Member -> Maintainer", status: "Logged", tag: "Security" },
          { title: "Plan Entitlement Check", status: "Active Tier", tag: "Verified" },
          { title: "API Key Rotation Event", status: "Logged", tag: "Audited" },
        ],
      },
    ],
    overview:
      "This sample SaaS architecture demonstrates our foundation for 0-to-1 software products: clean multi-tenant organization boundaries, member invitations, milestone workflows, and clear billing-ready abstractions.",
    clientProblem:
      "Early-stage SaaS teams often rebuild authentication, team roles, audit logs, and billing entitlements ad hoc—introducing security gaps and slowing down core feature delivery.",
    ourSolution:
      "We assembled a modular SaaS workspace blueprint featuring tenant-scoped queries, role-based permissions, clean dashboard layouts, and structured API boundaries.",
    developmentApproach: [
      "Defined strict workspace/tenant scoping at the database and API middleware layers.",
      "Built predictable onboarding flows with accessible multi-step forms.",
      "Structured reusable UI primitives for tables, modals, and status banners.",
      "Prepared CI/CD and Docker configurations for reproducible deployments.",
    ],
    keyFeatures: [
      "Multi-organization workspaces with role-based access control",
      "Project milestone tracking and client visibility toggles",
      "Audit trail log for critical workspace actions",
      "Subscription tier & feature-gate architecture",
    ],
    architectureHighlights: [
      { label: "Tenancy", detail: "Scoped workspace keys enforced across every server query." },
      { label: "Developer Velocity", detail: "Shared Zod schemas validating UI forms and API payloads." },
      { label: "Maintainability", detail: "Clear domain modules isolated from presentation components." },
    ],
    outcomes: [
      "Blueprint designed to accelerate validated SaaS MVP launches.",
      "Balances rapid v1 delivery with clean multi-tenant security boundaries.",
      "Adaptable to vertical SaaS, agency portals, or internal platforms.",
    ],
  },
  {
    slug: "synthdesk-ai-knowledge",
    isDemoSample: true,
    sampleLabel: "Sample Case Study (Demo Architecture)",
    title: "SynthDesk AI Knowledge & Triage Hub",
    category: "AI Solution",
    year: "Demo Concept",
    shortDescription:
      "A retrieval-backed internal knowledge assistant and ticket triage workflow built with source citations and structured JSON guardrails.",
    technologies: ["Next.js", "TypeScript", "Node.js", "Express.js", "PostgreSQL"],
    accentColor: "blue",
    walkthroughFrames: [
      {
        timestamp: "00:00",
        screenTitle: "Grounded SOP Search",
        routePath: "/hub/search",
        highlightLabel: "Citation-Backed",
        caption: "Queries retrieve verified internal policy chunks first—every generated summary links directly to source sections.",
        metricsRow: [
          { label: "Retrieval", value: "Vector + SQL" },
          { label: "Citations", value: "Mandatory" },
          { label: "Guardrail", value: "Schema Strict" },
        ],
        rows: [
          { title: "Source [1]: Refund Escalation Policy v3", status: "Matched", tag: "Section 4.2" },
          { title: "Source [2]: SLA Response Windows", status: "Matched", tag: "Section 2.1" },
          { title: "Draft Answer Synthesis", status: "Verified", tag: "2 Citations" },
        ],
      },
      {
        timestamp: "00:13",
        screenTitle: "Structured Ticket Triage",
        routePath: "/hub/triage",
        highlightLabel: "JSON Extraction",
        caption: "Incoming requests are classified into typed priority, category, and suggested routing queues.",
        metricsRow: [
          { label: "Output", value: "Zod Validated" },
          { label: "Fallback", value: "Manual Queue" },
          { label: "Logging", value: "Prompt Audit" },
        ],
        rows: [
          { title: "Ticket #891 — Billing Reconciliation", status: "Finance", tag: "High Priority" },
          { title: "Ticket #892 — Webhook Retry Setup", status: "Engineering", tag: "Standard" },
          { title: "Ticket #893 — Account Access Request", status: "Support", tag: "Low Risk" },
        ],
      },
      {
        timestamp: "00:25",
        screenTitle: "Human-in-the-Loop Approval",
        routePath: "/hub/review",
        highlightLabel: "Operator Control",
        caption: "Support leads review, edit, or approve AI-drafted responses before anything reaches a customer.",
        metricsRow: [
          { label: "Safety", value: "Human Approved" },
          { label: "Provider", value: "Model Agnostic" },
          { label: "Audit", value: "Traceable" },
        ],
        rows: [
          { title: "Draft Reply #891 Ready for Review", status: "Pending Sign-Off", tag: "Edit / Send" },
          { title: "Confidence Threshold Check", status: "Passed", tag: "Grounded" },
          { title: "Audit Record Committed", status: "Saved", tag: "PostgreSQL" },
        ],
      },
    ],
    overview:
      "This sample AI engineering concept shows how we integrate language models responsibly into business workflows—grounding every answer in indexed internal documentation and routing uncertain queries to human reviewers.",
    clientProblem:
      "Support and operations teams spend excessive time hunting across scattered SOPs, wikis, and past tickets, while ungrounded chatbots risk hallucinating policy details.",
    ourSolution:
      "We architected a retrieval-augmented knowledge hub that indexes approved internal documents, enforces structured citation outputs, and proposes draft ticket categorizations with confidence indicators.",
    developmentApproach: [
      "Designed document chunking and metadata tagging for precise retrieval.",
      "Enforced schema-validated model responses with mandatory source references.",
      "Added human-in-the-loop approval before any customer-facing action.",
      "Included prompt-rate controls and audit logging for every AI invocation.",
    ],
    keyFeatures: [
      "Citation-backed semantic search across internal SOPs",
      "Structured ticket classification and priority suggestions",
      "Human review queue with one-click accept or edit",
      "Provider-agnostic API abstraction for model portability",
    ],
    architectureHighlights: [
      { label: "Groundedness", detail: "Strict citation linking back to verified source chunks." },
      { label: "Control", detail: "Human approval step prevents unverified automated replies." },
      { label: "Portability", detail: "Decoupled model adapter supporting multiple LLM providers." },
    ],
    outcomes: [
      "Demonstrates practical, guardrail-first AI product integration.",
      "Protects operational accuracy while cutting repetitive lookup effort.",
      "Ready to connect to PostgreSQL pgvector or Supabase storage.",
    ],
  },
];

export const projectCategories = [
  "All",
  "Web Application",
  "E-commerce",
  "SaaS Product",
  "AI Solution",
] as const;

export function getProjectBySlug(slug: string): CaseStudy | undefined {
  return portfolioProjects.find((p) => p.slug === slug);
}
