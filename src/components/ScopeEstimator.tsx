"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Calendar, Layers } from "lucide-react";
import { cn } from "@/lib/utils";

type ProjectKind =
  | "Custom Website Development"
  | "Full-Stack Web Application Development"
  | "E-commerce Development"
  | "Mobile Application Development"
  | "AI-Powered Solutions";

type BuildScope = "mvp" | "growth" | "enterprise";

const projectKinds: {
  id: ProjectKind;
  label: string;
  baseWeeks: [number, number];
  summary: string;
}[] = [
  {
    id: "Custom Website Development",
    label: "Marketing Website",
    baseWeeks: [2, 4],
    summary: "Editorial brand site, SEO architecture, and lead-capture flows.",
  },
  {
    id: "Full-Stack Web Application Development",
    label: "Web App / SaaS",
    baseWeeks: [5, 10],
    summary: "Auth, role dashboards, REST APIs, and relational database.",
  },
  {
    id: "E-commerce Development",
    label: "E-commerce Store",
    baseWeeks: [4, 8],
    summary: "Custom storefront, variant catalog, cart, and payment webhooks.",
  },
  {
    id: "Mobile Application Development",
    label: "Mobile App",
    baseWeeks: [6, 12],
    summary: "iOS & Android cross-platform app with cloud API sync.",
  },
  {
    id: "AI-Powered Solutions",
    label: "AI Workflow / Hub",
    baseWeeks: [4, 8],
    summary: "Grounded retrieval, structured extraction, and human review UI.",
  },
];

const scopeLevels: {
  id: BuildScope;
  label: string;
  multiplier: number;
  team: string;
}[] = [
  {
    id: "mvp",
    label: "Focused v1 / MVP",
    multiplier: 1,
    team: "1 Senior Full-Stack Engineer + UI/UX Architect",
  },
  {
    id: "growth",
    label: "Custom Multi-Module",
    multiplier: 1.4,
    team: "2 Full-Stack Engineers + Product Designer",
  },
  {
    id: "enterprise",
    label: "Complex Integrations",
    multiplier: 1.8,
    team: "Dedicated Cross-Functional Engineering Pod",
  },
];

const optionalAddons = [
  { id: "uiux", label: "Custom UI/UX Design System", extraWeeks: 1 },
  { id: "integrations", label: "CRM / Payment / ERP APIs", extraWeeks: 1 },
  { id: "seo", label: "Technical SEO & GA4 Setup", extraWeeks: 1 },
] as const;

export function ScopeEstimator() {
  const [kind, setKind] = useState<ProjectKind>("Full-Stack Web Application Development");
  const [scope, setScope] = useState<BuildScope>("mvp");
  const [addons, setAddons] = useState<string[]>(["uiux"]);

  const toggleAddon = (id: string) => {
    setAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const estimate = useMemo(() => {
    const selectedKind =
      projectKinds.find((k) => k.id === kind) ?? projectKinds[0];
    const selectedScope =
      scopeLevels.find((s) => s.id === scope) ?? scopeLevels[0];

    const addonWeeks = optionalAddons
      .filter((a) => addons.includes(a.id))
      .reduce((sum, a) => sum + a.extraWeeks, 0);

    const minWeeks = Math.round(
      selectedKind.baseWeeks[0] * selectedScope.multiplier + addonWeeks
    );
    const maxWeeks = Math.round(
      selectedKind.baseWeeks[1] * selectedScope.multiplier + addonWeeks
    );

    const addonNames = optionalAddons
      .filter((a) => addons.includes(a.id))
      .map((a) => a.label);

    const briefNotes = `Estimated via Scope Planner: ${selectedKind.label} (${selectedScope.label}), ~${minWeeks}-${maxWeeks} weeks.${
      addonNames.length ? ` Included modules: ${addonNames.join(", ")}.` : ""
    }`;

    return {
      selectedKind,
      selectedScope,
      minWeeks,
      maxWeeks,
      briefNotes,
    };
  }, [kind, scope, addons]);

  return (
    <div className="border border-white/15 bg-ink-surface p-6 sm:p-8 lg:p-10">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="space-y-7 lg:col-span-7">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-lime">
              Interactive Scope Estimator
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              Plan Your Build Timeline in 15 Seconds
            </h2>
            <p className="mt-2 text-sm text-muted">
              Select what you&rsquo;re planning to get an indicative delivery
              cadence before booking a discovery call.
            </p>
          </div>

          {/* Step 1: Project Type */}
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-white/80">
              1. Product Type
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {projectKinds.map((item) => {
                const active = item.id === kind;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setKind(item.id)}
                    className={cn(
                      "min-h-10 border px-3.5 py-2 text-xs font-semibold transition-colors",
                      active
                        ? "border-lime bg-lime text-ink"
                        : "border-white/15 bg-ink text-white/85 hover:border-lime/50"
                    )}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Complexity */}
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-white/80">
              2. Build Depth
            </p>
            <div className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
              {scopeLevels.map((level) => {
                const active = level.id === scope;
                return (
                  <button
                    key={level.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setScope(level.id)}
                    className={cn(
                      "border p-3 text-left text-xs font-semibold transition-colors",
                      active
                        ? "border-blue bg-blue/20 text-white"
                        : "border-white/15 bg-ink text-white/80 hover:border-white/35"
                    )}
                  >
                    {level.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Optional Modules */}
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-white/80">
              3. Optional Modules
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {optionalAddons.map((addon) => {
                const active = addons.includes(addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleAddon(addon.id)}
                    className={cn(
                      "min-h-10 border px-3.5 py-2 text-xs font-medium transition-colors",
                      active
                        ? "border-lime/70 bg-lime/15 text-lime"
                        : "border-white/15 bg-ink text-muted hover:text-white"
                    )}
                  >
                    {active ? "✓ " : "+ "}
                    {addon.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Live Output Panel */}
        <div className="flex flex-col justify-between border border-white/15 bg-ink p-6 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-lime">
                <Layers className="h-4 w-4" aria-hidden="true" />
                Indicative Delivery Plan
              </span>
            </div>

            <div className="mt-5">
              <p className="font-mono text-xs text-muted">
                Estimated Delivery Window
              </p>
              <p className="mt-1 font-display text-4xl font-bold text-white">
                {estimate.minWeeks}–{estimate.maxWeeks}{" "}
                <span className="text-xl font-medium text-lime">Weeks</span>
              </p>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                {estimate.selectedKind.summary}
              </p>
            </div>

            <div className="mt-6 space-y-3 border-t border-white/10 pt-4 text-xs">
              <div>
                <span className="font-mono uppercase text-blue">
                  Recommended Pod
                </span>
                <p className="mt-0.5 font-medium text-white">
                  {estimate.selectedScope.team}
                </p>
              </div>
              <div>
                <span className="font-mono uppercase text-blue">
                  Milestone Cadence
                </span>
                <p className="mt-0.5 text-muted">
                  Weekly staging previews + Discovery, Design, Engineering, QA
                  &amp; Launch handoff.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
            <Link
              href={`/start-a-project?service=${encodeURIComponent(
                kind
              )}&notes=${encodeURIComponent(estimate.briefNotes)}`}
              className="flex w-full items-center justify-center gap-2 bg-lime px-5 py-3 text-sm font-semibold text-ink hover:bg-white"
            >
              <span>Pre-Fill Project Brief</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/schedule-call"
              className="flex w-full items-center justify-center gap-2 border border-white/20 px-5 py-3 text-sm font-medium text-white hover:border-lime hover:text-lime"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>Book a 30-Min Discovery Call</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
