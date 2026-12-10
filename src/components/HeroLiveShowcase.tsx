"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Globe,
  Layers,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface PipelineItem {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  status: string;
  stack: string;
  href: string;
  icon: typeof Globe;
}

const pipelineItems: PipelineItem[] = [
  {
    id: "web",
    tag: "Custom Website",
    title: "Conversion-First Brand Websites",
    subtitle: "Next.js SSR, semantic SEO & crisp mobile performance",
    status: "Live",
    stack: "Next.js • Tailwind",
    href: "/services/website-development",
    icon: Globe,
  },
  {
    id: "webapp",
    tag: "Web Application",
    title: "Full-Stack SaaS & Client Portals",
    subtitle: "Role-scoped dashboards, REST APIs & PostgreSQL",
    status: "Active",
    stack: "TypeScript • Node.js",
    href: "/services/web-application-development",
    icon: Layers,
  },
  {
    id: "mobile",
    tag: "Mobile App",
    title: "Cross-Platform iOS & Android",
    subtitle: "Offline-tolerant sync & fluid thumb ergonomics",
    status: "Ready",
    stack: "Mobile • REST APIs",
    href: "/services/mobile-app-development",
    icon: Smartphone,
  },
  {
    id: "ai",
    tag: "AI Integration",
    title: "Grounded AI Copilots & Search",
    subtitle: "Citation-backed retrieval with Zod schema guardrails",
    status: "Verified",
    stack: "AI • PostgreSQL",
    href: "/services/ai-solutions",
    icon: Sparkles,
  },
  {
    id: "custom",
    tag: "Custom Software",
    title: "Tailored Operations & Automation",
    subtitle: "Clean domain workflows built around your business",
    status: "Live",
    stack: "Express • Docker",
    href: "/services/custom-software-development",
    icon: Cpu,
  },
];

export function HeroLiveShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (paused || reduceMotion) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % pipelineItems.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, [paused, reduceMotion]);

  return (
    <div
      className="relative w-full min-w-0 max-w-full"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Floating Top Badge */}
      <div className="animate-float-up mb-3 inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-line bg-white px-3.5 py-2 shadow-warm-md sm:gap-2.5 sm:px-4">
        <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
          <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-brand" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-brand" />
        </span>
        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-ink sm:text-[11px]">
          Live Engineering Workflow
        </span>
        <span className="rounded-full bg-lime-accent px-2 py-0.5 font-mono text-[10px] font-bold text-slate-ink">
          2026 Ready
        </span>
      </div>

      {/* Main Layered Feed Card */}
      <div className="min-w-0 rounded-3xl border border-line bg-white p-4 shadow-warm-xl sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3.5">
          <div className="min-w-0">
            <p className="font-display text-sm font-bold text-slate-ink">
              Duopreneur Delivery Stream
            </p>
            <p className="text-xs text-muted">
              Click any capability to inspect scope
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-elevated px-3 py-1 font-mono text-[11px] font-semibold text-emerald-deep">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            QA Verified
          </span>
        </div>

        <div className="mt-4 space-y-2.5">
          {pipelineItems.map((item, idx) => {
            const Icon = item.icon;
            const isActive = idx === activeIndex;
            return (
              <motion.div
                key={item.id}
                layout={!reduceMotion}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  "group cursor-pointer rounded-2xl border p-3.5 transition-all",
                  isActive
                    ? "border-emerald-brand/40 bg-elevated/85 shadow-warm-md"
                    : "border-line bg-cream/60 hover:border-emerald-brand/30 hover:bg-white"
                )}
              >
                <div className="flex min-w-0 items-start justify-between gap-2.5 sm:items-center sm:gap-3">
                  <div className="flex min-w-0 flex-1 items-start gap-2.5 sm:items-center sm:gap-3">
                    <span
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors sm:h-10 sm:w-10",
                        isActive
                          ? "border-emerald-brand bg-slate-ink text-lime-accent"
                          : "border-line bg-white text-emerald-brand"
                      )}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-deep">
                          {item.tag}
                        </span>
                        <span className="text-[10px] text-muted">
                          &bull; {item.stack}
                        </span>
                      </div>
                      <p className="mt-0.5 font-display text-sm font-bold leading-snug text-slate-ink">
                        {item.title}
                      </p>
                      {isActive && (
                        <p className="mt-0.5 text-xs leading-relaxed text-muted">
                          {item.subtitle}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10px] font-bold",
                        isActive
                          ? "bg-lime-accent text-slate-ink"
                          : "bg-white text-emerald-deep border border-line"
                      )}
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-emerald-brand"
                        aria-hidden="true"
                      />
                      {item.status}
                    </span>
                    {isActive && (
                      <Link
                        href={item.href}
                        aria-label={`Explore ${item.title}`}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-slate-ink text-white transition-transform hover:scale-105"
                      >
                        <ArrowUpRight className="h-3.5 w-3.5 text-lime-accent" />
                      </Link>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Live Footer Strip */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3.5 text-xs">
          <span className="inline-flex items-center gap-1.5 font-medium text-slate-ink">
            <CheckCircle2
              className="h-4 w-4 text-emerald-brand"
              aria-hidden="true"
            />
            Clean Codebase &bull; Full Ownership
          </span>
          <Link
            href="/start-a-project"
            className="font-mono text-[11px] font-semibold text-emerald-deep hover:underline"
          >
            Start scoping &rarr;
          </Link>
        </div>
      </div>

      {/* Subtle Floating Bottom Chip */}
      <div className="animate-float-down mt-3 flex justify-center sm:justify-end">
        <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-xs font-semibold text-slate-ink shadow-warm-md">
          <span className="h-2 w-2 shrink-0 rounded-full bg-lime-accent ring-2 ring-slate-ink/20" />
          <span>Weekly Staging Previews Included</span>
        </div>
      </div>
    </div>
  );
}
