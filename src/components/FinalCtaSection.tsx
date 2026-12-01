import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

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
    <section className="relative overflow-hidden border-t border-white/10 bg-ink py-20 text-white sm:py-24">
      <div className="bg-grid-dark absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="border border-white/15 bg-ink-surface p-8 sm:p-12 lg:p-16">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-lime">
                Ready to Collaborate
              </p>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                {headline}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                {description}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-end">
              <Link
                href={primaryHref}
                className="inline-flex items-center justify-center gap-2 bg-lime px-6 py-4 text-sm font-semibold text-ink transition-colors hover:bg-white"
              >
                <span>{primaryLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/schedule-call"
                className="inline-flex items-center justify-center gap-2 border border-white/20 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:border-lime hover:text-lime"
              >
                <span>Schedule a Discovery Call</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
