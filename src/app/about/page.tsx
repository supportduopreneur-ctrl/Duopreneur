import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Code2, Compass, ShieldCheck, Users } from "lucide-react";
import { brandConfig } from "@/config/brand";
import { FinalCtaSection } from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${brandConfig.name}'s engineering philosophy, mission, values, and client partnership model.`,
  alternates: { canonical: "/about" },
};

const values = [
  {
    icon: Code2,
    title: "Craft Over Shortcuts",
    description:
      "We write readable, strongly typed, modular code that holds up long after initial launch.",
  },
  {
    icon: Compass,
    title: "Clarity Before Code",
    description:
      "Understanding the user workflow and business model upfront prevents wasted sprints and rework.",
  },
  {
    icon: ShieldCheck,
    title: "Honest Engineering",
    description:
      "We recommend the simplest stack that reliably solves your problem—never padding complexity or inventing claims.",
  },
  {
    icon: Users,
    title: "Long-Term Partnership",
    description:
      "We act as a dependable technical partner from first discovery workshop through post-launch evolution.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative bg-ink pb-16 pt-16 text-white sm:pb-20 sm:pt-20">
        <div className="bg-grid-dark absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-lime">
            About the Studio
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Independent engineers &amp; product designers building software that endures.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {brandConfig.description}
          </p>
        </div>
      </section>

      <section className="surface-light bg-paper py-16 text-ink-text sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-blue">
                Why We Started
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold text-ink-text">
                Bridging the gap between product vision and reliable execution.
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-dark">
                <p>
                  Too many startups and growing businesses get caught between
                  fragile no-code prototypes that hit a ceiling and bloated
                  agencies where senior architects disappear right after the
                  sales call.
                </p>
                <p>
                  We founded {brandConfig.name} to offer a sharper alternative:
                  direct collaboration with hands-on product designers and
                  full-stack engineers who treat your codebase, deadlines, and
                  user experience as their own craft.
                </p>
              </div>
            </div>

            <div className="grid gap-6 lg:col-span-6">
              <div className="border border-ink/12 bg-white p-7">
                <p className="font-mono text-xs uppercase tracking-wider text-blue">
                  Our Mission
                </p>
                <p className="mt-3 font-display text-xl font-bold text-ink-text">
                  Help founders and organizations turn bold digital ideas into
                  clean, maintainable, high-impact software products.
                </p>
              </div>
              <div className="border border-ink/12 bg-ink p-7 text-white">
                <p className="font-mono text-xs uppercase tracking-wider text-lime">
                  Our Vision
                </p>
                <p className="mt-3 font-display text-xl font-bold text-white">
                  Set the benchmark for transparent, high-craft independent
                  software engineering partnerships.
                </p>
              </div>
            </div>
          </div>

          {/* Values */}
          <div className="mt-20 border-t border-ink/12 pt-14">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-blue">
              Core Principles
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-ink-text">
              Our Values &amp; Approach to Engineering
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {values.map((val) => {
                const Icon = val.icon;
                return (
                  <div
                    key={val.title}
                    className="border border-ink/12 bg-white p-6"
                  >
                    <Icon className="h-5 w-5 text-blue" aria-hidden="true" />
                    <h3 className="mt-4 font-display text-lg font-bold text-ink-text">
                      {val.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-dark">
                      {val.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Extensible Team Section */}
          <div className="mt-20 border border-dashed border-ink/25 bg-white p-8 sm:p-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-blue">
                  Leadership &amp; Engineering Team
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-ink-text">
                  Studio Team Profiles
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-dark">
                  Our multidisciplinary core spans UI/UX architecture, Next.js &amp;
                  TypeScript frontend engineering, Node.js API design, and cloud
                  delivery. Individual partner bios and photos can be populated
                  directly here once studio branding is finalized.
                </p>
              </div>
              <Link
                href="/process"
                className="inline-flex shrink-0 items-center gap-2 bg-ink px-5 py-3 text-sm font-semibold text-white hover:bg-blue"
              >
                <span>See How We Work</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
