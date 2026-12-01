export interface TechGroup {
  category: string;
  summary: string;
  items: {
    name: string;
    role: string;
  }[];
}

export const techStackGroups: TechGroup[] = [
  {
    category: "Frontend",
    summary: "Accessible, responsive, type-safe user interfaces.",
    items: [
      { name: "React.js", role: "Component architecture" },
      { name: "Next.js", role: "App Router & SSR" },
      { name: "JavaScript", role: "Core web runtime" },
      { name: "TypeScript", role: "End-to-end type safety" },
      { name: "Tailwind CSS", role: "Design token styling" },
    ],
  },
  {
    category: "Backend",
    summary: "Resilient APIs, validation, and business logic.",
    items: [
      { name: "Node.js", role: "Server runtime" },
      { name: "Express.js", role: "Lightweight API services" },
      { name: "REST APIs", role: "Predictable data contracts" },
    ],
  },
  {
    category: "Database",
    summary: "Reliable persistence, indexing, and data integrity.",
    items: [
      { name: "PostgreSQL", role: "Relational primary store" },
      { name: "MongoDB", role: "Flexible document models" },
      { name: "MySQL", role: "Proven SQL workloads" },
      { name: "Supabase", role: "Postgres, Auth & Storage" },
    ],
  },
  {
    category: "Tools & Infrastructure",
    summary: "Reproducible builds, version control, and delivery.",
    items: [
      { name: "Docker", role: "Containerized environments" },
      { name: "Git", role: "Source version control" },
      { name: "GitHub", role: "Collaboration & reviews" },
      { name: "CI/CD", role: "Automated checks & deploys" },
      { name: "Cloud Services", role: "Scalable production hosting" },
    ],
  },
];
