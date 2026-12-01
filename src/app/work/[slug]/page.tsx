import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { brandConfig } from "@/config/brand";
import { getProjectBySlug, portfolioProjects } from "@/data/projects";
import { ProjectWalkthroughPlayer } from "@/components/ProjectWalkthroughPlayer";
import { FinalCtaSection } from "@/components/FinalCtaSection";

export function generateStaticParams() {
  return portfolioProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Case Study Not Found" };

  return {
    title: `${project.title} — Case Study`,
    description: project.shortDescription,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: `${project.title} | ${brandConfig.name}`,
      description: project.shortDescription,
      url: `${brandConfig.siteUrl}/work/${project.slug}`,
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: brandConfig.siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Our Work",
        item: `${brandConfig.siteUrl}/work`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: project.title,
        item: `${brandConfig.siteUrl}/work/${project.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="relative border-b border-white/10 bg-ink pb-16 pt-14 text-white sm:pb-20 sm:pt-16">
        <div className="bg-grid-dark absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted hover:text-lime"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="border border-lime/40 bg-ink-surface px-3 py-1 font-mono text-xs uppercase tracking-wider text-lime">
              {project.sampleLabel}
            </span>
            <span className="font-mono text-xs text-muted">
              {project.category} &bull; {project.year}
            </span>
          </div>

          <h1 className="mt-5 max-w-4xl font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {project.shortDescription}
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="border border-white/15 bg-ink-surface px-3 py-1.5 font-mono text-xs text-white"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-10 lg:col-span-8">
              <div>
                <h2 className="font-display text-2xl font-bold text-white">
                  Project Walkthrough &amp; Screen Preview
                </h2>
                <p className="mt-2 text-sm text-muted">
                  Press Play or step through each key product workflow below
                  (supports direct MP4/WebM screen recordings via{" "}
                  <code>videoUrl</code>).
                </p>
                <div className="mt-4">
                  <ProjectWalkthroughPlayer project={project} />
                </div>
              </div>

              <div>
                <h2 className="font-display text-2xl font-bold text-white">
                  Project Overview
                </h2>
                <p className="mt-3 text-base leading-relaxed text-muted">
                  {project.overview}
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="border border-white/10 bg-ink-surface p-6">
                  <p className="font-mono text-xs uppercase tracking-wider text-lime">
                    01 / Problem Context
                  </p>
                  <h3 className="mt-2 font-display text-lg font-bold text-white">
                    Client Challenge
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {project.clientProblem}
                  </p>
                </div>

                <div className="border border-white/10 bg-ink-surface p-6">
                  <p className="font-mono text-xs uppercase tracking-wider text-blue">
                    02 / Architecture
                  </p>
                  <h3 className="mt-2 font-display text-lg font-bold text-white">
                    Our Solution
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {project.ourSolution}
                  </p>
                </div>
              </div>

              <div>
                <h2 className="font-display text-2xl font-bold text-white">
                  Development Approach
                </h2>
                <ol className="mt-4 space-y-3">
                  {project.developmentApproach.map((step, i) => (
                    <li
                      key={step}
                      className="flex items-start gap-3 border border-white/10 bg-ink-surface p-4 text-sm text-white/90"
                    >
                      <span className="font-mono text-xs font-bold text-lime">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <div className="border border-white/10 bg-ink-surface p-6">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-lime">
                  Key Features
                </p>
                <ul className="mt-4 space-y-3">
                  {project.keyFeatures.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-white/90"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-lime"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-white/10 bg-ink-elevated p-6 text-white">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-blue">
                  Architecture Highlights
                </p>
                <div className="mt-4 space-y-4">
                  {project.architectureHighlights.map((item) => (
                    <div
                      key={item.label}
                      className="border-t border-white/10 pt-3"
                    >
                      <p className="font-display text-sm font-bold text-white">
                        {item.label}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-muted">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border border-white/10 bg-ink-surface p-6">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-lime">
                  Sample Scope Outcomes
                </p>
                <ul className="mt-4 space-y-2.5 text-sm text-muted">
                  {project.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-2">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-lime"
                        aria-hidden="true"
                      />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-col gap-2.5">
                  <Link
                    href="/start-a-project"
                    className="inline-flex items-center justify-center gap-2 bg-lime px-4 py-3 text-xs font-semibold uppercase tracking-wider text-ink hover:bg-white"
                  >
                    <span>Build Something Similar</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/schedule-call"
                    className="inline-flex items-center justify-center gap-2 border border-white/20 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:border-lime hover:text-lime"
                  >
                    <span>Schedule Discovery Call</span>
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
