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
  category: "Healthcare Software" | "UI/UX & SaaS Platform";
  year: string;
  shortDescription: string;
  technologies: string[];
  accentColor: "lime" | "blue";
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
];

export const projectCategories = [
  "All",
  "Healthcare Software",
  "UI/UX & SaaS Platform",
] as const;

export function getProjectBySlug(slug: string): CaseStudy | undefined {
  return portfolioProjects.find((p) => p.slug === slug);
}
