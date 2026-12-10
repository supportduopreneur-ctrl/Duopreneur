"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

const rowOne = [
  "Next.js",
  "React.js",
  "TypeScript",
  "Tailwind CSS",
  "JavaScript",
  "Node.js",
  "Express.js",
  "REST APIs",
];

const rowTwo = [
  "PostgreSQL",
  "Supabase",
  "MongoDB",
  "MySQL",
  "Docker",
  "GitHub",
  "CI/CD",
  "Cloud Services",
];

export function TechMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <section
      aria-label="Supported technologies marquee"
      className="max-w-full overflow-x-clip border-b border-line bg-cream py-10 text-slate-ink sm:py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-emerald-brand">
              Modern Engineering Foundation
            </p>
            <p className="mt-1 text-sm text-muted">
              Production-proven technologies powering our web, mobile, SaaS, and
              AI builds.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Resume marquee" : "Pause marquee"}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line bg-white px-3.5 text-xs font-semibold text-slate-ink shadow-warm-sm hover:border-emerald-brand"
          >
            {paused ? (
              <>
                <Play className="h-3.5 w-3.5 text-emerald-brand" aria-hidden="true" />
                <span>Resume</span>
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Pause</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="marquee-wrapper mt-7 space-y-3">
        {/* Track 1 */}
        <div
          className={cn(
            "animate-marquee gap-3 hover:[animation-play-state:paused]",
            paused && "marquee-paused"
          )}
        >
          {[...rowOne, ...rowOne].map((tech, idx) => (
            <div
              key={`${tech}-${idx}`}
              className="flex shrink-0 items-center gap-2 rounded-full border border-line bg-white px-4 py-2 shadow-warm-sm sm:gap-2.5 sm:px-5 sm:py-2.5"
            >
              <span
                className="h-2 w-2 rounded-full bg-emerald-brand"
                aria-hidden="true"
              />
              <span className="font-display text-xs font-bold text-slate-ink sm:text-sm">
                {tech}
              </span>
            </div>
          ))}
        </div>

        {/* Track 2 */}
        <div
          className={cn(
            "animate-marquee-reverse gap-3 hover:[animation-play-state:paused]",
            paused && "marquee-paused"
          )}
        >
          {[...rowTwo, ...rowTwo].map((tech, idx) => (
            <div
              key={`${tech}-${idx}`}
              className="flex shrink-0 items-center gap-2 rounded-full border border-line bg-white px-4 py-2 shadow-warm-sm sm:gap-2.5 sm:px-5 sm:py-2.5"
            >
              <span
                className="h-2 w-2 rounded-full bg-lime-accent ring-1 ring-slate-ink/25"
                aria-hidden="true"
              />
              <span className="font-display text-xs font-bold text-slate-ink sm:text-sm">
                {tech}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
