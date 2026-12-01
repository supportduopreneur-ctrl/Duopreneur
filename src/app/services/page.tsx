import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { brandConfig } from "@/config/brand";
import { servicesData } from "@/data/services";
import { ServiceIcon } from "@/components/ServiceIcon";
import { FinalCtaSection } from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "Services",
  description: `Explore ${brandConfig.name}'s software development services across custom websites, web apps, mobile apps, e-commerce, SaaS, UI/UX design, backend APIs, and AI solutions.`,
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <section className="relative border-b border-line bg-canvas bg-hero-glow pb-16 pt-16 text-slate-ink sm:pb-20 sm:pt-20">
        <div className="bg-grid-light absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-emerald-brand">
            Capabilities Overview
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold tracking-tight text-slate-ink sm:text-5xl">
            Full-Lifecycle Software Engineering &amp; Digital Product Services
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            From initial UX architecture and custom websites to multi-tenant
            SaaS platforms, mobile apps, and practical AI integrations—every
            capability is engineered for maintainability and measurable business
            value.
          </p>
        </div>
      </section>

      <section className="bg-surface py-16 text-slate-ink sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {servicesData.map((service) => (
              <article
                key={service.slug}
                className="group flex flex-col justify-between rounded-2xl border border-line bg-white p-7 shadow-xs transition-all hover:border-emerald-brand/50 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-line pb-4">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface text-emerald-brand transition-colors group-hover:bg-emerald-brand group-hover:text-white">
                      <ServiceIcon icon={service.icon} className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs font-medium text-muted">
                      {service.code}
                    </span>
                  </div>

                  <h2 className="mt-5 font-display text-xl font-bold text-slate-ink">
                    {service.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {service.shortDescription}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-line pt-4 text-xs text-slate-ink">
                    {service.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-brand"
                          aria-hidden="true"
                        />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {service.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-line bg-surface px-2 py-0.5 font-mono text-[11px] text-slate-ink"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-ink hover:text-emerald-brand"
                  >
                    <span>Explore Service</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href={`/start-a-project?service=${encodeURIComponent(service.title)}`}
                    className="font-mono text-xs font-semibold text-emerald-brand hover:underline"
                  >
                    Request Scope
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
