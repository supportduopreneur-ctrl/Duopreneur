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
    <section className="relative overflow-hidden border-t border-line bg-cream py-20 text-slate-ink sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="hero-ambient-glow relative overflow-hidden rounded-3xl border border-line bg-white p-8 shadow-warm-xl sm:p-12 lg:p-16">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-2 rounded-full bg-elevated px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-deep">
                Your Vision, Our Technology
              </span>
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
                className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-ink px-7 py-4 text-sm font-bold text-cream shadow-warm-md transition-all hover:bg-[#143A2C] hover:shadow-warm-lg"
              >
                <span>{primaryLabel}</span>
                <ArrowUpRight className="h-4 w-4 text-lime-accent" aria-hidden="true" />
              </Link>
              <Link
                href="/schedule-call"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-cream px-6 py-3.5 text-sm font-semibold text-slate-ink transition-colors hover:border-emerald-brand hover:bg-white"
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
