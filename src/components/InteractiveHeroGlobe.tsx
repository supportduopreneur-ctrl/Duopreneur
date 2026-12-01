"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw, Move3d } from "lucide-react";

interface HubPoint {
  name: string;
  lat: number;
  lon: number;
}

const HUBS: HubPoint[] = [
  { name: "San Francisco", lat: 37.77, lon: -122.41 },
  { name: "New York", lat: 40.71, lon: -74.0 },
  { name: "London", lat: 51.5, lon: -0.12 },
  { name: "Dubai", lat: 25.2, lon: 55.27 },
  { name: "India Hub", lat: 22.71, lon: 75.85 },
  { name: "Singapore", lat: 1.35, lon: 103.81 },
  { name: "Sydney", lat: -33.86, lon: 151.2 },
];

const ARC_PAIRS: [number, number][] = [
  [0, 2],
  [2, 4],
  [4, 5],
  [5, 6],
  [1, 3],
  [3, 4],
];

// Approximate continent bounding polygons (lat, lon) for clean dot-matrix Earth
const CONTINENTS: [number, number][][] = [
  // North America
  [
    [70, -165], [70, -90], [60, -65], [45, -65], [25, -80], [15, -90],
    [18, -105], [32, -118], [50, -128], [60, -145],
  ],
  // South America
  [
    [12, -75], [10, -60], [0, -50], [-12, -38], [-24, -44], [-38, -58],
    [-54, -68], [-42, -74], [-18, -72], [-4, -80],
  ],
  // Europe
  [
    [70, 10], [68, 30], [58, 40], [45, 38], [38, 22], [36, -6],
    [44, -9], [52, -5], [58, 5],
  ],
  // Africa
  [
    [36, -6], [33, 12], [31, 32], [12, 44], [2, 42], [-15, 38],
    [-34, 26], [-32, 17], [-12, 13], [5, 8], [14, -17], [28, -12],
  ],
  // Asia + India
  [
    [70, 42], [72, 110], [66, 170], [50, 142], [35, 136], [22, 114],
    [10, 104], [20, 92], [8, 78], [22, 68], [25, 55], [38, 38], [52, 42],
  ],
  // Australia
  [
    [-12, 130], [-16, 145], [-28, 153], [-38, 146], [-34, 116], [-22, 114],
  ],
];

function pointInPolygon(lat: number, lon: number, poly: [number, number][]) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0], yi = poly[i][1];
    const xj = poly[j][0], yj = poly[j][1];
    const intersect =
      yi > lon !== yj > lon &&
      lat < ((xj - xi) * (lon - yi)) / (yj - yi + 1e-9) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function latLonToXYZ(latDeg: number, lonDeg: number) {
  const lat = (latDeg * Math.PI) / 180;
  const lon = (lonDeg * Math.PI) / 180;
  return {
    x: Math.cos(lat) * Math.sin(lon),
    y: -Math.sin(lat),
    z: Math.cos(lat) * Math.cos(lon),
  };
}

function generateLandDots() {
  const dots: { x: number; y: number; z: number; isIndia: boolean }[] = [];
  for (let lat = -65; lat <= 75; lat += 4.2) {
    const lonStep = 4.5 / Math.max(0.35, Math.cos((lat * Math.PI) / 180));
    for (let lon = -180; lon <= 180; lon += lonStep) {
      const onLand = CONTINENTS.some((poly) => pointInPolygon(lat, lon, poly));
      if (onLand) {
        const p = latLonToXYZ(lat, lon);
        const isIndia = lat >= 8 && lat <= 33 && lon >= 68 && lon <= 90;
        dots.push({ ...p, isIndia });
      }
    }
  }
  return dots;
}

const LAND_DOTS = generateLandDots();

