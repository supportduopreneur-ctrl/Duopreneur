import { Suspense } from "react";
import type { Metadata } from "next";
import { brandConfig } from "@/config/brand";
import { ProjectWizardForm } from "@/components/ProjectWizardForm";

export const metadata: Metadata = {
  title: "Start a Project",
  description: `Scope your custom website, web application, mobile app, SaaS, or AI build with ${brandConfig.name} in 5 clear steps.`,
  alternates: { canonical: "/start-a-project" },
};

export default function StartAProjectPage() {
  return (
    <>
      <section className="relative border-b border-line bg-canvas bg-hero-glow pb-14 pt-16 text-slate-ink sm:pb-16 sm:pt-20">
        <div className="bg-grid-light absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-emerald-brand">
            Guided Project Scoping
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-slate-ink sm:text-5xl">
            Start Your Project
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Complete this 5-step brief so our engineering team can prepare a
            relevant architecture approach, timeline, and estimate before we
            meet.
          </p>
        </div>
      </section>

      <section className="bg-surface py-14 text-slate-ink sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Suspense
            fallback={
              <div className="rounded-2xl border border-line bg-white p-10 text-sm text-muted">
                Loading project planner...
              </div>
            }
          >
            <ProjectWizardForm />
          </Suspense>
        </div>
      </section>
    </>
  );
}
