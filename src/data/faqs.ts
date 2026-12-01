export interface TestimonialItem {
  id: string;
  clientName: string;
  company: string;
  profileImage?: string;
  videoUrl?: string;
  posterImage?: string;
  feedback: string;
  projectType: string;
}

/**
 * Intentionally empty until verified client engagements are published.
 * Supports both written reviews and client satisfaction videos (videoUrl: "/reviews/client-1.mp4").
 */
export const testimonialsData: TestimonialItem[] = [];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqsData: FaqItem[] = [
  {
    id: "services",
    question: "What services do you provide?",
    answer:
      "We provide end-to-end digital product engineering—covering custom website development, full-stack web applications, mobile apps, e-commerce storefronts, custom internal software, UI/UX design, backend & API integrations, SaaS MVP development, AI-powered workflows, database design, ongoing maintenance, and technical SEO.",
  },
  {
    id: "process",
    question: "How does the development process work?",
    answer:
      "Every engagement moves through seven structured phases: Discovery & Consultation, Requirement Analysis, Planning & UI/UX Design, Development & Integration, Testing & Quality Assurance, Deployment & Launch, and ongoing Maintenance & Support. You receive staging previews and clear milestone updates throughout.",
  },
  {
    id: "cost",
    question: "How much does a website or application cost?",
    answer:
      "Pricing depends on scope, integrations, design depth, and timeline rather than arbitrary tiers. After a short discovery call or project brief submission, we provide a transparent fixed-milestone or phased estimate tailored to your exact requirements.",
  },
  {
    id: "timeline",
    question: "How long does a project take?",
    answer:
      "Focused marketing websites typically ship in a few weeks, while custom web applications, e-commerce platforms, and SaaS MVPs are broken into multi-week milestones so you can review working software early and launch on a realistic, agreed schedule.",
  },
  {
    id: "startups",
    question: "Can you work with startups?",
    answer:
      "Yes. We regularly help early-stage founders turn initial concepts into validated v1 products—prioritizing the core user journey, keeping architecture clean for iteration, and avoiding premature complexity.",
  },
  {
    id: "maintenance",
    question: "Do you provide maintenance?",
    answer:
      "Yes. We offer ongoing maintenance and technical support covering dependency and security updates, bug fixes, performance checks, infrastructure monitoring, and incremental feature work after launch.",
  },
  {
    id: "existing-codebase",
    question: "Can you work with an existing codebase?",
    answer:
      "Yes. We start with a practical codebase and architecture audit to identify bottlenecks, security gaps, or dependency debt, then stabilize and extend your existing product without unnecessary rewrites.",
  },
  {
    id: "custom-solutions",
    question: "Do you offer custom solutions?",
    answer:
      "Custom engineering is our core focus. Whether you need tailored workflows, third-party API integrations, bespoke dashboards, or AI-assisted internal tools, we design and build software around your exact business rules.",
  },
];
