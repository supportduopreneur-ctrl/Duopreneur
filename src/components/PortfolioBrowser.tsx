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
      {/* Filter & Search Bar */}
      <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 lg:flex-row lg:items-center">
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
                  "min-h-11 border px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors",
                  active
                    ? "border-lime bg-lime text-ink"
                    : "border-white/15 bg-ink-surface text-white/85 hover:border-lime/60"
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
            className="field-control w-full border border-white/15 bg-ink-surface pl-10 pr-10 text-sm text-white placeholder:text-muted"
          />
          {query && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setQuery("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-muted hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </search>
      </div>

      {/* Results Count */}
      <p className="mt-5 font-mono text-xs text-muted" aria-live="polite">
        Showing {filteredProjects.length} of {portfolioProjects.length} sample
        case studies
      </p>

      {/* Grid */}
      {filteredProjects.length > 0 ? (
        <div className="mt-6 grid gap-8 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <article
              key={project.slug}
              className="flex flex-col justify-between border border-white/10 bg-ink-surface p-6 transition-colors hover:border-lime/45"
            >
              <div>
                <ProjectWalkthroughPlayer project={project} compact />

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                  <span className="border border-blue/40 bg-blue/15 px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-white">
                    {project.sampleLabel}
                  </span>
                  <span className="font-mono text-xs text-muted">
                    {project.category}
                  </span>
                </div>

                <h2 className="mt-4 font-display text-2xl font-bold text-white">
                  {project.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {project.shortDescription}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="border border-white/12 bg-ink px-2.5 py-1 font-mono text-[11px] text-white/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-white/10 pt-5">
                <Link
                  href={`/work/${project.slug}`}
                  className="inline-flex items-center gap-2 bg-lime px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-ink transition-colors hover:bg-white"
                >
                  <span>View Case Study</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                {project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-white underline hover:text-lime"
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
        <div className="mt-8 border border-dashed border-white/20 bg-ink-surface p-10 text-center">
          <p className="font-display text-lg font-bold text-white">
            No matching sample projects found.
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
            className="mt-4 bg-lime px-4 py-2 text-xs font-semibold uppercase tracking-wider text-ink hover:bg-white"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
