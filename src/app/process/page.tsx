import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { brandConfig } from "@/config/brand";
import { processSteps } from "@/data/process";
import { FinalCtaSection } from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "Our Development Process",
  description: `How ${brandConfig.name} takes software projects from initial discovery and UX architecture through engineering, QA, launch, and long-term support.`,
  alternates: { canonical: "/process" },
};

export default function ProcessPage() {
  return (
    <>
      <section className="relative border-b border-white/10 bg-ink pb-16 pt-16 text-white sm:pb-20 sm:pt-20">
        <div className="bg-grid-dark absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-lime">
            Execution Blueprint
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            A Transparent 7-Stage Process From Concept to Production
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Predictable software delivery comes from structured milestones,
            early architectural clarity, and continuous staging visibility.
          </p>
        </div>
      </section>

      <section className="bg-ink py-16 text-white sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <ol className="space-y-6">
            {processSteps.map((step) => (
              <li
                key={step.number}
                className="border border-white/10 bg-ink-surface p-6 sm:p-8"
              >
                <div className="grid gap-6 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <span className="font-mono text-sm font-bold text-lime">
                      Phase {step.number}
                    </span>
                    <h2 className="mt-2 font-display text-2xl font-bold text-white">
                      {step.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {step.summary}
                    </p>
                  </div>

                  <div className="border-t border-white/10 pt-5 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                    <p className="font-mono text-xs uppercase tracking-wider text-white">
                      Key Deliverables
                    </p>
                    <ul className="mt-3 space-y-2">
                      {step.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-white/90"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-lime"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5 border-t border-white/10 pt-4">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-blue">
                        Client Collaboration
                      </p>
                      <p className="mt-1 text-sm text-white/85">
                        {step.clientInvolvement}
                      </p>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border border-lime/30 bg-ink-elevated p-8 text-white">
            <div>
              <h2 className="font-display text-2xl font-bold">
                Ready for Phase 01: Discovery?
              </h2>
              <p className="mt-1 text-sm text-muted">
                Share your goals via our guided project brief or schedule a
                discovery call directly.
              </p>
            </div>
            <Link
              href="/start-a-project"
              className="inline-flex items-center gap-2 bg-lime px-5 py-3 text-sm font-semibold text-ink hover:bg-white"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
