"use client";

import { useEffect, useRef, useState } from "react";
import { Move3d, Pause, Play, RotateCcw } from "lucide-react";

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
  { name: "India", lat: 22.71, lon: 75.85 },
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

// Detailed continent outlines [lat, lon] so landmasses wrap smoothly as filled shapes
const CONTINENT_POLYGONS: [number, number][][] = [
  // North & Central America
  [
    [70, -162], [71, -135], [69, -100], [63, -82], [58, -64], [47, -53],
    [43, -70], [35, -75], [25, -80], [29, -85], [26, -97], [20, -96],
    [21, -87], [15, -84], [9, -79], [8, -82], [14, -92], [19, -104],
    [24, -110], [32, -117], [40, -124], [49, -125], [58, -137], [61, -150],
    [64, -165],
  ],
  // Greenland
  [
    [82, -32], [78, -18], [70, -22], [60, -44], [68, -53], [77, -68], [82, -50],
  ],
  // South America
  [
    [11, -74], [10, -62], [5, -52], [-1, -48], [-6, -35], [-15, -39],
    [-23, -42], [-33, -52], [-41, -63], [-54, -67], [-53, -73], [-42, -74],
    [-30, -71], [-18, -71], [-6, -81], [4, -77],
  ],
  // Africa
  [
    [35, -6], [37, 10], [32, 15], [31, 32], [22, 37], [12, 44], [11, 51],
    [2, 45], [-6, 39], [-16, 40], [-26, 33], [-34, 25], [-34, 18],
    [-22, 14], [-12, 13], [-4, 11], [4, 9], [5, -4], [10, -15], [16, -17],
    [25, -15],
  ],
  // Madagascar
  [
    [-12, 49], [-18, 50], [-25, 47], [-24, 44], [-15, 46],
  ],
  // Europe
  [
    [36, -9], [43, -9], [44, -2], [48, -4], [51, 2], [54, 8], [57, 9],
    [60, 5], [65, 11], [70, 20], [70, 31], [66, 40], [58, 42], [47, 38],
    [45, 29], [41, 29], [38, 24], [40, 18], [44, 12], [43, 5], [39, 0],
    [36, -5],
  ],
  // UK & Ireland
  [
    [58, -5], [57, -2], [53, 1], [50, -5], [54, -5],
  ],
  // Asia + India + SE Asia
  [
    [70, 42], [72, 75], [75, 105], [71, 140], [66, 174], [60, 165],
    [53, 141], [42, 132], [35, 129], [38, 121], [31, 122], [22, 114],
    [20, 106], [12, 109], [9, 105], [13, 100], [3, 103], [8, 98],
    [16, 97], [22, 91], [17, 83], [8, 77], [15, 74], [23, 68],
    [25, 62], [26, 56], [29, 49], [24, 52], [17, 54], [13, 45],
    [21, 39], [31, 34], [37, 36], [41, 29], [44, 40], [53, 44],
  ],
  // Japan
  [
    [45, 142], [41, 141], [36, 140], [33, 131], [35, 136], [40, 140],
  ],
  // Australia
  [
    [-12, 131], [-12, 136], [-15, 136], [-11, 142], [-19, 147], [-27, 153],
    [-37, 150], [-38, 141], [-34, 135], [-32, 126], [-34, 115], [-22, 114],
    [-16, 123],
  ],
];

// Subdivide continent edges so shapes curve naturally around the 3D sphere
function subdividePolygon(poly: [number, number][], maxStepDeg = 6): [number, number][] {
  const out: [number, number][] = [];
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i];
    const b = poly[(i + 1) % poly.length];
    const dist = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const steps = Math.max(1, Math.ceil(dist / maxStepDeg));
    for (let s = 0; s < steps; s++) {
      const t = s / steps;
      out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
    }
  }
  return out;
}

const SUBDIVIDED_CONTINENTS = CONTINENT_POLYGONS.map((p) =>
  subdividePolygon(p, 5)
);

function latLonToXYZ(latDeg: number, lonDeg: number) {
  const lat = (latDeg * Math.PI) / 180;
  const lon = (lonDeg * Math.PI) / 180;
  return {
    x: Math.cos(lat) * Math.sin(lon),
    y: -Math.sin(lat),
    z: Math.cos(lat) * Math.cos(lon),
  };
}

