import type { Metadata } from "next";
import { brandConfig } from "@/config/brand";
import { PortfolioBrowser } from "@/components/PortfolioBrowser";
import { FinalCtaSection } from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "Our Work & Case Studies",
  description: `Browse ${brandConfig.name}'s sample engineering case studies and reference architectures across web applications, e-commerce, SaaS, and AI.`,
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <section className="relative bg-ink pb-16 pt-16 text-white sm:pb-20 sm:pt-20">
        <div className="bg-grid-dark absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-lime">
            Portfolio &amp; Reference Architecture
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Selected Architectures &amp; Sample Case Studies
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Each entry below is an explicitly labeled sample case study
            demonstrating our problem-solving process, technology selection, and
            system structure. Verified client launches replace demo items as
            engagements conclude.
          </p>
        </div>
      </section>

      <section className="surface-light bg-paper py-16 text-ink-text sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PortfolioBrowser />
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
