"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import {
  insightCategories,
  insightsArticles,
} from "@/data/insights";
import { cn, formatReadingTime } from "@/lib/utils";

export function InsightsBrowser() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return insightsArticles;
    return insightsArticles.filter((a) => a.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div>
      <div
        role="group"
        aria-label="Filter articles by category"
        className="flex flex-wrap gap-2 border-b border-white/10 pb-6"
      >
        {insightCategories.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={active}
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "min-h-11 border px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors",
                active
                  ? "border-lime bg-lime text-ink"
                  : "border-white/15 bg-ink-surface text-white/85 hover:border-lime/60"
              )}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {filtered.map((article) => (
          <article
            key={article.slug}
            className="flex flex-col justify-between border border-white/10 bg-ink-surface p-7 transition-colors hover:border-lime/45"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="border border-blue/40 bg-blue/15 px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-white">
                  {article.category}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-muted">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {formatReadingTime(article.readingTimeMinutes)}
                </span>
              </div>

              <h2 className="mt-4 font-display text-2xl font-bold leading-snug text-white">
                <Link
                  href={`/insights/${article.slug}`}
                  className="hover:text-lime"
                >
                  {article.title}
                </Link>
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-muted">
                {article.excerpt}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
              <div>
                <p className="font-semibold text-white">
                  {article.author.name}
                </p>
                <p className="text-muted">
                  {article.author.role} &bull;{" "}
                  <time dateTime={article.publishedAt}>
                    {article.publishedAt}
                  </time>
                </p>
              </div>
              <Link
                href={`/insights/${article.slug}`}
                className="inline-flex items-center gap-1 font-semibold text-lime hover:underline"
              >
                <span>Read Article</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
