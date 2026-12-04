import React from "react";
import {
  Video, Eye, Compass, Film, Layers, Radio, Activity,
  Moon, Sun, Play, Pause, ChevronRight, ChevronLeft,
  Sparkles, Crosshair, ShieldCheck, Download, Plane, Cpu
} from "lucide-react";
import { SURVEY_STAGES } from "./parcelData";

export default function DigitalTwinHUD({
  cameraMode,
  setCameraMode,
  renderMode,
  setRenderMode,
  activeStep,
  setActiveStep,
  isScanning,
  setIsScanning,
  droneSpeed,
  setDroneSpeed,
  hoveredParcel,
  selectedParcel,
  onResetView,
}) {
  const currentStage = SURVEY_STAGES[activeStep - 1] || SURVEY_STAGES[0];

  const cameraOptions = [
    { id: "orbit", label: "3D Orbit", icon: Eye, desc: "Free 360° Inspection" },
    { id: "drone_fpv", label: "Drone FPV", icon: Video, desc: "Gimbal Survey Camera" },
    { id: "ortho", label: "Top-Down", icon: Compass, desc: "Engineering Ortho View" },
    { id: "cinematic", label: "Cinematic", icon: Film, desc: "Smooth City Flyover" },
  ];

  const renderOptions = [
    { id: "cadastral", label: "Cadastral Zoning", icon: Layers },
    { id: "lidar", label: "LiDAR Matrix", icon: Radio },
    { id: "elevation", label: "Height Gradient", icon: Activity },
    { id: "night", label: "Night Recon", icon: Moon },
  ];

  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-4 sm:p-6 z-10">
      {/* --- Top Telemetry Header Bar --- */}
      <div className="flex flex-wrap items-center justify-between gap-3 pointer-events-auto">
        {/* Left: GeoAI Mission Status */}
        <div className="flex items-center gap-3 bg-navy/85 backdrop-blur-xl border border-cyan/30 rounded-xl px-4 py-2.5 shadow-2xl shadow-cyan/10">
          <div className="flex h-3 w-3 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold tracking-wider text-cyan-light">
                RTK FIXED • SECTOR NZ-14
              </span>
              <span className="px-1.5 py-0.5 rounded bg-cyan/15 text-[10px] font-mono text-cyan-light border border-cyan/30">
                18 SATS
              </span>
            </div>
            <div className="text-[11px] text-slate-300 font-mono">
              28.5615° N, 77.1660° E • GSD 2.4cm/px
            </div>
          </div>
        </div>

        {/* Center: Stage Indicator Pill */}
        <div className="hidden md:flex items-center gap-2 bg-navy/85 backdrop-blur-xl border border-white/10 rounded-full px-4 py-1.5 shadow-xl">
          <Cpu className="w-3.5 h-3.5 text-cyan-light" />
          <span className="text-xs text-slate-300">Phase:</span>
          <span className="text-xs font-semibold text-white">{currentStage.stepName}</span>
          <span className="text-[11px] text-cyan-light/80 font-mono">({activeStep}/5)</span>
        </div>

        {/* Right: Camera Mode Switcher */}
        <div className="flex items-center bg-navy/90 backdrop-blur-xl border border-white/10 rounded-xl p-1 gap-1 shadow-2xl">
          {cameraOptions.map((opt) => {
            const Icon = opt.icon;
            const active = cameraMode === opt.id;
            return (
              <button
                key={opt.id}
                onClick={() => setCameraMode(opt.id)}
                title={opt.desc}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  active
                    ? "bg-cyan text-white shadow-md shadow-cyan/30 font-semibold"
                    : "text-slate-300 hover:text-white hover:bg-white/5"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* --- Middle Floating Overlays --- */}
      <div className="flex justify-between items-center my-auto pointer-events-none">
        {/* Left Side: Visualization Shader Layer Controls */}
        <div className="pointer-events-auto flex flex-col gap-1.5 bg-navy/90 backdrop-blur-xl border border-white/10 rounded-xl p-2 shadow-2xl max-w-[190px]">
          <div className="text-[10px] font-mono font-semibold uppercase tracking-wider text-cyan-light px-2 py-1">
            Visual Layers
          </div>
          {renderOptions.map((opt) => {
            const Icon = opt.icon;
            const active = renderMode === opt.id;
            return (
              <button
                key={opt.id}
                onClick={() => setRenderMode(opt.id)}
                className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-medium text-left transition-all ${
                  active
                    ? "bg-cyan/20 border border-cyan/40 text-cyan-light font-semibold"
                    : "text-slate-300 hover:text-white hover:bg-white/5 border border-transparent"
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{opt.label}</span>
              </button>
            );
          })}

          <div className="border-t border-white/10 my-1" />

          {/* Quick Drone Controls */}
          <div className="text-[10px] font-mono font-semibold uppercase tracking-wider text-slate-400 px-2 py-1">
            Survey Optics
          </div>
          <button
            onClick={() => setIsScanning(!isScanning)}
            className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
              isScanning
                ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                : "bg-white/5 text-slate-400 border border-transparent"
            }`}
          >
            <span>LiDAR Cone</span>
            <span className="text-[10px] font-mono">{isScanning ? "ON" : "OFF"}</span>
          </button>

          <div className="flex items-center justify-between px-2.5 py-1.5 text-xs text-slate-300">
            <span>Speed</span>
            <div className="flex gap-1">
              {[1, 2, 4].map((spd) => (
                <button
                  key={spd}
                  onClick={() => setDroneSpeed(spd)}
                  className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold ${
                    droneSpeed === spd
                      ? "bg-cyan text-white"
                      : "bg-white/5 text-slate-400 hover:text-white"
                  }`}
                >
                  {spd}x
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* FPV Crosshair Reticle Overlay (Only when in drone_fpv mode) */}
        {cameraMode === "drone_fpv" && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="relative w-48 h-48 sm:w-64 sm:h-64 border border-cyan/30 rounded-full flex items-center justify-center animate-pulse">
              <Crosshair className="w-8 h-8 text-cyan-light opacity-80" />
              <div className="absolute top-2 text-[10px] font-mono text-cyan-light bg-navy/80 px-2 py-0.5 rounded">
                GIMBAL 4K • CAM PITCH -32°
              </div>
              <div className="absolute bottom-2 text-[10px] font-mono text-cyan-light bg-navy/80 px-2 py-0.5 rounded">
                LASER RANGEFINDER: 26.4m
              </div>
              {/* Pitch brackets */}
              <div className="absolute -left-6 top-1/2 -translate-y-1/2 text-[10px] font-mono text-cyan-light">
                +15°
              </div>
              <div className="absolute -right-6 top-1/2 -translate-y-1/2 text-[10px] font-mono text-cyan-light">
                -15°
              </div>
            </div>
          </div>
        )}

        {/* Right Hover Badge (if mouse over a parcel) */}
        {hoveredParcel && !selectedParcel && (
          <div className="pointer-events-auto bg-navy/95 backdrop-blur-xl border border-cyan/40 rounded-xl p-3 shadow-2xl text-left max-w-xs transition-all animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="text-[11px] font-mono font-bold text-cyan-light">
                {hoveredParcel.khasraNo}
              </span>
              <span
                className="text-[9px] font-semibold px-2 py-0.5 rounded-full"
                style={{
                  backgroundColor: `${hoveredParcel.zoneColor}22`,
                  color: hoveredParcel.zoneColor,
                  border: `1px solid ${hoveredParcel.zoneColor}55`,
                }}
              >
                {hoveredParcel.zone}
              </span>
            </div>
            <div className="text-xs font-semibold text-white truncate">{hoveredParcel.title}</div>
            <div className="text-[11px] text-slate-300 mt-1">
              Area: <span className="font-mono text-white">{hoveredParcel.areaSqM} m²</span> •
              Height: <span className="font-mono text-white">{hoveredParcel.height} m</span>
            </div>
            <div className="text-[10px] text-cyan/70 font-mono mt-1.5 flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-light animate-ping" />
              Click building to inspect full cadastral dossier
            </div>
          </div>
        )}
      </div>

      {/* --- Bottom: Step-by-Step 5-Stage Guided Survey Pipeline --- */}
      <div className="pointer-events-auto bg-navy/95 backdrop-blur-2xl border border-cyan/30 rounded-2xl p-3 sm:p-4 shadow-2xl shadow-cyan/15 max-w-5xl mx-auto w-full">
        {/* Stepper Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-3">
          {SURVEY_STAGES.map((stg) => {
            const isCurrent = activeStep === stg.id;
            const isCompleted = activeStep > stg.id;
            return (
              <button
                key={stg.id}
                onClick={() => setActiveStep(stg.id)}
                className={`p-2 sm:p-2.5 rounded-xl text-left transition-all border ${
                  isCurrent
                    ? "bg-cyan/20 border-cyan text-white shadow-lg shadow-cyan/20"
                    : isCompleted
                    ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/15"
                    : "bg-white/5 border-white/10 text-slate-400 hover:text-white hover:bg-white/10"
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-mono font-bold mb-0.5">
                  <span>{stg.shortTitle}</span>
                  {isCompleted && <span className="text-emerald-400">✓</span>}
                </div>
                <div className="text-[10px] text-slate-300 line-clamp-1">
                  {stg.subtext}
                </div>
              </button>
            );
          })}
        </div>

        {/* Action Prompt & Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10 text-xs">
          <div className="flex items-center gap-2 text-slate-200">
            <span className="flex h-2 w-2 rounded-full bg-cyan-light animate-ping" />
            <span className="font-mono text-cyan-light font-medium">Stage {activeStep} Action:</span>
            <span className="text-white font-medium">{currentStage.actionPrompt}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveStep(Math.max(1, activeStep - 1))}
              disabled={activeStep === 1}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed text-white font-medium transition-colors"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
            <button
              onClick={() => setActiveStep(Math.min(5, activeStep + 1))}
              disabled={activeStep === 5}
              className="flex items-center gap-1 px-4 py-1.5 rounded-lg bg-cyan hover:bg-cyan/90 disabled:opacity-30 disabled:cursor-not-allowed text-white font-semibold transition-all shadow-md shadow-cyan/20"
            >
              <span>Next Phase</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
