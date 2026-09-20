import React from "react";
import { Plane, ScanLine, Boxes, Hexagon, ShieldCheck, Database } from "lucide-react";

const steps = [
  { icon: Plane, label: "Drone Imagery", desc: "High-res orthomosaic capture" },
  { icon: ScanLine, label: "AI Segmentation", desc: "Deep learning boundary detection" },
  { icon: Boxes, label: "Feature Extraction", desc: "Buildings, roads, land-use" },
  { icon: Hexagon, label: "Parcel Generation", desc: "Polygon delineation & topology" },
  { icon: ShieldCheck, label: "Topology Validation", desc: "Overlap & gap detection" },
  { icon: Database, label: "GIS Output", desc: "GeoJSON / Shapefile export" },
];

export default function SolutionSection() {
  return (
    <section id="workflow" className="relative py-20 lg:py-28 bg-navy-deep/60">
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="text-xs font-mono-coord tracking-wider text-cyan-light mb-3">
            THE PIPELINE
          </div>
          <h2 className="font-heading text-3xl lg:text-4xl font-bold text-white tracking-tight">
            From Drone Imagery to GIS-Ready Parcels
          </h2>
          <p className="mt-4 text-datagrey">
            An end-to-end GeoAI pipeline transforms raw aerial survey data into
            validated, spatially-consistent cadastral records.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 relative">
          {/* connecting line */}
          <div className="hidden lg:block absolute top-[42px] left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan/40 to-transparent" />
          {steps.map((s, i) => (
            <div key={s.label} className="relative">
              <div className="rounded-xl bg-blue/50 ring-1 ring-border/70 p-5 h-full hover:ring-cyan/40 transition-all">
                <div className="relative inline-flex h-12 w-12 items-center justify-center rounded-lg bg-navy ring-1 ring-cyan/30 mb-4">
                  <s.icon className="h-5 w-5 text-cyan-light" />
                  <span className="absolute -top-1.5 -right-1.5 text-[10px] font-mono-coord text-cyan-light bg-navy px-1 rounded">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="text-sm font-semibold text-white">{s.label}</div>
                <div className="text-xs text-datagrey/80 mt-1 leading-snug">{s.desc}</div>
              </div>
              {i < steps.length - 1 && (
                <div className="lg:hidden absolute -right-2 top-1/2 -translate-y-1/2 text-cyan/50">→</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}