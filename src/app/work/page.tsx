import type { Metadata } from "next";
import { brandConfig } from "@/config/brand";
import { PortfolioBrowser } from "@/components/PortfolioBrowser";
import { FinalCtaSection } from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "Our Work & Case Studies",
  description: `Browse ${brandConfig.name}'s sample engineering case studies, interactive project walkthroughs, and reference architectures.`,
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <section className="relative border-b border-line bg-canvas bg-hero-glow pb-16 pt-16 text-slate-ink sm:pb-20 sm:pt-20">
        <div className="bg-grid-light absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-emerald-brand">
            Portfolio &amp; Walkthroughs
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold tracking-tight text-slate-ink sm:text-5xl">
            Selected Architectures &amp; Interactive Project Walkthroughs
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Play step-by-step interactive walkthroughs or review each sample
            case study&rsquo;s architecture and technology choices. Verified
            client launches and screen recordings replace demo items as projects
            ship.
          </p>
        </div>
      </section>

      <section className="bg-surface py-16 text-slate-ink sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PortfolioBrowser />
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
