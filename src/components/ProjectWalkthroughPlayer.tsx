"use client";

import { useEffect, useState } from "react";
import { Film, Pause, Play, RotateCcw } from "lucide-react";
import type { CaseStudy } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ProjectWalkthroughPlayerProps {
  project: CaseStudy;
  compact?: boolean;
}

export function ProjectWalkthroughPlayer({
  project,
  compact = false,
}: ProjectWalkthroughPlayerProps) {
  const frames = project.walkthroughFrames;
  const [frameIndex, setFrameIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing || frames.length <= 1) return;
    const id = window.setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % frames.length);
    }, 3500);
    return () => window.clearInterval(id);
  }, [playing, frames.length]);

  if (project.videoUrl) {
    return (
      <div className="overflow-hidden rounded-xl border border-line bg-white">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-surface px-3.5 py-2.5 sm:px-4">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-deep sm:text-[11px]">
            <Film className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {project.isDemoSample
              ? "Project Screen Recording"
              : "Live Project Screen Recording"}
          </span>
          <span className="font-mono text-[10px] text-muted sm:text-[11px]">
            {project.category}
          </span>
        </div>
        <video
          controls
          playsInline
          preload="metadata"
          poster={project.posterImage}
          className="aspect-video w-full bg-slate-ink object-contain"
        >
          <source src={project.videoUrl} type="video/mp4" />
          Your browser does not support embedded video playback.
        </video>
      </div>
    );
  }

  const activeFrame = frames[frameIndex] ?? frames[0];

  return (
    <div
      className="overflow-hidden rounded-xl border border-line bg-surface text-slate-ink"
      aria-label={`Interactive walkthrough player for ${project.title}`}
    >
      {/* Browser-Style Light Window Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-white px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "h-2.5 w-2.5 rounded-full",
              playing ? "animate-pulse bg-emerald-brand" : "bg-cobalt"
            )}
            aria-hidden="true"
          />
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-ink">
            Interactive Walkthrough Demo
          </span>
        </div>
        <span className="rounded bg-surface px-2 py-0.5 font-mono text-[11px] text-muted">
          {activeFrame.routePath}
        </span>
      </div>

      {/* Simulated Screen Viewport */}
      <div
        className={cn(
          "p-4 sm:p-5",
          compact ? "min-h-[210px]" : "min-h-[270px]"
        )}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
          <div>
            <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-emerald-brand">
              {activeFrame.highlightLabel}
            </span>
            <h3 className="font-display text-base font-bold text-slate-ink sm:text-lg">
              {activeFrame.screenTitle}
            </h3>
          </div>
          <span className="rounded-md border border-emerald-brand/25 bg-elevated px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-deep">
            {activeFrame.timestamp}
          </span>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
          {activeFrame.metricsRow.map((m) => (
            <div
              key={m.label}
              className="rounded-lg border border-line bg-white px-2.5 py-2"
            >
              <span className="block font-mono text-[10px] uppercase text-muted">
                {m.label}
              </span>
              <span className="mt-0.5 block truncate text-xs font-semibold text-slate-ink">
                {m.value}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-3 space-y-2">
          {activeFrame.rows.map((row) => (
            <div
              key={row.title}
              className="flex items-center justify-between gap-2 rounded-lg border border-line bg-white px-3 py-2 text-xs"
            >
              <span className="truncate font-medium text-slate-ink">
                {row.title}
              </span>
              <div className="flex shrink-0 items-center gap-2">
                <span className="hidden font-mono text-[10px] text-muted sm:inline">
                  {row.tag}
                </span>
                <span className="rounded bg-elevated px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-deep">
                  {row.status}
                </span>
              </div>
            </div>
          ))}
        </div>

        {!compact && (
          <p className="mt-4 text-xs leading-relaxed text-muted">
            {activeFrame.caption}
          </p>
        )}
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-white px-4 py-2.5">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pause walkthrough" : "Play walkthrough"}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line bg-surface px-3 text-xs font-semibold text-slate-ink transition-colors hover:border-emerald-brand hover:text-emerald-brand"
          >
            {playing ? (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play
                  className="h-3.5 w-3.5 text-emerald-brand"
                  aria-hidden="true"
                />
                <span>Play Demo</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setFrameIndex(0);
            }}
            aria-label="Restart walkthrough"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface text-muted hover:border-emerald-brand hover:text-emerald-brand"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div
          role="group"
          aria-label="Walkthrough chapters"
          className="flex items-center gap-1.5"
        >
          {frames.map((frame, i) => (
            <button
              key={frame.timestamp}
              type="button"
              onClick={() => {
                setPlaying(false);
                setFrameIndex(i);
              }}
              aria-pressed={i === frameIndex}
              className={cn(
                "rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors",
                i === frameIndex
                  ? "bg-emerald-brand font-bold text-white"
                  : "border border-line bg-surface text-muted hover:text-slate-ink"
              )}
            >
              {String(i + 1).padStart(2, "0")}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
