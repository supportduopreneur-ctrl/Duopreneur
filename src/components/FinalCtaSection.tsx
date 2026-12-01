import Link from "next/link";
import { ArrowUpRight, Calendar } from "lucide-react";

interface FinalCtaSectionProps {
  headline?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
}

export function FinalCtaSection({
  headline = "Have an Idea? Let's Build Something Remarkable.",
  description = "Tell us what you're planning. We'll help you turn it into a digital solution that makes a difference.",
  primaryLabel = "Start Your Project",
  primaryHref = "/start-a-project",
}: FinalCtaSectionProps) {
  return (
    <section className="relative overflow-hidden border-t border-line bg-canvas py-20 text-slate-ink sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-emerald-brand/25 bg-gradient-to-br from-[#F4FAF8] via-white to-[#EEF4FF] p-8 shadow-[0_24px_60px_-24px_rgba(13,143,118,0.18)] sm:p-12 lg:p-16">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-emerald-brand">
                Your Vision, Our Technology
              </p>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-ink sm:text-4xl lg:text-5xl">
                {headline}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                {description}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-end">
              <Link
                href={primaryHref}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-brand px-6 py-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-deep"
              >
                <span>{primaryLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/schedule-call"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-white px-6 py-3.5 text-sm font-semibold text-slate-ink transition-colors hover:border-emerald-brand hover:text-emerald-brand"
              >
                <Calendar className="h-4 w-4 text-emerald-brand" aria-hidden="true" />
                <span>Schedule a Discovery Call</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
