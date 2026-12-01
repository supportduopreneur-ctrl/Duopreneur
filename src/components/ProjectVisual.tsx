import type { CaseStudy } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ProjectVisualProps {
  project: CaseStudy;
  className?: string;
}

export function ProjectVisual({ project, className }: ProjectVisualProps) {
  const isLime = project.accentColor === "lime";
  const accentHex = isLime ? "#C7F36B" : "#5B6CFF";

  return (
    <div
      className={cn(
        "relative overflow-hidden border border-ink/10 bg-ink p-5 text-white",
        className
      )}
      aria-hidden="true"
    >
      <div className="bg-grid-dark absolute inset-0 opacity-60" />

      <div className="relative z-10">
        {/* Top Mock Window Bar */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-white/30" />
            <span className="h-2 w-2 rounded-full bg-white/30" />
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: accentHex }}
            />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            {project.category}
          </span>
        </div>

        {/* Architectural Schematic per Project Type */}
        <div className="mt-4 grid grid-cols-12 gap-3">
          <div className="col-span-4 space-y-2 border border-white/10 bg-ink-surface p-3">
            <div
              className="h-2 w-12"
              style={{ backgroundColor: accentHex }}
            />
            <div className="h-1.5 w-full bg-white/15" />
            <div className="h-1.5 w-4/5 bg-white/10" />
            <div className="h-1.5 w-3/5 bg-white/10" />
          </div>
          <div className="col-span-8 space-y-2 border border-white/10 bg-ink-surface p-3">
            <div className="flex items-center justify-between">
              <div className="h-2 w-24 bg-white/30" />
              <div
                className="h-2 w-10"
                style={{ backgroundColor: accentHex }}
              />
            </div>
            <div className="grid grid-cols-3 gap-2 pt-1">
              <div className="h-10 border border-white/10 bg-ink" />
              <div className="h-10 border border-white/10 bg-ink" />
              <div
                className="h-10 border bg-ink"
                style={{ borderColor: accentHex }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