export function InteractiveHeroGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [autoSpin, setAutoSpin] = useState(true);
  const [isDragging, setIsDragging] = useState(false);

  const stateRef = useRef({
    rotY: -1.1, // Initially centers Europe / Middle East / India / Asia
    rotX: 0.22,
    velY: 0,
    velX: 0,
    dragging: false,
    lastX: 0,
    lastY: 0,
    autoSpin: true,
    pulsePhase: 0,
  });

  useEffect(() => {
    stateRef.current.autoSpin = autoSpin;
  }, [autoSpin]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      stateRef.current.autoSpin = false;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const size = Math.min(parent.clientWidth, 460);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = size * dpr;
      canvas.height = size * dpr;
      canvas.style.width = `${size}px`;
      canvas.style.height = `${size}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const project = (x: number, y: number, z: number, r: number, cx: number, cy: number) => {
      const { rotX, rotY } = stateRef.current;
      // Rotate around Y
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;

      // Rotate around X
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;

      return {
        sx: cx + x1 * r,
        sy: cy + y2 * r,
        z: z2,
      };
    };

    const draw = () => {
      const s = stateRef.current;
      if (!s.dragging) {
        if (s.autoSpin) {
          s.rotY += 0.0032;
        }
        s.rotY += s.velY;
        s.rotX = Math.max(-0.85, Math.min(0.85, s.rotX + s.velX));
        s.velY *= 0.94;
        s.velX *= 0.94;
      }
      s.pulsePhase = (s.pulsePhase + 0.012) % 1;

      const size = parseFloat(canvas.style.width || "400");
      const cx = size / 2;
      const cy = size / 2;
      const r = size * 0.4;

      ctx.clearRect(0, 0, size, size);

      // Soft ambient sphere backdrop
      const grad = ctx.createRadialGradient(
        cx - r * 0.25,
        cy - r * 0.25,
        r * 0.1,
        cx,
        cy,
        r * 1.1
      );
      grad.addColorStop(0, "#FFFFFF");
      grad.addColorStop(0.7, "#EEF6F4");
      grad.addColorStop(1, "rgba(13, 143, 118, 0.07)");

      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = "rgba(13, 143, 118, 0.25)";
      ctx.stroke();

      // Subtle latitude & longitude wireframe lines
      ctx.lineWidth = 0.7;
      ctx.strokeStyle = "rgba(43, 62, 71, 0.11)";
      for (let lat = -60; lat <= 60; lat += 30) {
        ctx.beginPath();
        let started = false;
        for (let lon = -180; lon <= 180; lon += 10) {
          const p = latLonToXYZ(lat, lon);
          const pr = project(p.x, p.y, p.z, r, cx, cy);
          if (pr.z > -0.1) {
            if (!started) {
              ctx.moveTo(pr.sx, pr.sy);
              started = true;
            } else {
              ctx.lineTo(pr.sx, pr.sy);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }

      for (let lon = -180; lon < 180; lon += 30) {
        ctx.beginPath();
        let started = false;
        for (let lat = -85; lat <= 85; lat += 8) {
          const p = latLonToXYZ(lat, lon);
          const pr = project(p.x, p.y, p.z, r, cx, cy);
          if (pr.z > -0.1) {
            if (!started) {
              ctx.moveTo(pr.sx, pr.sy);
              started = true;
            } else {
              ctx.lineTo(pr.sx, pr.sy);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }

      // Landmass dots
      for (const dot of LAND_DOTS) {
        const pr = project(dot.x, dot.y, dot.z, r, cx, cy);
        if (pr.z < -0.25) continue;
        const depthAlpha = Math.max(0.12, (pr.z + 0.35) / 1.35);
        const radius = pr.z > 0.2 ? 2.1 : 1.5;
        ctx.beginPath();
        ctx.arc(pr.sx, pr.sy, radius, 0, Math.PI * 2);
        if (dot.isIndia && pr.z > 0) {
          ctx.fillStyle = `rgba(13, 143, 118, ${Math.min(1, depthAlpha + 0.2)})`;
        } else {
          ctx.fillStyle =
            pr.z > 0
              ? `rgba(30, 44, 51, ${depthAlpha * 0.78})`
              : `rgba(82, 100, 110, ${depthAlpha * 0.35})`;
        }
        ctx.fill();
      }

      // Great-circle collaboration arcs & moving signal packets
      for (let idx = 0; idx < ARC_PAIRS.length; idx++) {
        const [aIdx, bIdx] = ARC_PAIRS[idx];
        const a = latLonToXYZ(HUBS[aIdx].lat, HUBS[aIdx].lon);
        const b = latLonToXYZ(HUBS[bIdx].lat, HUBS[bIdx].lon);

        const steps = 28;
        const arcPts: { sx: number; sy: number; z: number }[] = [];
        for (let t = 0; t <= steps; t++) {
          const frac = t / steps;
          const ix = a.x * (1 - frac) + b.x * frac;
          const iy = a.y * (1 - frac) + b.y * frac;
          const iz = a.z * (1 - frac) + b.z * frac;
          const len = Math.hypot(ix, iy, iz) || 1;
          const altitude = 1 + Math.sin(frac * Math.PI) * 0.16;
          arcPts.push(
            project(
              (ix / len) * altitude,
              (iy / len) * altitude,
              (iz / len) * altitude,
              r,
              cx,
              cy
            )
          );
        }

        ctx.beginPath();
        let drawing = false;
        for (const pt of arcPts) {
          if (pt.z > -0.05) {
            if (!drawing) {
              ctx.moveTo(pt.sx, pt.sy);
              drawing = true;
            } else {
              ctx.lineTo(pt.sx, pt.sy);
            }
          } else {
            drawing = false;
          }
        }
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = "rgba(13, 143, 118, 0.55)";
        ctx.stroke();

        // Moving signal dot along arc
        const pulseIdx = Math.floor(
          ((s.pulsePhase + idx * 0.18) % 1) * steps
        );
        const pulsePt = arcPts[pulseIdx];
        if (pulsePt && pulsePt.z > 0.05) {
          ctx.beginPath();
          ctx.arc(pulsePt.sx, pulsePt.sy, 3.2, 0, Math.PI * 2);
          ctx.fillStyle = "#2B59FF";
          ctx.fill();
        }
      }

      // Hub marker nodes on front hemisphere
      for (const hub of HUBS) {
        const p = latLonToXYZ(hub.lat, hub.lon);
        const pr = project(p.x, p.y, p.z, r, cx, cy);
        if (pr.z > 0.1) {
          ctx.beginPath();
          ctx.arc(pr.sx, pr.sy, 6.5, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(13, 143, 118, 0.18)";
          ctx.fill();

          ctx.beginPath();
          ctx.arc(pr.sx, pr.sy, 3.3, 0, Math.PI * 2);
          ctx.fillStyle = "#0D8F76";
          ctx.fill();

          ctx.font = "600 10px Inter, system-ui, sans-serif";
          ctx.fillStyle = "#1E2C33";
          ctx.fillText(hub.name, pr.sx + 8, pr.sy + 3);
        }
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    stateRef.current.dragging = true;
    stateRef.current.lastX = e.clientX;
    stateRef.current.lastY = e.clientY;
    stateRef.current.velX = 0;
    stateRef.current.velY = 0;
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!stateRef.current.dragging) return;
    const dx = e.clientX - stateRef.current.lastX;
    const dy = e.clientY - stateRef.current.lastY;
    stateRef.current.lastX = e.clientX;
    stateRef.current.lastY = e.clientY;

    const deltaY = dx * 0.008;
    const deltaX = dy * 0.006;
    stateRef.current.rotY += deltaY;
    stateRef.current.rotX = Math.max(
      -0.85,
      Math.min(0.85, stateRef.current.rotX + deltaX)
    );
    stateRef.current.velY = deltaY * 0.55;
    stateRef.current.velX = deltaX * 0.55;
  };

  const handlePointerUp = () => {
    stateRef.current.dragging = false;
    setIsDragging(false);
  };

  const resetGlobe = () => {
    stateRef.current.rotY = -1.1;
    stateRef.current.rotX = 0.22;
    stateRef.current.velX = 0;
    stateRef.current.velY = 0;
  };

  return (
    <div className="relative rounded-2xl border border-line bg-white p-5 shadow-[0_20px_60px_-20px_rgba(30,44,51,0.12)] sm:p-6">
      {/* Top Status Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3.5">
        <div className="flex items-center gap-2">
          <span
            className="h-2.5 w-2.5 rounded-full bg-emerald-brand"
            aria-hidden="true"
          />
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-ink">
            Global Product Delivery
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-elevated px-3 py-1 font-mono text-[11px] font-medium text-emerald-deep">
          <Move3d className="h-3.5 w-3.5" aria-hidden="true" />
          Drag to spin Earth
        </span>
      </div>

      {/* Interactive 3D Globe Canvas */}
      <div className="relative my-3 flex items-center justify-center">
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          aria-label="Interactive 3D Earth globe showing global software delivery nodes. Drag to rotate."
          className={`touch-pan-y select-none ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        />
      </div>

      {/* Bottom Controls & Capability Pills */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
        <div className="flex flex-wrap gap-1.5">
          {["Web Apps", "Mobile", "SaaS", "AI Systems"].map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-[11px] font-medium text-slate-ink"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setAutoSpin((s) => !s)}
            aria-label={autoSpin ? "Pause globe rotation" : "Play globe rotation"}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line bg-surface px-3 text-xs font-semibold text-slate-ink transition-colors hover:border-emerald-brand hover:text-emerald-brand"
          >
            {autoSpin ? (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Spin</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={resetGlobe}
            aria-label="Reset Earth orientation"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-muted transition-colors hover:border-emerald-brand hover:text-emerald-brand"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
