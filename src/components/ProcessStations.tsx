"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Check } from "lucide-react";
import { processSteps } from "@/data/process";
import { cn } from "@/lib/utils";

export function ProcessStations() {
  const [activeIdx, setActiveIdx] = useState(0);
  const reduceMotion = useReducedMotion();
  const activeStep = processSteps[activeIdx] ?? processSteps[0];

  return (
    <div className="mt-10 space-y-6">
      {/* Interactive Station Pills */}
      <div
        role="tablist"
        aria-label="Development process stages"
        className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7"
      >
        {processSteps.map((step, idx) => {
          const active = idx === activeIdx;
          return (
            <button
              key={step.number}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveIdx(idx)}
              className={cn(
                "group rounded-2xl border p-3.5 text-left transition-all last:col-span-2 sm:last:col-span-1",
                active
                  ? "border-slate-ink bg-slate-ink text-white shadow-warm-md"
                  : "border-line bg-white text-slate-ink hover:border-emerald-brand/50"
              )}
            >
              <span
                className={cn(
                  "block font-mono text-xs font-bold",
                  active ? "text-lime-accent" : "text-emerald-brand"
                )}
              >
                {step.number}
              </span>
              <span className="mt-1 block line-clamp-2 font-display text-xs font-bold leading-snug">
                {step.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Stage Detail Card */}
      <motion.div
        key={activeStep.number}
        initial={reduceMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        role="tabpanel"
        className="rounded-3xl border border-line bg-white p-5 shadow-warm-lg sm:p-10"
      >
        <div className="grid gap-6 lg:grid-cols-12 lg:items-center lg:gap-8">
          <div className="min-w-0 lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-elevated px-3.5 py-1 font-mono text-xs font-semibold text-emerald-deep">
              Stage {activeStep.number} of 07
            </span>
            <h3 className="mt-4 font-display text-2xl font-bold text-slate-ink sm:text-3xl">
              {activeStep.title}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-muted">
              {activeStep.summary}
            </p>
          </div>

          <div className="min-w-0 rounded-2xl border border-line bg-cream p-5 sm:p-6 lg:col-span-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-deep">
              Deliverables &amp; Collaboration
            </p>
            <ul className="mt-4 space-y-2.5">
              {activeStep.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm font-medium text-slate-ink"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-brand"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t border-line pt-4 text-xs text-muted">
              <strong className="text-slate-ink">Your involvement:</strong>{" "}
              {activeStep.clientInvolvement}
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
