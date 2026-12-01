"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, X } from "lucide-react";
import {
  portfolioProjects,
  projectCategories,
} from "@/data/projects";
import { ProjectVisual } from "@/components/ProjectVisual";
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
      <div className="flex flex-col justify-between gap-4 border-b border-ink/12 pb-6 lg:flex-row lg:items-center">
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
                    ? "border-ink bg-ink text-lime"
                    : "border-ink/15 bg-white text-ink-text hover:border-ink"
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
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-dark"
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
            className="field-control w-full border border-ink/20 bg-white pl-10 pr-10 text-sm text-ink-text placeholder:text-muted-dark"
          />
          {query && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setQuery("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-muted-dark hover:text-ink-text"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </search>
      </div>

      {/* Results Count */}
      <p className="mt-5 font-mono text-xs text-muted-dark" aria-live="polite">
        Showing {filteredProjects.length} of {portfolioProjects.length} sample
        case studies
      </p>

      {/* Grid */}
      {filteredProjects.length > 0 ? (
        <div className="mt-6 grid gap-8 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <article
              key={project.slug}
              className="flex flex-col justify-between border border-ink/12 bg-white p-6 transition-colors hover:border-ink/35"
            >
              <div>
                <ProjectVisual project={project} />

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                  <span className="border border-blue/25 bg-blue/10 px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-blue">
                    {project.sampleLabel}
                  </span>
                  <span className="font-mono text-xs text-muted-dark">
                    {project.category}
                  </span>
                </div>

                <h2 className="mt-4 font-display text-2xl font-bold text-ink-text">
                  {project.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-dark">
                  {project.shortDescription}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="border border-ink/12 bg-paper px-2.5 py-1 font-mono text-[11px] text-ink-text"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-ink/10 pt-5">
                <Link
                  href={`/work/${project.slug}`}
                  className="inline-flex items-center gap-2 bg-ink px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-blue"
                >
                  <span>View Case Study</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                {project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-ink-text underline hover:text-blue"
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
        <div className="mt-8 border border-dashed border-ink/25 bg-white p-10 text-center">
          <p className="font-display text-lg font-bold text-ink-text">
            No matching sample projects found.
          </p>
          <p className="mt-1 text-sm text-muted-dark">
            Try clearing your search filter or switching categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setQuery("");
            }}
            className="mt-4 bg-ink px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-blue"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
