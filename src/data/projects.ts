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
  isDemoSample: boolean;
  sampleLabel: string;
  title: string;
  category:
    | "Healthcare Software"
    | "UI/UX & SaaS Platform"
    | "Web Application"
    | "E-commerce"
    | "AI Solution";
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
    slug: "hospital-dops-surgery-management",
    isDemoSample: false,
    sampleLabel: "Live Production System • 35–40 Doctors Daily",
    title: "DOPS — Hospital Burn & Plastic Surgery Management",
    category: "Healthcare Software",
    year: "Live in Production",
    shortDescription:
      "A full-stack clinical, ward, OT, and academic workflow platform actively used daily by 35–40 doctors—featuring email OTP authentication, real-time PAC/OT clinical alerts, offline OPD queuing, and specialized surgical registries.",
    technologies: [
      "Next.js",
      "React.js",
      "TypeScript",
      "PostgreSQL",
      "Supabase",
      "Tailwind CSS",
    ],
    accentColor: "lime",
    videoUrl: "/demos/dops.mp4",
    liveDemoUrl: "https://dops-surgery-management.vercel.app/login",
    walkthroughFrames: [
      {
        timestamp: "00:00",
        screenTitle: "Clinical OPD, IPD & Ward Management",
        routePath: "/login",
        highlightLabel: "Daily Clinical Operations",
        caption:
          "Passwordless email-OTP authentication opens role-scoped OPD, IPD admission, ward bed tracking, and OT scheduling views.",
        metricsRow: [
          { label: "Active Users", value: "35–40 Doctors/Day" },
          { label: "Auth", value: "Email OTP + RBAC" },
          { label: "Offline", value: "PWA OPD Queue" },
        ],
        rows: [
          {
            title: "OPD Registration -> IPD Ward Admission",
            status: "Live",
            tag: "Ayushman Coded",
          },
          {
            title: "Clinical Alerts: PAC Pending & Today/Tomorrow OT",
            status: "Urgent",
            tag: "Real-Time",
          },
          {
            title: "Skin Bank Donor/Recipient & Academic Modules",
            status: "Audited",
            tag: "Versioned",
          },
        ],
      },
    ],
    overview:
      "Built for a hospital Department of Burn & Plastic Surgery (DOPS), this production web platform unifies daily clinical, surgical, and academic operations into one responsive Progressive Web App—used daily by 35–40 doctors across outpatient clinics, inpatient wards, and operating theatres.",
    clientProblem:
      "Surgical departments often juggle paper OPD registers, scattered spreadsheets for ward bed/PAC clearances, manual OT schedules, and disconnected academic files—causing delays in Pre-Anesthetic Checkup (PAC) follow-ups, missed OT readiness alerts, and slow monthly reporting.",
    ourSolution:
      "We engineered an integrated, role-based clinical management platform with passwordless Email OTP login, live clinical alert feeds (PAC pending, today/tomorrow OT schedules), offline-resilient OPD drafting, OT image uploads, specialized Skin Transplant registries, and one-click monthly report exports.",
    developmentApproach: [
      "Designed end-to-end clinical state transitions from OPD registration through IPD admission, Ward stay, PAC clearance, and OT scheduling.",
      "Implemented passwordless Supabase Email OTP authentication with strict per-module RBAC permissions (OPD, IPD, Ward, OT, Academic, Special, Admin).",
      "Built a dedicated clinical alerts engine flagging urgent PAC_PENDING cases alongside OT_TODAY and OT_TOMORROW schedules.",
      "Added PWA service worker registration and an offline OPD draft queue so doctors can record patient visits even during hospital Wi-Fi drops.",
    ],
    keyFeatures: [
      "Used daily in real clinical practice by 35–40 doctors across OPD, Ward & OT",
      "Automated Email OTP sign-in and priority alerts for pending PAC & scheduled OT procedures",
      "Offline OPD draft queuing + installable Progressive Web App (PWA) support",
      "Skin Transplant Recipient & Donor (NOTTO ID) registries with custom columns and revision history",
      "Academic document repository, OT clinical image management, and monthly report exports",
    ],
    architectureHighlights: [
      {
        label: "Clinical Alert Engine",
        detail:
          "Live priority tracking separating urgent PAC pending patients from today's and tomorrow's OT schedule.",
      },
      {
        label: "Offline-First OPD",
        detail:
          "Local draft queue with retry/sync safeguards ensures zero lost OPD entries on unstable ward networks.",
      },
      {
        label: "Audit & RBAC Security",
        detail:
          "Permission-gated APIs, versioned registry edits, and built-in UAT system health diagnostics.",
      },
    ],
    outcomes: [
      "Actively adopted in daily hospital practice by 35–40 doctors.",
      "Centralized OPD, IPD, Ward, OT, Skin Bank, and Academic workflows in one live platform.",
      "Deployed live with mobile-friendly PWA access and automated reporting.",
    ],
  },
  {
    slug: "careerfleet-platform",
    isDemoSample: false,
    sampleLabel: "Live Product • Flagship UI/UX Showcase",
    title: "CareerFleet — Human-Assisted Tech Job Platform",
    category: "UI/UX & SaaS Platform",
    year: "Live Product",
    shortDescription:
      "A conversion-focused, high-craft UI/UX and full-stack web platform for human-assisted tech job hunting—showcasing bespoke warm editorial styling, live animated status feeds, interactive 4-station workflows, and transparent application tracking.",
    technologies: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "REST APIs",
    ],
    accentColor: "blue",
    videoUrl: "/demos/career-fleet.mp4",
    liveDemoUrl: "https://www.careerfleethq.com/",
    walkthroughFrames: [
      {
        timestamp: "00:00",
        screenTitle: "Editorial Hero & Live Activity Feed",
        routePath: "/",
        highlightLabel: "UI/UX Craftsmanship",
        caption:
          "Warm mint-cream surfaces paired with frosted glass navigation, ambient mesh gradients, and a live animated submission feed.",
        metricsRow: [
          { label: "Visual System", value: "Bespoke Light UI" },
          { label: "Motion", value: "Marquee + Feed" },
          { label: "Conversion", value: "Trial + Pricing" },
        ],
        rows: [
          {
            title: "Stripe — Direct Referral Outreach",
            status: "Live",
            tag: "Hero Feed Card",
          },
          {
            title: "Meta — 98% ATS Resume Match",
            status: "Live",
            tag: "Animated Stream",
          },
          {
            title: "Google — Specialist Submitted",
            status: "Live",
            tag: "Verified Proof",
          },
        ],
      },
      {
        timestamp: "00:14",
        screenTitle: "4-Station Interactive Process & Comparison",
        routePath: "/#how-it-works",
        highlightLabel: "Interactive UX",
        caption:
          "Interactive 4-station switcher (Profile Setup -> Job Matching -> Resume Tailoring -> Human Submission) plus clear AI vs Human comparison.",
        metricsRow: [
          { label: "Station 01", value: "5 Mins Setup" },
          { label: "Station 03", value: "95%+ ATS Match" },
          { label: "Station 04", value: "Screenshot Proof" },
        ],
        rows: [
          {
            title: "Dual-Track Company Marquee",
            status: "60fps CSS",
            tag: "Edge Masked",
          },
          {
            title: "Interactive Process Station Tabs",
            status: "Stateful UI",
            tag: "Responsive",
          },
          {
            title: "AI Auto-Apply vs Specialist Matrix",
            status: "High Clarity",
            tag: "Conversion UI",
          },
        ],
      },
      {
        timestamp: "00:26",
        screenTitle: "Transparent Application Tracker & Pricing",
        routePath: "/application-tracking",
        highlightLabel: "Product Dashboard",
        caption:
          "Expandable per-company submission rows with tailored resume/cover letter links, submission screenshot proof, and tiered INR/USD plans.",
        metricsRow: [
          { label: "Tracker", value: "Expandable Rows" },
          { label: "Proof", value: "Per Submission" },
          { label: "Payments", value: "UPI & Cards" },
        ],
        rows: [
          {
            title: "Resume & Cover Letter Artifact Links",
            status: "Attached",
            tag: "Per Role",
          },
          {
            title: "Submission Screenshot Proof Drawer",
            status: "Verified",
            tag: "Full Audit",
          },
          {
            title: "Basic / Standard / Ultimate Plans",
            status: "UPI Ready",
            tag: "INR & USD",
          },
        ],
      },
    ],
    overview:
      "CareerFleet demonstrates the level of UI/UX design polish, motion choreography, and product clarity we engineer for client businesses. Built for tech professionals seeking human-assisted job applications, the interface turns a multi-step service into an effortless, trustworthy digital experience.",
    clientProblem:
      "Job-assistance and career services often feel cluttered or untrustworthy online—making it hard for prospective users to understand the workflow, compare human specialists against generic AI auto-apply bots, or see transparent proof of work.",
    ourSolution:
      "We crafted a bespoke editorial UI system built on warm mint-cream surfaces, crisp typography, ambient radial glows, a live hero activity stream, a dual-track tech company marquee, interactive 4-station workflow cards, an expandable Application Tracker preview with screenshot proofs, and clear tiered pricing.",
    developmentApproach: [
      "Designed a custom visual identity—frosted glass navigation, warm diffused elevation shadows, and purposeful micro-animations without visual clutter.",
      "Engineered interactive product storytelling sections: Hero live status stream, masked edge marquee, and clickable 4-station onboarding flow.",
      "Built an interactive Application Tracker preview where visitors expand real-feeling submission rows to inspect tailored resumes, cover letters, and proof screenshots.",
      "Structured mobile-first conversion flows including a 10-job free trial entry point and transparent INR/USD plan comparison.",
    ],
    keyFeatures: [
      "Flagship UI/UX craftsmanship: warm editorial palette, diffused shadows, and fluid micro-interactions",
      "Live animated hero submission stream + dual-track tech company marquee",
      "Interactive 4-station workflow switcher (Profile Setup, Job Matching, Resume Tailoring, Human Submission)",
      "Expandable Application Tracker preview with per-submission resume, cover letter, and screenshot proof",
      "Conversion-optimized pricing tiers (Basic, Standard, Ultimate) supporting UPI, GPay, PhonePe, Paytm & Cards",
    ],
    architectureHighlights: [
      {
        label: "UI/UX & Motion Polish",
        detail:
          "Compositor-friendly CSS marquee, floating badges, pulse rings, and crisp interactive state transitions.",
      },
      {
        label: "Trust-Driven Product Preview",
        detail:
          "Interactive tracker table lets prospective clients inspect proof-of-work before signing up.",
      },
      {
        label: "Responsive Conversion Flow",
        detail:
          "Consistent hierarchy from desktop widescreen down to mobile cards and sticky header navigation.",
      },
    ],
    outcomes: [
      "Showcases our studio's benchmark for high-craft UI/UX and conversion-first frontend engineering.",
      "Live production platform accessible at careerfleethq.com.",
      "Demonstrates how complex service workflows become intuitive through clean interface design.",
    ],
  },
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
  "Healthcare Software",
  "UI/UX & SaaS Platform",
  "Web Application",
  "E-commerce",
  "AI Solution",
] as const;

export function getProjectBySlug(slug: string): CaseStudy | undefined {
  return portfolioProjects.find((p) => p.slug === slug);
}
