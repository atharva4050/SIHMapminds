import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Workflow, ScanLine, Layers, CheckCircle2, MapPin, Box, Sparkles, ExternalLink } from "lucide-react";
import { Image } from "@/components/ui/image";
import ThreeCadastreScene from "./3d/ThreeCadastreScene";

const HERO_IMG = "/images/hero_map.jpg";
const AFTER_IMG = "/images/after_extracted.jpg";

const trust = [
  { icon: ScanLine, title: "AI Segmentation", desc: "Automated parcel and building extraction" },
  { icon: Layers, title: "GIS Ready", desc: "GeoJSON / Shapefile-ready outputs" },
  { icon: CheckCircle2, title: "Topology Validation", desc: "Automated geometry consistency checks" },
];

export default function Hero() {
  const curtainRef = useRef(null);
  const [pos, setPos] = useState(52);
  const [viewMode, setViewMode] = useState("3d"); // "3d" or "2d"

  const handleMove = (clientX) => {
    const el = curtainRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const p = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(8, Math.min(92, p)));
  };

  return (
    <section id="overview" className="relative pt-28 pb-20 lg:pt-36 lg:pb-28 overflow-hidden">
      <div className="absolute inset-0 gis-grid-bg opacity-40" />
      <div className="absolute -top-40 -right-40 h-[480px] w-[480px] rounded-full bg-cyan/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 grid lg:grid-cols-2 gap-12 lg:gap-10 items-center">
        {/* Left */}
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan/10 ring-1 ring-cyan/30 mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-light" />
            <span className="text-xs font-mono-coord tracking-wider text-cyan-light">
              GEOAI • SMART LAND GOVERNANCE • 3D DIGITAL TWIN
            </span>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl lg:text-[3.4rem] font-bold leading-[1.08] tracking-tight text-white">
            AI-Powered Urban Parcel Mapping &{" "}
            <span className="text-cyan-light text-glow">3D Digital Twin</span>
          </h1>

          <p className="mt-6 text-base lg:text-lg text-datagrey leading-relaxed max-w-xl">
            Automate cadastral feature extraction, volumetric 3D parcel delineation, and
            spatial validation using high-resolution drone photogrammetry, AI segmentation,
            and WebGL 3D digital twins.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              to="/twin"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-gradient-to-r from-cyan to-blue-600 hover:from-cyan/90 hover:to-blue-500 text-white text-sm font-semibold transition-all shadow-lg shadow-cyan/25 hover:shadow-cyan/40"
            >
              <Box className="h-4 w-4 text-white animate-pulse" />
              Launch 3D Digital Twin
              <Sparkles className="h-3.5 w-3.5" />
            </Link>
            <Link
              to="/workflow"
              className="inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-white/5 hover:bg-white/10 ring-1 ring-border text-white text-sm font-semibold transition-all"
            >
              <Workflow className="h-4 w-4 text-cyan-light" />
              5-Stage Survey Flow
            </Link>
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-white/5 hover:bg-white/10 ring-1 ring-border text-white text-sm font-semibold transition-colors"
            >
              GIS Workstation
            </Link>
          </div>

          <div className="mt-10 grid sm:grid-cols-3 gap-4">
            {trust.map((t) => (
              <div
                key={t.title}
                className="rounded-lg bg-blue/40 ring-1 ring-border/70 p-3.5 hover:ring-cyan/40 transition-colors"
              >
                <t.icon className="h-4 w-4 text-cyan-light mb-2" />
                <div className="text-xs font-semibold text-white">{t.title}</div>
                <div className="text-[11px] text-datagrey/80 mt-0.5 leading-snug">{t.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Interactive 3D Digital Twin or 2D X-Ray */}
        <div className="relative">
          {/* Mode Switcher Header */}
          <div className="flex items-center justify-between mb-3 bg-navy/90 backdrop-blur-xl border border-white/10 rounded-xl p-1.5 shadow-xl">
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setViewMode("3d")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  viewMode === "3d"
                    ? "bg-cyan text-white shadow-md shadow-cyan/25"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <Box className="w-3.5 h-3.5 text-cyan-light" />
                <span>3D Digital Twin (Live)</span>
                <span className="flex h-1.5 w-1.5 rounded-full bg-cyan-light animate-ping" />
              </button>

              <button
                onClick={() => setViewMode("2d")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  viewMode === "2d"
                    ? "bg-cyan text-white shadow-md shadow-cyan/25"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <ScanLine className="w-3.5 h-3.5" />
                <span>2D X-Ray Slider</span>
              </button>
            </div>

            <Link
              to="/twin"
              className="flex items-center gap-1 px-2.5 py-1 text-xs font-mono text-cyan-light hover:text-white hover:underline"
            >
              <span>Workstation</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
          </div>

          {viewMode === "3d" ? (
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden ring-1 ring-cyan/40 bg-navy-deep shadow-2xl">
              <ThreeCadastreScene
                cameraMode="cinematic"
                renderMode="cadastral"
                activeStep={2}
                isScanning={true}
                className="w-full h-full"
              />

              {/* 3D Telemetry Overlay Badge */}
              <div className="absolute top-3 left-3 rounded-lg bg-navy/85 backdrop-blur ring-1 ring-cyan/40 px-3 py-1.5 pointer-events-none">
                <div className="text-[10px] font-mono-coord tracking-wider text-cyan-light">
                  SECTOR NZ-14 • 3D DIGITAL TWIN
                </div>
                <div className="text-xs font-semibold text-white">
                  Drone RTK: <span className="text-cyan-light">Locked & Scanning</span>
                </div>
              </div>

              {/* Fullscreen Workstation CTA overlay */}
              <div className="absolute bottom-3 right-3">
                <Link
                  to="/twin"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-cyan hover:bg-cyan/90 text-white text-xs font-semibold shadow-lg shadow-cyan/30 transition-transform hover:scale-105"
                >
                  <Box className="w-3.5 h-3.5" />
                  Open 3D Workstation
                </Link>
              </div>

              <div className="absolute bottom-3 left-3 text-[11px] text-slate-300 font-mono bg-navy/70 backdrop-blur px-2 py-1 rounded pointer-events-none">
                Drag to rotate • Scroll to zoom
              </div>
            </div>
          ) : (
            <div
              ref={curtainRef}
              onMouseMove={(e) => handleMove(e.clientX)}
              onTouchMove={(e) => handleMove(e.touches[0].clientX)}
              className="relative aspect-[4/3] rounded-xl overflow-hidden ring-1 ring-border bg-navy-deep select-none cursor-ew-resize shadow-2xl"
            >
              {/* Raw drone (left) */}
              <Image
                src={HERO_IMG}
                alt="Raw drone orthomosaic imagery"
                className="absolute inset-0 h-full w-full object-cover"
                fittingType="fill"
              />
              {/* Clean cadastral (right, clipped) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 0 0 ${pos}%)` }}
              >
                <Image
                  src={AFTER_IMG}
                  alt="AI-extracted cadastral map"
                  className="absolute inset-0 h-full w-full object-cover"
                  fittingType="fill"
                />
                <div className="absolute inset-0 gis-grid-fine opacity-60" />
                {/* floating parcel labels */}
                <div className="absolute top-[22%] left-[30%] px-2 py-1 rounded bg-cyan/90 text-white text-[10px] font-mono-coord shadow">
                  PARCEL_ID: 402-A
                </div>
                <div className="absolute top-[58%] left-[55%] px-2 py-1 rounded bg-navy/90 ring-1 ring-cyan-light/60 text-cyan-light text-[10px] font-mono-coord shadow">
                  BLDG: 947-12
                </div>
              </div>

              {/* Extraction curtain line */}
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-cyan-light shadow-[0_0_18px_hsl(189_75%_65%)]"
                style={{ left: `${pos}%` }}
              >
                <div className="absolute -top-1 left-1/2 -translate-x-1/2 h-2.5 w-2.5 rounded-full bg-cyan-light ring-2 ring-navy" />
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-2.5 w-2.5 rounded-full bg-cyan-light ring-2 ring-navy" />
              </div>

              {/* coordinate ticks */}
              <div className="absolute top-2 left-2 font-mono-coord text-[10px] text-white/70">
                28.6139°N
              </div>
              <div className="absolute bottom-2 right-2 font-mono-coord text-[10px] text-white/70">
                77.2090°E
              </div>

              {/* AI Analysis badge */}
              <div className="absolute top-3 right-3 rounded-lg bg-navy/85 backdrop-blur ring-1 ring-cyan/40 px-3 py-2">
                <div className="text-[10px] font-mono-coord tracking-wider text-cyan-light">AI ANALYSIS</div>
                <div className="text-sm font-semibold text-white">
                  Confidence: <span className="text-cyan-light">94.7%</span>
                </div>
              </div>

              {/* scanline animation on right side */}
              <div
                className="absolute top-0 bottom-0 w-24 scanline opacity-50 pointer-events-none"
                style={{ left: `calc(${pos}% - 48px)`, animation: "scanmove 2.6s linear infinite" }}
              />
            </div>
          )}

          {/* hint */}
          <div className="mt-3 flex items-center justify-center gap-2 text-xs text-datagrey/70">
            <MapPin className="h-3.5 w-3.5 text-cyan-light" />
            {viewMode === "3d"
              ? "Interact with live 3D terrain: Orbit, inspect parcels, and watch LiDAR scanner"
              : "Move cursor across imagery to reveal AI extraction"}
          </div>
        </div>
      </div>
    </section>
  );
}