import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  Film,
  MessageSquarePlus,
} from "lucide-react";
import { brandConfig } from "@/config/brand";
import { homeServices } from "@/data/services";
import { portfolioProjects } from "@/data/projects";
import { faqsData, testimonialsData } from "@/data/faqs";
import { HeroLiveShowcase } from "@/components/HeroLiveShowcase";
import { TechMarquee } from "@/components/TechMarquee";
import { ProcessStations } from "@/components/ProcessStations";
import { ProjectWalkthroughPlayer } from "@/components/ProjectWalkthroughPlayer";
import { ServiceIcon } from "@/components/ServiceIcon";
import { Reveal } from "@/components/MotionPrimitives";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FinalCtaSection } from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: {
    absolute: `${brandConfig.name} — ${brandConfig.tagline}`,
  },
  description:
    "We design, develop, and deliver custom websites, web applications, mobile apps, e-commerce platforms, SaaS products, and AI solutions.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="hero-ambient-glow relative border-b border-line bg-canvas pb-14 pt-10 text-slate-ink sm:pb-24 sm:pt-16">
        <div className="bg-grid-light absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="animate-fade-in-up min-w-0 lg:col-span-7">
              <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 shadow-warm-sm sm:gap-2.5 sm:px-4">
                <span
                  className="h-2 w-2 shrink-0 rounded-full bg-emerald-brand"
                  aria-hidden="true"
                />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-ink sm:text-xs sm:tracking-[0.14em]">
                  {brandConfig.tagline}
                </span>
              </div>

              <h1 className="mt-5 font-display text-[2rem] font-bold leading-[1.08] tracking-tight text-slate-ink sm:mt-6 sm:text-5xl lg:text-6xl lg:leading-[1.06]">
                Turning Bold Ideas Into{" "}
                <span className="text-emerald-brand">Powerful Digital</span>{" "}
                Experiences.
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:mt-6 sm:text-lg">
                We design, develop, and deliver digital solutions that help
                businesses innovate, operate smarter, and grow faster.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
                <Link
                  href="/start-a-project"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-slate-ink px-7 py-4 text-sm font-bold text-cream shadow-warm-md transition-all hover:bg-[#143A2C] hover:shadow-warm-lg sm:w-auto"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-lime-accent"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="/schedule-call"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-line bg-white px-6 py-4 text-sm font-bold text-slate-ink shadow-warm-sm transition-all hover:border-emerald-brand hover:text-emerald-brand sm:w-auto"
                >
                  <Calendar
                    className="h-4 w-4 text-emerald-brand"
                    aria-hidden="true"
                  />
                  <span>Schedule a Call</span>
                </Link>
                <Link
                  href="/work"
                  className="inline-flex w-full items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-slate-ink transition-colors hover:text-emerald-brand sm:w-auto sm:py-4"
                >
                  <span>Explore Our Work</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-5">
              <HeroLiveShowcase />
            </div>
          </div>
        </div>
      </section>

      {/* 2. TECH STACK MARQUEE */}
      <TechMarquee />

      {/* 3. WHAT WE DO — CORE SERVICES */}
      <section className="border-b border-line bg-white py-14 text-slate-ink sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-5 border-b border-line pb-7 md:flex-row md:items-end md:pb-8">
            <div className="min-w-0">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-emerald-brand">
                01 / What We Do
              </p>
              <h2 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-slate-ink sm:mt-3 sm:text-4xl">
                Software &amp; Digital Product Services
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-line bg-canvas px-5 py-2.5 text-sm font-semibold text-slate-ink shadow-warm-sm transition-colors hover:border-emerald-brand hover:text-emerald-brand"
            >
              <span>View all 12 services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4">
            {homeServices.map((service, idx) => (
              <Reveal key={service.slug} delay={idx * 0.04} className="min-w-0">
                <article className="group flex h-full flex-col justify-between rounded-2xl border border-line bg-canvas p-6 shadow-warm-sm transition-all duration-200 hover:-translate-y-1 hover:border-emerald-brand/50 hover:bg-white hover:shadow-warm-lg">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-white text-emerald-brand transition-colors group-hover:border-slate-ink group-hover:bg-slate-ink group-hover:text-lime-accent">
                        <ServiceIcon icon={service.icon} className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-xs font-semibold text-muted">
                        {service.code}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-lg font-bold text-slate-ink">
                      {service.shortTitle}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {service.shortDescription}
                    </p>

                    <ul className="mt-4 space-y-1.5 border-t border-line pt-4 text-xs text-slate-ink">
                      {service.capabilities.slice(0, 2).map((cap) => (
                        <li key={cap} className="flex items-start gap-2">
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-brand"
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
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-deep transition-transform group-hover:translate-x-0.5"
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

      {/* 4. HOW WE WORK — 7 CLEAR STAGES */}
      <section className="border-b border-line bg-cream py-14 text-slate-ink sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-5 border-b border-line pb-7 md:flex-row md:items-end md:pb-8">
            <div className="min-w-0">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-emerald-brand">
                02 / How We Work
              </p>
              <h2 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-slate-ink sm:mt-3 sm:text-4xl">
                From Idea to Launch — 7 Structured Stages
              </h2>
            </div>
            <Link
              href="/process"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-line bg-white px-5 py-2.5 text-sm font-semibold text-slate-ink shadow-warm-sm transition-colors hover:border-emerald-brand hover:text-emerald-brand"
            >
              <span>Full Process Details</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <ProcessStations />
        </div>
      </section>

      {/* 5. PAST PROJECTS (VIDEO / DEMO CASE STUDIES) */}
      <section className="border-b border-line bg-canvas py-14 text-slate-ink sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-5 border-b border-line pb-7 md:flex-row md:items-end md:pb-8">
            <div className="min-w-0">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-emerald-brand">
                03 / Our Past Work
              </p>
              <h2 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-slate-ink sm:mt-3 sm:text-4xl">
                Past Projects &amp; Live Screen Recordings
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-muted">
                Watch real screen-recorded walkthroughs of our live production
                platforms across clinical healthcare and SaaS UI/UX.
              </p>
            </div>
            <Link
              href="/work"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-line bg-white px-5 py-2.5 text-sm font-semibold text-slate-ink shadow-warm-sm transition-colors hover:border-emerald-brand hover:text-emerald-brand"
            >
              <span>Explore All Case Studies</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:mt-10 md:grid-cols-2 md:gap-8">
            {portfolioProjects.map((project, idx) => (
              <Reveal key={project.slug} delay={idx * 0.05} className="min-w-0">
                <article className="flex h-full min-w-0 flex-col justify-between rounded-3xl border border-line bg-white p-5 shadow-warm-sm transition-all hover:-translate-y-0.5 hover:border-emerald-brand/45 hover:shadow-warm-lg sm:p-6">
                  <div>
                    <ProjectWalkthroughPlayer project={project} compact />

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full border border-emerald-brand/25 bg-elevated px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-deep">
                        {project.sampleLabel}
                      </span>
                      <span className="font-mono text-xs text-muted">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-bold text-slate-ink">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {project.shortDescription}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-line bg-canvas px-3 py-1 font-mono text-[11px] font-medium text-slate-ink"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-line pt-5">
                    <Link
                      href={`/work/${project.slug}`}
                      className="inline-flex items-center gap-2 rounded-full bg-slate-ink px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-cream transition-all hover:bg-[#143A2C]"
                    >
                      <span>View Case Study</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 text-lime-accent"
                        aria-hidden="true"
                      />
                    </Link>
                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-slate-ink underline hover:text-emerald-brand"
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

      {/* 6. CLIENT SATISFACTION VIDEOS & REVIEWS */}
      <section className="border-b border-line bg-white py-14 text-slate-ink sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-line pb-6 md:flex-row md:items-end">
            <div className="min-w-0">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-emerald-brand">
                04 / Client Satisfaction &amp; Reviews
              </p>
              <h2 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-slate-ink sm:mt-3 sm:text-4xl">
                Client Feedback &amp; Video Testimonials
              </h2>
            </div>
            <Link
              href="/submit-review"
              className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-emerald-brand hover:underline"
            >
              <MessageSquarePlus className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Worked with us? Leave a Review</span>
            </Link>
          </div>

          {testimonialsData.length > 0 ? (
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {testimonialsData.map((t) => (
                <article
                  key={t.id}
                  className="flex flex-col justify-between rounded-2xl border border-line bg-canvas p-6 shadow-warm-sm"
                >
                  {t.videoUrl && (
                    <video
                      controls
                      preload="metadata"
                      poster={t.posterImage}
                      className="mb-4 aspect-video w-full rounded-xl bg-slate-ink object-cover"
                    >
                      <source src={t.videoUrl} />
                    </video>
                  )}
                  <blockquote className="text-sm leading-relaxed text-slate-ink">
                    &ldquo;{t.feedback}&rdquo;
                  </blockquote>
                  <footer className="mt-5 border-t border-line pt-4">
                    <p className="font-display text-sm font-bold text-slate-ink">
                      {t.clientName}
                    </p>
                    <p className="text-xs text-muted">
                      {t.company} &bull; {t.projectType}
                    </p>
                  </footer>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-3xl border border-dashed border-emerald-brand/35 bg-canvas p-6 shadow-warm-sm sm:mt-10 sm:p-10">
              <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
                <div className="min-w-0 lg:col-span-8">
                  <span className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-emerald-brand/25 bg-elevated px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-deep">
                    <Film className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    Video &amp; Written Reviews Ready
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold text-slate-ink">
                    Verified client reviews and satisfaction videos will appear
                    here.
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    We do not invent fake reviews or stock quotes. Upload real
                    client video testimonials to{" "}
                    <code className="text-slate-ink">public/reviews/</code> or
                    collect verified reviews directly through our portal.
                  </p>
                </div>
                <div className="flex min-w-0 flex-col gap-2.5 lg:col-span-4 lg:items-end">
                  <Link
                    href="/submit-review"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-slate-ink px-6 py-3 text-sm font-bold text-cream shadow-warm-sm transition-colors hover:bg-[#143A2C] sm:w-auto"
                  >
                    <span>Submit Client Review</span>
                    <ArrowUpRight
                      className="h-4 w-4 text-lime-accent"
                      aria-hidden="true"
                    />
                  </Link>
                  <Link
                    href="/schedule-call"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-line bg-white px-5 py-2.5 text-xs font-semibold text-slate-ink hover:border-emerald-brand hover:text-emerald-brand sm:w-auto"
                  >
                    <span>Schedule a Discovery Call</span>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 7. FAQ ACCORDION */}
      <section className="bg-canvas py-14 text-slate-ink sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-emerald-brand">
              05 / Common Questions
            </p>
            <h2 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-slate-ink sm:mt-3 sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-8 sm:mt-10">
            <FaqAccordion items={faqsData} />
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA */}
      <FinalCtaSection />
    </>
  );
}
