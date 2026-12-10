import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { brandConfig } from "@/config/brand";
import { getServiceBySlug, servicesData } from "@/data/services";
import { getProjectBySlug } from "@/data/projects";
import { ServiceIcon } from "@/components/ServiceIcon";
import { FinalCtaSection } from "@/components/FinalCtaSection";

export function generateStaticParams() {
  return servicesData.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Service Not Found" };
  }

  return {
    title: service.title,
    description: service.shortDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.title} | ${brandConfig.name}`,
      description: service.shortDescription,
      url: `${brandConfig.siteUrl}/services/${service.slug}`,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const relatedProjects = service.relatedProjectSlugs
    .map((s) => getProjectBySlug(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.shortDescription,
    provider: {
      "@type": "Organization",
      name: brandConfig.legalName,
      url: brandConfig.siteUrl,
    },
    url: `${brandConfig.siteUrl}/services/${service.slug}`,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: brandConfig.siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: `${brandConfig.siteUrl}/services`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: service.title,
        item: `${brandConfig.siteUrl}/services/${service.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="relative border-b border-line bg-canvas bg-hero-glow pb-16 pt-14 text-slate-ink sm:pb-20 sm:pt-16">
        <div className="bg-grid-light absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-muted hover:text-emerald-brand"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to All Services</span>
          </Link>

          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-brand/30 bg-elevated text-emerald-brand">
                  <ServiceIcon icon={service.icon} className="h-5 w-5" />
                </span>
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-brand">
                  Service {service.code}
                </span>
              </div>

              <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-slate-ink sm:text-5xl">
                {service.title}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                {service.tagline}
              </p>
            </div>

            <div className="lg:col-span-4 lg:text-right">
              <Link
                href={`/start-a-project?service=${encodeURIComponent(service.title)}`}
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-brand px-6 py-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-deep"
              >
                <span>Request Consultation</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 text-slate-ink sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="min-w-0 space-y-10 lg:col-span-7">
              <div>
                <h2 className="font-display text-2xl font-bold text-slate-ink">
                  How We Approach {service.shortTitle}
                </h2>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-muted">
                  {service.detailedExplanation.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-line bg-white p-6 shadow-xs sm:p-8">
                <h2 className="font-display text-xl font-bold text-slate-ink">
                  Business Benefits
                </h2>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {service.businessBenefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2.5 text-sm text-slate-ink"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-brand"
                        aria-hidden="true"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-display text-xl font-bold text-slate-ink">
                  Typical Use Cases
                </h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {service.useCases.map((useCase) => (
                    <div
                      key={useCase}
                      className="rounded-xl border border-line bg-white px-4 py-3 text-sm font-medium text-slate-ink"
                    >
                      {useCase}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <aside className="min-w-0 space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-line bg-white p-6 shadow-xs">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-brand">
                  Core Capabilities
                </p>
                <ul className="mt-4 space-y-3">
                  {service.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-start gap-2.5 border-b border-line pb-3 text-sm text-slate-ink last:border-b-0 last:pb-0"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-brand"
                        aria-hidden="true"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-line bg-white p-6 shadow-xs">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-cobalt">
                  Supported Technologies
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {service.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-line bg-surface px-3 py-1.5 font-mono text-xs font-medium text-slate-ink"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {relatedProjects.length > 0 && (
                <div className="rounded-2xl border border-line bg-white p-6 shadow-xs">
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-brand">
                    Related Case Studies
                  </p>
                  <div className="mt-4 space-y-3">
                    {relatedProjects.map((project) => (
                      <Link
                        key={project.slug}
                        href={`/work/${project.slug}`}
                        className="block rounded-xl border border-line bg-surface p-4 transition-colors hover:border-emerald-brand"
                      >
                        <span className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-deep">
                          {project.sampleLabel}
                        </span>
                        <span className="mt-1 block font-display text-base font-bold text-slate-ink">
                          {project.title}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>

      <FinalCtaSection
        headline={`Planning a ${service.shortTitle} Project?`}
        description="Share your goals, timeline, and technical context—we will help you map out a clean, realistic engineering plan."
        primaryHref={`/start-a-project?service=${encodeURIComponent(service.title)}`}
      />
    </>
  );
}
