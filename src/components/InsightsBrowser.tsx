"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { insightCategories, insightsArticles } from "@/data/insights";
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
        className="flex flex-wrap gap-2 border-b border-line pb-6"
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
                "min-h-11 rounded-lg border px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors",
                active
                  ? "border-emerald-brand bg-emerald-brand text-white"
                  : "border-line bg-white text-slate-ink hover:border-emerald-brand"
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
            className="flex flex-col justify-between rounded-2xl border border-line bg-white p-7 shadow-xs transition-all hover:border-emerald-brand/50 hover:shadow-md"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="rounded-md border border-emerald-brand/25 bg-elevated px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-deep">
                  {article.category}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-muted">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {formatReadingTime(article.readingTimeMinutes)}
                </span>
              </div>

              <h2 className="mt-4 font-display text-2xl font-bold leading-snug text-slate-ink">
                <Link
                  href={`/insights/${article.slug}`}
                  className="hover:text-emerald-brand"
                >
                  {article.title}
                </Link>
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-muted">
                {article.excerpt}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-line pt-4 text-xs">
              <div>
                <p className="font-semibold text-slate-ink">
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
                className="inline-flex items-center gap-1 font-semibold text-emerald-brand hover:underline"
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
