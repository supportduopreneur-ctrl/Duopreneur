import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  Code2,
  Compass,
  Layers,
  MessageSquarePlus,
  ShieldCheck,
} from "lucide-react";
import { brandConfig } from "@/config/brand";
import { homeServices } from "@/data/services";
import { portfolioProjects } from "@/data/projects";
import { processSteps, whyChooseUs } from "@/data/process";
import { techStackGroups } from "@/data/tech-stack";
import { faqsData, testimonialsData } from "@/data/faqs";
import { HeroArchitectureVisual } from "@/components/HeroArchitectureVisual";
import { ProjectWalkthroughPlayer } from "@/components/ProjectWalkthroughPlayer";
import { ScopeEstimator } from "@/components/ScopeEstimator";
import { ServiceIcon } from "@/components/ServiceIcon";
import { Reveal } from "@/components/MotionPrimitives";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FinalCtaSection } from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: `${brandConfig.name} — Custom Software, Web & AI Engineering Studio`,
  description:
    "We design, develop, and deliver custom websites, web applications, mobile apps, e-commerce platforms, SaaS products, and AI solutions.",
  alternates: { canonical: "/" },
};

const trustPillars = [
  {
    icon: ShieldCheck,
    title: "Quality-Driven Development",
    description:
      "Clean architecture, strict type safety, and disciplined code reviews built into every milestone.",
  },
  {
    icon: Code2,
    title: "Modern Technology",
    description:
      "Proven web, API, database, and cloud tooling chosen for longevity rather than short-lived hype.",
  },
  {
    icon: Compass,
    title: "Client-Focused Approach",
    description:
      "Direct communication with the engineers building your product and transparent staging reviews.",
  },
  {
    icon: Layers,
    title: "Scalable Solutions",
    description:
      "Modular foundations designed to launch lean v1 products and grow cleanly with real user demand.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-white/10 bg-ink pb-20 pt-14 text-white sm:pb-24 sm:pt-20">
        <div className="bg-grid-dark absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 border border-white/15 bg-ink-surface px-3 py-1.5">
                <span className="h-2 w-2 bg-lime" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-white/90">
                  Accepting New Client Projects
                </span>
              </div>

              <h1 className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
                Turning Bold Ideas Into Powerful Digital Experiences.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                We design, develop, and deliver digital solutions that help
                businesses innovate, operate smarter, and grow faster.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Link
                  href="/start-a-project"
                  className="inline-flex items-center justify-center gap-2 bg-lime px-6 py-4 text-sm font-semibold text-ink transition-colors hover:bg-white"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/schedule-call"
                  className="inline-flex items-center justify-center gap-2 border border-blue/60 bg-blue/15 px-6 py-4 text-sm font-semibold text-white transition-colors hover:border-lime hover:bg-blue/25"
                >
                  <Calendar className="h-4 w-4 text-lime" aria-hidden="true" />
                  <span>Schedule a Call</span>
                </Link>
                <Link
                  href="/work"
                  className="inline-flex items-center justify-center gap-2 border border-white/20 px-6 py-4 text-sm font-medium text-white transition-colors hover:border-lime hover:text-lime"
                >
                  <span>Explore Our Work</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-lime">
                    Full-Stack
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    Web, Mobile &amp; APIs
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-blue">
                    Tailored
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    Zero generic templates
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-white">
                    Partnership
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    Discovery to support
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroArchitectureVisual />
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST / INTRODUCTION */}
      <section className="border-b border-white/10 bg-ink-surface py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-lime">
                01 / Studio Positioning
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Software engineered for clarity, durability, and business momentum.
              </h2>
            </div>
            <div className="lg:col-span-7">
              <p className="text-base leading-relaxed text-muted sm:text-lg">
                We partner with startups, growing businesses, and independent
                founders to turn complex product ideas into reliable digital
                systems. Rather than chasing shortcuts or surface polish alone,
                we focus on sound engineering, thoughtful UI/UX, and long-term
                technical ownership.
              </p>

              <div className="mt-10 grid gap-5 sm:grid-cols-2">
                {trustPillars.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className="border border-white/10 bg-ink p-5"
                    >
                      <Icon
                        className="h-5 w-5 text-lime"
                        aria-hidden="true"
                      />
                      <h3 className="mt-3 font-display text-base font-bold text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        {pillar.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVICES */}
      <section className="border-b border-white/10 bg-ink py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-lime">
                02 / Capabilities
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                End-to-End Digital Product Services
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-lime hover:underline"
            >
              <span>View all 12 capabilities</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {homeServices.map((service, idx) => (
              <Reveal key={service.slug} delay={idx * 0.04}>
                <article className="group flex h-full flex-col justify-between border border-white/10 bg-ink-surface p-6 transition-colors duration-200 hover:border-lime/60 hover:bg-ink-elevated">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center border border-white/15 bg-ink text-lime transition-colors group-hover:border-lime">
                        <ServiceIcon icon={service.icon} className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-xs text-muted">
                        {service.code}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-lg font-bold text-white">
                      {service.shortTitle}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {service.shortDescription}
                    </p>

                    <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-4 text-xs text-white/80">
                      {service.capabilities.slice(0, 3).map((cap) => (
                        <li key={cap} className="flex items-start gap-2">
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-lime"
                            aria-hidden="true"
                          />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-2">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-wider text-lime transition-transform group-hover:translate-x-0.5"
                    >
                      <span>Learn More</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FEATURED PROJECTS WITH INTERACTIVE SCREEN-RECORDING WALKTHROUGHS */}
      <section className="border-b border-white/10 bg-ink-surface py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-lime">
                03 / Featured Work &amp; Walkthroughs
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Interactive Project Walkthroughs &amp; Case Studies
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-muted">
                Inspect sample product workflows with our interactive player—and
                swap in real client MP4/WebM screen recordings anytime as new
                builds ship.
              </p>
            </div>
            <Link
              href="/work"
              className="inline-flex items-center gap-2 text-sm font-semibold text-lime hover:underline"
            >
              <span>Explore All Case Studies</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {portfolioProjects.map((project, idx) => (
              <Reveal key={project.slug} delay={idx * 0.05}>
                <article className="flex h-full flex-col justify-between border border-white/10 bg-ink p-6 transition-colors hover:border-lime/50">
                  <div>
                    <ProjectWalkthroughPlayer project={project} compact />

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                      <span className="border border-blue/40 bg-blue/15 px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-white">
                        {project.sampleLabel}
                      </span>
                      <span className="font-mono text-xs text-muted">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-bold text-white">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {project.shortDescription}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="border border-white/12 bg-ink-surface px-2.5 py-1 font-mono text-[11px] text-white/85"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-white/10 pt-5">
                    <Link
                      href={`/work/${project.slug}`}
                      className="inline-flex items-center gap-2 bg-lime px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-ink transition-colors hover:bg-white"
                    >
                      <span>View Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-white underline hover:text-lime"
                      >
                        <span>Live Website</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CREATIVE INTERACTIVE SCOPE ESTIMATOR */}
      <section className="border-b border-white/10 bg-ink py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScopeEstimator />
        </div>
      </section>

      {/* 6. WHY CHOOSE US */}
      <section className="border-b border-white/10 bg-ink-surface py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-lime">
                04 / Why Partner With Us
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Engineering discipline built for long-term reliability.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                We focus on the fundamentals that actually govern software
                success after launch day: maintainability, performance, clear
                communication, and dependable support.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
              {whyChooseUs.map((item) => (
                <div
                  key={item.code}
                  className="border border-white/10 bg-ink p-6"
                >
                  <span className="font-mono text-xs text-lime">
                    {item.code}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. DEVELOPMENT PROCESS TIMELINE */}
      <section className="border-b border-white/10 bg-ink py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-lime">
                05 / Delivery Methodology
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Our 7-Stage Development Process
              </h2>
            </div>
            <Link
              href="/process"
              className="inline-flex items-center gap-2 text-sm font-semibold text-lime hover:underline"
            >
              <span>Explore Full Process</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, idx) => (
              <Reveal key={step.number} delay={idx * 0.04}>
                <li className="flex h-full flex-col justify-between border border-white/10 bg-ink-surface p-6">
                  <div>
                    <div className="flex items-center justify-between border-b border-white/10 pb-3">
                      <span className="font-mono text-sm font-bold text-lime">
                        {step.number}
                      </span>
                      <span className="h-2 w-2 bg-blue" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {step.summary}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 8. TECHNOLOGY STACK */}
      <section className="border-b border-white/10 bg-ink-surface py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-lime">
              06 / Supported Stack
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Technologies We Engineer With
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Every tool listed below is actively supported across our
              production architectures—no padded buzzword grids.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {techStackGroups.map((group) => (
              <div
                key={group.category}
                className="border border-white/10 bg-ink p-6"
              >
                <h3 className="font-display text-lg font-bold text-white">
                  {group.category}
                </h3>
                <p className="mt-1 text-xs text-muted">{group.summary}</p>
                <ul className="mt-5 divide-y divide-white/10 border-t border-white/10">
                  {group.items.map((tech) => (
                    <li
                      key={tech.name}
                      className="flex items-center justify-between py-2.5 text-sm"
                    >
                      <span className="font-medium text-white">{tech.name}</span>
                      <span className="font-mono text-[11px] text-muted">
                        {tech.role}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. TESTIMONIALS & VERIFIED REVIEW COLLECTION */}
      <section className="border-b border-white/10 bg-ink py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-lime">
                07 / Client Feedback
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Verified Client Partnerships &amp; Reviews
              </h2>
            </div>
            <Link
              href="/submit-review"
              className="inline-flex items-center gap-2 text-sm font-semibold text-lime hover:underline"
            >
              <MessageSquarePlus className="h-4 w-4" aria-hidden="true" />
              <span>Worked with us? Leave a Review</span>
            </Link>
          </div>

          {testimonialsData.length > 0 ? (
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {testimonialsData.map((t) => (
                <blockquote
                  key={t.id}
                  className="border border-white/10 bg-ink-surface p-6"
                >
                  <p className="text-sm leading-relaxed text-white/90">
                    &ldquo;{t.feedback}&rdquo;
                  </p>
                  <footer className="mt-5 border-t border-white/10 pt-4">
                    <p className="font-display text-sm font-bold text-white">
                      {t.clientName}
                    </p>
                    <p className="text-xs text-muted">
                      {t.company} &bull; {t.projectType}
                    </p>
                  </footer>
                </blockquote>
              ))}
            </div>
          ) : (
            <div className="mt-10 border border-dashed border-white/20 bg-ink-surface p-8 sm:p-10">
              <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-8">
                  <span className="inline-block border border-blue/40 bg-blue/15 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-white">
                    Verified Reviews Only
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold text-white">
                    Client project reviews are collected directly and published
                    after verification.
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    We never fabricate client quotes or synthetic ratings. Past
                    and active clients can submit structured feedback about
                    their build via our review portal, and verified reviews
                    appear here.
                  </p>
                </div>
                <div className="flex flex-col gap-2.5 lg:col-span-4 lg:items-end">
                  <Link
                    href="/submit-review"
                    className="inline-flex items-center gap-2 bg-lime px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-white"
                  >
                    <span>Submit Client Review</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/schedule-call"
                    className="inline-flex items-center gap-2 border border-white/20 px-5 py-2.5 text-xs font-medium text-white hover:border-lime hover:text-lime"
                  >
                    <span>Schedule a Discovery Call</span>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 10. FAQ ACCORDION */}
      <section className="bg-ink-surface py-20 text-white sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-lime">
              08 / Common Questions
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-10">
            <FaqAccordion items={faqsData} />
          </div>
        </div>
      </section>

      {/* 11. FINAL CTA */}
      <FinalCtaSection />
    </>
  );
}
