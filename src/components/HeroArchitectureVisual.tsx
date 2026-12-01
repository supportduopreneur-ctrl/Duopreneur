"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

interface LayerSpec {
  id: string;
  index: string;
  label: string;
  stack: string;
  detail: string;
  codePreview: string;
  accent: "lime" | "blue";
}

const layers: LayerSpec[] = [
  {
    id: "interface",
    index: "01",
    label: "Interface Layer",
    stack: "Next.js • React • TypeScript • Tailwind",
    detail:
      "Server-rendered routes, accessible forms, and crisp typographic hierarchy tuned for fast mobile loads.",
    codePreview: `export async function Page() {\n  return <ProductShell surface="ink" />\n}`,
    accent: "lime",
  },
  {
    id: "api",
    index: "02",
    label: "API & Validation",
    stack: "Node.js • Express • REST • Zod",
    detail:
      "Schema-validated endpoints, input sanitization, rate limiting, and predictable error contracts.",
    codePreview: `const parsed = enquirySchema.safeParse(body);\nif (!parsed.success) return NextResponse.json(..., { status: 400 });`,
    accent: "blue",
  },
  {
    id: "data",
    index: "03",
    label: "Persistence Layer",
    stack: "PostgreSQL • Supabase • MongoDB • MySQL",
    detail:
      "Normalized schemas, indexed queries, and clean migration paths built for long-term data integrity.",
    codePreview: `CREATE TABLE project_enquiries (\n  id UUID PRIMARY KEY,\n  created_at TIMESTAMPTZ DEFAULT NOW()\n);`,
    accent: "lime",
  },
  {
    id: "infra",
    index: "04",
    label: "Delivery & Infra",
    stack: "Docker • GitHub • CI/CD • Cloud",
    detail:
      "Automated linting, type checks, containerized builds, and observable production deployments.",
    codePreview: `steps:\n  - run: npm run lint && npm run build\n  - run: docker compose up -d`,
    accent: "blue",
  },
];

export function HeroArchitectureVisual() {
  const [activeId, setActiveId] = useState<string>("interface");
  const reduceMotion = useReducedMotion();
  const activeLayer = layers.find((l) => l.id === activeId) ?? layers[0];

  return (
    <div
      className="relative border border-white/15 bg-ink-surface p-5 sm:p-6"
      aria-label="Interactive software architecture schematic"
    >
      {/* Top Blueprint Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 bg-lime" aria-hidden="true" />
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-white">
            System Blueprint
          </span>
        </div>
        <span className="font-mono text-[11px] text-muted">
          4-Tier Modular Stack
        </span>
      </div>

      {/* Geometric SVG Architecture Diagram */}
      <div className="relative my-5 border border-white/10 bg-ink p-4">
        <svg
          viewBox="0 0 420 120"
          className="h-28 w-full"
          role="img"
          aria-label="Modular software system nodes connected from interface to cloud infrastructure"
        >
          {/* Connection Rails */}
          <line
            x1="56"
            y1="60"
            x2="364"
            y2="60"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          {!reduceMotion && (
            <motion.circle
              r="3.5"
              cy="60"
              fill="#C7F36B"
              initial={{ cx: 56 }}
              animate={{ cx: [56, 158, 262, 364] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          )}

          {layers.map((layer, idx) => {
            const x = 56 + idx * 103;
            const isSelected = layer.id === activeId;
            const strokeColor =
              layer.accent === "lime" ? "#C7F36B" : "#5B6CFF";
            return (
              <g key={layer.id}>
                <rect
                  x={x - 32}
                  y={28}
                  width="64"
                  height="64"
                  rx="4"
                  fill={isSelected ? "#1C2836" : "#101820"}
                  stroke={isSelected ? strokeColor : "rgba(255,255,255,0.22)"}
                  strokeWidth={isSelected ? "2" : "1"}
                />
                <text
                  x={x}
                  y={55}
                  textAnchor="middle"
                  fill={isSelected ? strokeColor : "#9BA5AC"}
                  fontSize="11"
                  fontFamily="monospace"
                >
                  {layer.index}
                </text>
                <text
                  x={x}
                  y={74}
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="10"
                  fontFamily="sans-serif"
                >
                  {layer.label.split(" ")[0]}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Interactive Layer Selectors */}
      <div
        role="tablist"
        aria-label="Architecture layers"
        className="grid grid-cols-2 gap-2 sm:grid-cols-4"
      >
        {layers.map((layer) => {
          const selected = layer.id === activeId;
          return (
            <button
              key={layer.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveId(layer.id)}
              className={cn(
                "border px-3 py-2 text-left transition-colors",
                selected
                  ? "border-lime bg-ink-elevated text-white"
                  : "border-white/10 bg-ink text-muted hover:border-white/25 hover:text-white"
              )}
            >
              <span className="block font-mono text-[10px] text-lime">
                {layer.index}
              </span>
              <span className="mt-0.5 block text-xs font-medium">
                {layer.label.split(" ")[0]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Layer Detail & Code Snippet */}
      <div
        role="tabpanel"
        className="mt-4 border border-white/10 bg-ink p-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-display text-sm font-semibold text-white">
            {activeLayer.label}
          </p>
          <span
            className={cn(
              "font-mono text-[11px]",
              activeLayer.accent === "lime" ? "text-lime" : "text-blue"
            )}
          >
            {activeLayer.stack}
          </span>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-muted">
          {activeLayer.detail}
        </p>
        <pre className="mt-3 overflow-x-auto border-t border-white/10 pt-3 font-mono text-[11px] leading-relaxed text-white/85">
          <code>{activeLayer.codePreview}</code>
        </pre>
      </div>
    </div>
  );
}
