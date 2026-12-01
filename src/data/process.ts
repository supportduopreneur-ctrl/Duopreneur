export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
  clientInvolvement: string;
}

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Discovery & Consultation",
    summary:
      "We align on your business goals, target users, constraints, and success criteria before proposing any technical architecture.",
    deliverables: [
      "Stakeholder discovery workshop",
      "Problem & opportunity brief",
      "Initial scope & feasibility assessment",
    ],
    clientInvolvement: "1–2 focused alignment sessions and sharing existing context.",
  },
  {
    number: "02",
    title: "Requirement Analysis",
    summary:
      "We translate business objectives into clear functional requirements, user stories, data models, and milestone estimates.",
    deliverables: [
      "Feature specification & prioritization",
      "System architecture & tech stack plan",
      "Milestone schedule & transparent estimate",
    ],
    clientInvolvement: "Reviewing scope priorities and confirming v1 boundaries.",
  },
  {
    number: "03",
    title: "Planning & UI/UX Design",
    summary:
      "We structure information architecture, interactive wireframes, visual design tokens, and responsive component systems.",
    deliverables: [
      "User flows & low-fidelity wireframes",
      "High-contrast UI design system",
      "Interactive clickable prototype",
    ],
    clientInvolvement: "Async prototype feedback and sign-off on core user journeys.",
  },
  {
    number: "04",
    title: "Development & Integration",
    summary:
      "We build frontend interfaces, backend APIs, database schemas, and third-party integrations in clean, reviewable milestones.",
    deliverables: [
      "Type-safe frontend & backend codebase",
      "Database migrations & API integrations",
      "Staging preview environment for weekly review",
    ],
    clientInvolvement: "Milestone demos and testing on live staging links.",
  },
  {
    number: "05",
    title: "Testing & Quality Assurance",
    summary:
      "Every release undergoes cross-device responsiveness checks, form/API validation testing, accessibility verification, and security review.",
    deliverables: [
      "Cross-viewport & browser QA pass",
      "API validation, security & rate-limit checks",
      "Accessibility & Core Web Vitals verification",
    ],
    clientInvolvement: "User acceptance walkthrough prior to production cutover.",
  },
  {
    number: "06",
    title: "Deployment & Launch",
    summary:
      "We configure production infrastructure, environment secrets, DNS/SSL, monitoring, sitemaps, and clean zero-drama launch checklists.",
    deliverables: [
      "Production deployment & CI/CD pipeline",
      "SEO metadata, sitemap & analytics readiness",
      "Technical documentation & codebase handoff",
    ],
    clientInvolvement: "Final launch sign-off and domain/account coordination.",
  },
  {
    number: "07",
    title: "Maintenance & Support",
    summary:
      "Post-launch, we remain available for proactive updates, dependency hygiene, performance monitoring, and iterative feature growth.",
    deliverables: [
      "Security & dependency maintenance",
      "Issue resolution & uptime monitoring",
      "Roadmap-driven product enhancements",
    ],
    clientInvolvement: "Scheduled check-ins or on-demand enhancement requests.",
  },
];

export interface Differentiator {
  code: string;
  title: string;
  description: string;
}

export const whyChooseUs: Differentiator[] = [
  {
    code: "01",
    title: "Tailored Solutions",
    description:
      "Every system is designed around your operational workflows and product goals—never forced into rigid off-the-shelf molds.",
  },
  {
    code: "02",
    title: "Modern Technology Stack",
    description:
      "We build on proven, actively maintained technologies—Next.js, React, TypeScript, Node.js, and PostgreSQL—for longevity.",
  },
  {
    code: "03",
    title: "Clean & Maintainable Code",
    description:
      "Modular architecture, strict typing, and clear documentation ensure your internal or future engineers can extend the work effortlessly.",
  },
  {
    code: "04",
    title: "Performance-Focused Development",
    description:
      "Fast initial loads, lean JavaScript payloads, optimized media, and responsive layouts are engineered in from day one.",
  },
  {
    code: "05",
    title: "Transparent Communication",
    description:
      "Direct access to the engineers building your product, clear milestone visibility, and honest trade-off discussions.",
  },
  {
    code: "06",
    title: "On-Time Delivery",
    description:
      "Scoped milestones, realistic timelines, and incremental staging previews keep projects predictable from kickoff to launch.",
  },
  {
    code: "07",
    title: "Long-Term Technical Support",
    description:
      "We partner beyond initial launch with structured maintenance, security patches, and steady product iteration.",
  },
];
