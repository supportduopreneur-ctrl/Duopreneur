export interface InsightArticle {
  slug: string;
  title: string;
  category: "Engineering" | "Architecture" | "Product & UX" | "AI & Automation";
  publishedAt: string;
  readingTimeMinutes: number;
  excerpt: string;
  author: {
    name: string;
    role: string;
  };
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  relatedSlugs: string[];
}

export const insightsArticles: InsightArticle[] = [
  {
    slug: "architecting-resilient-nextjs-applications",
    title: "Architecting Resilient Next.js Applications for Long-Term Velocity",
    category: "Architecture",
    publishedAt: "2026-10-14",
    readingTimeMinutes: 6,
    excerpt:
      "How clear module boundaries, shared Zod validation schemas, and disciplined server/client splits keep web applications fast and maintainable.",
    author: {
      name: "Engineering Team",
      role: "Full-Stack Architecture",
    },
    sections: [
      {
        heading: "Why early structure dictates future shipping speed",
        paragraphs: [
          "Most web applications feel fast to build in week one and painfully fragile by month six. The culprit is rarely the framework—it is the absence of clear boundaries between presentation, validation, domain logic, and persistence.",
          "When data-fetching logic leaks into UI components and validation rules are duplicated between browser forms and API handlers, every small product change becomes risky.",
        ],
      },
      {
        heading: "Shared contracts with TypeScript and Zod",
        paragraphs: [
          "Defining a single validation schema per input boundary eliminates an entire class of drift bugs. Your client form can surface friendly field errors while your server route handler rejects malformed or abusive payloads with the exact same contract.",
        ],
        bullets: [
          "Keep UI components focused on layout, state transitions, and accessibility.",
          "Isolate database and external provider adapters behind thin service modules.",
          "Avoid shipping large client bundles when Server Components can render static structure cleanly.",
        ],
      },
      {
        heading: "Designing for handover and iteration",
        paragraphs: [
          "Software outlives its initial sprint. Consistent naming, centralized brand and content configuration, and zero-magic abstractions mean new engineers can onboard in hours rather than weeks.",
        ],
      },
    ],
    relatedSlugs: [
      "designing-high-contrast-b2b-interfaces",
      "practical-ai-workflows-with-guardrails",
    ],
  },
  {
    slug: "designing-high-contrast-b2b-interfaces",
    title: "Designing High-Contrast Digital Interfaces Without Visual Clutter",
    category: "Product & UX",
    publishedAt: "2026-09-28",
    readingTimeMinutes: 5,
    excerpt:
      "Why editorial typography, disciplined spacing, and accessible interaction states outperform decorative bloat in modern software products.",
    author: {
      name: "Product Design Team",
      role: "UI/UX Systems",
    },
    sections: [
      {
        heading: "Restraint as a competitive advantage",
        paragraphs: [
          "Too many modern websites confuse visual noise with craftsmanship—stacking heavy gradients, floating widgets, and unprompted animations on top of weak hierarchy.",
          "Strong digital studios rely on proportion, typographic contrast, and deliberate surface shifts to guide attention naturally toward what matters.",
        ],
      },
      {
        heading: "Accessibility elevates every user experience",
        paragraphs: [
          "Keyboard focus visibility, readable line lengths, semantic landmarks, and 48px minimum form touch targets are not edge-case checklists. They make interfaces feel crisp, trustworthy, and effortless on every device.",
        ],
        bullets: [
          "Validate form fields on blur and clear errors immediately as users correct input.",
          "Use motion purposefully to clarify spatial transitions, and honor prefers-reduced-motion.",
          "Maintain clear contrast ratios across both dark ink and warm paper surfaces.",
        ],
      },
    ],
    relatedSlugs: [
      "architecting-resilient-nextjs-applications",
      "scoping-an-mvp-without-technical-debt",
    ],
  },
  {
    slug: "practical-ai-workflows-with-guardrails",
    title: "Shipping Practical AI Features Grounded in Business Guardrails",
    category: "AI & Automation",
    publishedAt: "2026-09-09",
    readingTimeMinutes: 7,
    excerpt:
      "Moving beyond novelty chatboxes: how to build citation-backed retrieval, structured extraction, and human-in-the-loop AI workflows.",
    author: {
      name: "Engineering Team",
      role: "Applied AI Systems",
    },
    sections: [
      {
        heading: "Start with the bottleneck, not the model",
        paragraphs: [
          "The most reliable AI implementations rarely look like open-ended chat windows. They live quietly inside existing workflows: classifying incoming enquiries, retrieving verified SOP excerpts, or pre-filling structured records for team approval.",
        ],
      },
      {
        heading: "Three engineering guardrails for production AI",
        paragraphs: [
          "Before putting an LLM endpoint in front of customers or internal operators, we design around predictability and failure recovery.",
        ],
        bullets: [
          "Grounded retrieval: attach verifiable source references instead of relying on unverified model memory.",
          "Typed structured outputs: parse responses against strict schemas with graceful fallbacks.",
          "Human review checkpoints: keep operators in control for customer-facing or financial decisions.",
        ],
      },
    ],
    relatedSlugs: [
      "architecting-resilient-nextjs-applications",
      "scoping-an-mvp-without-technical-debt",
    ],
  },
  {
    slug: "scoping-an-mvp-without-technical-debt",
    title: "How to Scope a Custom Software MVP Without Accumulating Rework Debt",
    category: "Engineering",
    publishedAt: "2026-08-22",
    readingTimeMinutes: 5,
    excerpt:
      "A practical framework for founders and product leaders to separate v1 essentials from nice-to-haves while keeping the codebase clean.",
    author: {
      name: "Product Strategy Team",
      role: "Technical Discovery",
    },
    sections: [
      {
        heading: "Lean scope does not mean sloppy code",
        paragraphs: [
          "Cutting scope wisely means reducing the number of features in v1—never cutting corners on data modeling, authentication security, or deployment hygiene.",
          "A smaller product built on clean PostgreSQL schemas and clear API boundaries can evolve smoothly when real customer feedback arrives.",
        ],
      },
      {
        heading: "Questions we ask during Requirement Analysis",
        paragraphs: [
          "During Phase 02 of our delivery process, we pressure-test every proposed feature against real launch impact.",
        ],
        bullets: [
          "Which single workflow proves core value for your first cohort of users?",
          "Which third-party integrations are mandatory at launch versus manual-safe in week one?",
          "What metrics or conversion events do you need instrumented before day one?",
        ],
      },
    ],
    relatedSlugs: [
      "architecting-resilient-nextjs-applications",
      "designing-high-contrast-b2b-interfaces",
    ],
  },
];

export const insightCategories = [
  "All",
  "Engineering",
  "Architecture",
  "Product & UX",
  "AI & Automation",
] as const;

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return insightsArticles.find((a) => a.slug === slug);
}
