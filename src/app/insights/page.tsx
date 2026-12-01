import type { Metadata } from "next";
import { brandConfig } from "@/config/brand";
import { InsightsBrowser } from "@/components/InsightsBrowser";
import { FinalCtaSection } from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "Insights & Engineering Notes",
  description: `Technical essays, architecture guides, and product design notes from the ${brandConfig.name} engineering team.`,
  alternates: { canonical: "/insights" },
};

export default function InsightsPage() {
  return (
    <>
      <section className="relative border-b border-line bg-canvas bg-hero-glow pb-16 pt-16 text-slate-ink sm:pb-20 sm:pt-20">
        <div className="bg-grid-light absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-emerald-brand">
            Insights &amp; Technical Writing
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold tracking-tight text-slate-ink sm:text-5xl">
            Engineering Perspectives, Architecture Notes &amp; Product Thinking
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Practical guides on full-stack architecture, accessible UI
            systems, MVP scoping, and dependable AI workflows.
          </p>
        </div>
      </section>

      <section className="bg-surface py-16 text-slate-ink sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InsightsBrowser />
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