export function InteractiveHeroGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [autoSpin, setAutoSpin] = useState(true);
  const [isDragging, setIsDragging] = useState(false);

  const stateRef = useRef({
    rotY: -1.18, // Starts facing Europe / Africa / India / Asia
    rotX: 0.24,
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

    const project = (
      x: number,
      y: number,
      z: number,
      r: number,
      cx: number,
      cy: number
    ) => {
      const { rotX, rotY } = stateRef.current;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;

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

    const drawOrbitalRing = (
      cx: number,
      cy: number,
      r: number,
      frontHalf: boolean,
      phase: number
    ) => {
      const ringR = r * 1.24;
      const tilt = 0.34;
      const yaw = -0.35;
      const segments = 80;

      ctx.beginPath();
      let started = false;
      for (let i = 0; i <= segments; i++) {
        const a = (i / segments) * Math.PI * 2;
        const rx = Math.cos(a) * ringR;
        const ry = Math.sin(a) * ringR * Math.sin(tilt);
        const rz = Math.sin(a) * ringR * Math.cos(tilt);

        const sx = cx + rx * Math.cos(yaw) - ry * Math.sin(yaw);
        const sy = cy + rx * Math.sin(yaw) + ry * Math.cos(yaw);

        const isFront = rz >= 0;
        if (isFront === frontHalf) {
          if (!started) {
            ctx.moveTo(sx, sy);
            started = true;
          } else {
            ctx.lineTo(sx, sy);
          }
        } else {
          started = false;
        }
      }
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = frontHalf
        ? "rgba(13, 143, 118, 0.55)"
        : "rgba(13, 143, 118, 0.2)";
      ctx.stroke();

      // Orbiting satellite pulse
      const satA = phase * Math.PI * 2;
      const rx = Math.cos(satA) * ringR;
      const ry = Math.sin(satA) * ringR * Math.sin(tilt);
      const rz = Math.sin(satA) * ringR * Math.cos(tilt);
      if ((rz >= 0) === frontHalf) {
        const sx = cx + rx * Math.cos(yaw) - ry * Math.sin(yaw);
        const sy = cy + rx * Math.sin(yaw) + ry * Math.cos(yaw);
        ctx.beginPath();
        ctx.arc(sx, sy, 4, 0, Math.PI * 2);
        ctx.fillStyle = "#0D8F76";
        ctx.fill();
      }
    };

    const draw = () => {
      const s = stateRef.current;
      if (!s.dragging) {
        if (s.autoSpin) s.rotY += 0.0036;
        s.rotY += s.velY;
        s.rotX = Math.max(-0.85, Math.min(0.85, s.rotX + s.velX));
        s.velY *= 0.94;
        s.velX *= 0.94;
      }
      s.pulsePhase = (s.pulsePhase + 0.008) % 1;

      const size = parseFloat(canvas.style.width || "400");
      const cx = size / 2;
      const cy = size / 2;
      const r = size * 0.37;

      ctx.clearRect(0, 0, size, size);

      // Soft outer atmospheric halo
      const halo = ctx.createRadialGradient(cx, cy, r * 0.85, cx, cy, r * 1.28);
      halo.addColorStop(0, "rgba(14, 165, 233, 0.16)");
      halo.addColorStop(0.55, "rgba(13, 143, 118, 0.12)");
      halo.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.beginPath();
      ctx.arc(cx, cy, r * 1.28, 0, Math.PI * 2);
      ctx.fillStyle = halo;
      ctx.fill();

      // Back half of orbital ring
      drawOrbitalRing(cx, cy, r, false, s.pulsePhase);

      // 3D Ocean Sphere with realistic lighting
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.clip();

      const oceanGrad = ctx.createRadialGradient(
        cx - r * 0.36,
        cy - r * 0.34,
        r * 0.08,
        cx + r * 0.1,
        cy + r * 0.15,
        r * 1.15
      );
      oceanGrad.addColorStop(0, "#38BDF8");
      oceanGrad.addColorStop(0.45, "#0E7490");
      oceanGrad.addColorStop(0.85, "#0B3B54");
      oceanGrad.addColorStop(1, "#072536");
      ctx.fillStyle = oceanGrad;
      ctx.fillRect(cx - r, cy - r, r * 2, r * 2);

      // Subtle ocean graticule inside clipped globe
      ctx.lineWidth = 0.6;
      ctx.strokeStyle = "rgba(255, 255, 255, 0.12)";
      for (let lat = -60; lat <= 60; lat += 30) {
        ctx.beginPath();
        let started = false;
        for (let lon = -180; lon <= 180; lon += 10) {
          const p = latLonToXYZ(lat, lon);
          const pr = project(p.x, p.y, p.z, r, cx, cy);
          if (pr.z >= -0.05) {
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
          if (pr.z >= -0.05) {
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

      // Filled 3D Continents (horizon-clamped so front landmasses fill cleanly)
      const landGrad = ctx.createLinearGradient(
        cx - r,
        cy - r,
        cx + r,
        cy + r
      );
      landGrad.addColorStop(0, "#6EE7B7");
      landGrad.addColorStop(0.5, "#10B981");
      landGrad.addColorStop(1, "#047857");

      for (const poly of SUBDIVIDED_CONTINENTS) {
        const projected = poly.map(([lat, lon]) => {
          const xyz = latLonToXYZ(lat, lon);
          return project(xyz.x, xyz.y, xyz.z, r, cx, cy);
        });

        const visibleVertices = projected.filter((pt) => pt.z > -0.15);
        if (visibleVertices.length < 3) continue;

        ctx.beginPath();
        projected.forEach((pt, idx) => {
          // Clamp vertices slightly behind the horizon onto the sphere rim
          let sx = pt.sx;
          let sy = pt.sy;
          if (pt.z < 0) {
            const dx = sx - cx;
            const dy = sy - cy;
            const d = Math.hypot(dx, dy) || 1;
            sx = cx + (dx / d) * r;
            sy = cy + (dy / d) * r;
          }
          if (idx === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.closePath();
        ctx.fillStyle = landGrad;
        ctx.fill();
        ctx.lineWidth = 1;
        ctx.strokeStyle = "rgba(209, 250, 229, 0.55)";
        ctx.stroke();
      }

      // Spherical atmosphere inner rim & specular shading overlay
      const shadowOverlay = ctx.createRadialGradient(
        cx - r * 0.4,
        cy - r * 0.4,
        r * 0.25,
        cx,
        cy,
        r
      );
      shadowOverlay.addColorStop(0, "rgba(255, 255, 255, 0.16)");
      shadowOverlay.addColorStop(0.55, "rgba(255, 255, 255, 0)");
      shadowOverlay.addColorStop(0.86, "rgba(7, 37, 54, 0.35)");
      shadowOverlay.addColorStop(1, "rgba(167, 243, 208, 0.45)");
      ctx.fillStyle = shadowOverlay;
      ctx.fillRect(cx - r, cy - r, r * 2, r * 2);

      // Great-circle arcs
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
          const altitude = 1 + Math.sin(frac * Math.PI) * 0.11;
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
          if (pt.z > 0) {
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
        ctx.strokeStyle = "rgba(255, 255, 255, 0.68)";
        ctx.stroke();

        const pulseIdx = Math.floor(
          ((s.pulsePhase * 1.4 + idx * 0.17) % 1) * steps
        );
        const pulsePt = arcPts[pulseIdx];
        if (pulsePt && pulsePt.z > 0.08) {
          ctx.beginPath();
          ctx.arc(pulsePt.sx, pulsePt.sy, 3, 0, Math.PI * 2);
          ctx.fillStyle = "#FEF08A";
          ctx.fill();
        }
      }

      // City Hubs
      for (const hub of HUBS) {
        const p = latLonToXYZ(hub.lat, hub.lon);
        const pr = project(p.x, p.y, p.z, r, cx, cy);
        if (pr.z > 0.12) {
          ctx.beginPath();
          ctx.arc(pr.sx, pr.sy, 6, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(255, 255, 255, 0.25)";
          ctx.fill();

          ctx.beginPath();
          ctx.arc(pr.sx, pr.sy, 2.8, 0, Math.PI * 2);
          ctx.fillStyle = "#FFFFFF";
          ctx.fill();

          ctx.font = "600 10px Inter, system-ui, sans-serif";
          ctx.fillStyle = "rgba(255, 255, 255, 0.95)";
          ctx.fillText(hub.name, pr.sx + 7, pr.sy + 3);
        }
      }

      ctx.restore();

      // Front half of orbital ring
      drawOrbitalRing(cx, cy, r, true, s.pulsePhase);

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
    stateRef.current.rotY = -1.18;
    stateRef.current.rotX = 0.24;
    stateRef.current.velX = 0;
    stateRef.current.velY = 0;
  };

  return (
    <div className="relative rounded-2xl border border-line bg-white p-5 shadow-[0_20px_60px_-20px_rgba(14,116,144,0.18)] sm:p-6">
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

      <div className="relative my-2 flex items-center justify-center">
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          aria-label="Interactive 3D Earth globe showing global software engineering connections. Drag to rotate."
          className={`touch-pan-y select-none ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        />
      </div>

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
