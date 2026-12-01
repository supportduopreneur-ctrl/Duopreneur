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

  // Auto-advance simulated walkthrough only when user presses Play
  useEffect(() => {
    if (!playing || frames.length <= 1) return;
    const id = window.setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % frames.length);
    }, 3500);
    return () => window.clearInterval(id);
  }, [playing, frames.length]);

  // If a real screen recording MP4/WebM is configured on the project, render native <video>
  if (project.videoUrl) {
    return (
      <div className="border border-white/15 bg-ink">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-lime">
            <Film className="h-3.5 w-3.5" aria-hidden="true" />
            Project Screen Recording
          </span>
          <span className="font-mono text-[11px] text-muted">
            {project.category}
          </span>
        </div>
        <video
          controls
          preload="metadata"
          poster={project.posterImage}
          className="aspect-video w-full bg-black object-cover"
        >
          <source src={project.videoUrl} />
          Your browser does not support embedded video playback.
        </video>
      </div>
    );
  }

  const activeFrame = frames[frameIndex] ?? frames[0];
  const isLime = project.accentColor === "lime";

  return (
    <div
      className="border border-white/15 bg-ink text-white"
      aria-label={`Interactive walkthrough player for ${project.title}`}
    >
      {/* Top Player Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-ink-elevated px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "h-2 w-2 rounded-full",
              playing ? "animate-pulse bg-lime" : "bg-blue"
            )}
            aria-hidden="true"
          />
          <span className="font-mono text-[11px] uppercase tracking-wider text-white/90">
            Interactive Walkthrough Demo
          </span>
        </div>
        <span className="font-mono text-[11px] text-muted">
          {activeFrame.routePath}
        </span>
      </div>

      {/* Simulated Screen Viewport */}
      <div className={cn("p-4 sm:p-5", compact ? "min-h-[210px]" : "min-h-[270px]")}>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
          <div>
            <span
              className={cn(
                "font-mono text-[10px] uppercase tracking-widest",
                isLime ? "text-lime" : "text-blue"
              )}
            >
              {activeFrame.highlightLabel}
            </span>
            <h3 className="font-display text-base font-bold text-white sm:text-lg">
              {activeFrame.screenTitle}
            </h3>
          </div>
          <span className="border border-white/15 bg-ink-surface px-2.5 py-1 font-mono text-[11px] text-lime">
            {activeFrame.timestamp}
          </span>
        </div>

        {/* Architectural Metric Pills */}
        <div className="mt-3 grid grid-cols-3 gap-2">
          {activeFrame.metricsRow.map((m) => (
            <div
              key={m.label}
              className="border border-white/10 bg-ink-surface px-2.5 py-2"
            >
              <span className="block font-mono text-[10px] uppercase text-muted">
                {m.label}
              </span>
              <span className="mt-0.5 block truncate text-xs font-semibold text-white">
                {m.value}
              </span>
            </div>
          ))}
        </div>

        {/* Simulated Live UI Rows */}
        <div className="mt-3 space-y-2">
          {activeFrame.rows.map((row) => (
            <div
              key={row.title}
              className="flex items-center justify-between gap-2 border border-white/10 bg-ink-surface px-3 py-2 text-xs"
            >
              <span className="truncate font-medium text-white/90">
                {row.title}
              </span>
              <div className="flex shrink-0 items-center gap-2">
                <span className="hidden font-mono text-[10px] text-muted sm:inline">
                  {row.tag}
                </span>
                <span
                  className={cn(
                    "px-2 py-0.5 font-mono text-[10px] font-medium",
                    isLime
                      ? "bg-lime/15 text-lime"
                      : "bg-blue/20 text-white"
                  )}
                >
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

      {/* Player Controls & Chapter Scrubber */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-ink-surface px-4 py-2.5">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pause walkthrough" : "Play walkthrough"}
            className="inline-flex h-8 items-center gap-1.5 border border-white/15 bg-ink px-3 text-xs font-semibold text-white transition-colors hover:border-lime hover:text-lime"
          >
            {playing ? (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 text-lime" aria-hidden="true" />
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
            className="inline-flex h-8 w-8 items-center justify-center border border-white/15 bg-ink text-muted hover:border-white/35 hover:text-white"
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
                "px-2.5 py-1 font-mono text-[11px] transition-colors",
                i === frameIndex
                  ? "bg-lime font-bold text-ink"
                  : "border border-white/15 text-muted hover:text-white"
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
