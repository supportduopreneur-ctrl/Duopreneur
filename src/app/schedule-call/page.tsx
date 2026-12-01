import type { Metadata } from "next";
import { brandConfig } from "@/config/brand";
import { CallSchedulerForm } from "@/components/CallSchedulerForm";

export const metadata: Metadata = {
  title: "Schedule a Discovery Call",
  description: `Book a 15, 30, or 45-minute technical discovery call with ${brandConfig.name} to discuss your website, web app, mobile, SaaS, or AI project.`,
  alternates: { canonical: "/schedule-call" },
};

export default function ScheduleCallPage() {
  return (
    <>
      <section className="relative border-b border-line bg-canvas bg-hero-glow pb-14 pt-16 text-slate-ink sm:pb-16 sm:pt-20">
        <div className="bg-grid-light absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-emerald-brand">
            Direct Engineering Consultation
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-slate-ink sm:text-5xl">
            Schedule a Discovery Call
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Choose a convenient day, time slot, and meeting format. No sales
            pressure—you will speak directly with our product &amp; engineering
            leads.
          </p>
        </div>
      </section>

      <section className="bg-surface py-14 text-slate-ink sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <CallSchedulerForm />
        </div>
      </section>
    </>
  );
}
