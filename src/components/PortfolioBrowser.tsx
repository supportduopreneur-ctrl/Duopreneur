"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, X } from "lucide-react";
import {
  portfolioProjects,
  projectCategories,
} from "@/data/projects";
import { ProjectWalkthroughPlayer } from "@/components/ProjectWalkthroughPlayer";
import { cn } from "@/lib/utils";

export function PortfolioBrowser() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [query, setQuery] = useState<string>("");

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return portfolioProjects.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;
      const matchesQuery =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.shortDescription.toLowerCase().includes(q) ||
        project.technologies.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, query]);

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 border-b border-line pb-6 lg:flex-row lg:items-center">
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2"
        >
          {projectCategories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "min-h-11 rounded-lg border px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors",
                  active
                    ? "border-emerald-brand bg-emerald-brand text-white"
                    : "border-line bg-white text-slate-ink hover:border-emerald-brand"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        <search className="relative w-full lg:w-80">
          <label htmlFor="portfolio-search" className="visually-hidden">
            Search projects by keyword or technology
          </label>
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            id="portfolio-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by stack or keyword..."
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            className="field-control w-full rounded-lg border border-line bg-white pl-10 pr-10 text-sm text-slate-ink placeholder:text-muted"
          />
          {query && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setQuery("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-muted hover:text-slate-ink"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </search>
      </div>

      <p className="mt-5 font-mono text-xs text-muted" aria-live="polite">
        Showing {filteredProjects.length} of {portfolioProjects.length}{" "}
        production case studies
      </p>

      {filteredProjects.length > 0 ? (
        <div className="mt-6 grid gap-8 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <article
              key={project.slug}
              className="flex flex-col justify-between rounded-2xl border border-line bg-white p-6 shadow-xs transition-all hover:border-emerald-brand/50 hover:shadow-md"
            >
              <div>
                <ProjectWalkthroughPlayer project={project} compact />

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-md border border-emerald-brand/25 bg-elevated px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-deep">
                    {project.sampleLabel}
                  </span>
                  <span className="font-mono text-xs text-muted">
                    {project.category}
                  </span>
                </div>

                <h2 className="mt-4 font-display text-2xl font-bold text-slate-ink">
                  {project.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {project.shortDescription}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-[11px] text-slate-ink"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-line pt-5">
                <Link
                  href={`/work/${project.slug}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-brand px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-emerald-deep"
                >
                  <span>View Case Study</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                {project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-slate-ink underline hover:text-emerald-brand"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-dashed border-line bg-white p-10 text-center">
          <p className="font-display text-lg font-bold text-slate-ink">
            No matching projects found.
          </p>
          <p className="mt-1 text-sm text-muted">
            Try clearing your search filter or switching categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setQuery("");
            }}
            className="mt-4 rounded-lg bg-emerald-brand px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-emerald-deep"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
