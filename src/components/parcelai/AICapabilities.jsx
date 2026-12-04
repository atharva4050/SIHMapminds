import React from "react";
import { Hexagon, Building2, Route as Road, Layers3, ShieldAlert, Satellite } from "lucide-react";

const features = [
  {
    n: "01",
    icon: Hexagon,
    title: "Parcel Boundary Extraction",
    desc: "AI-based segmentation identifies probable parcel boundaries from high-resolution imagery.",
  },
  {
    n: "02",
    icon: Building2,
    title: "Building Footprint Detection",
    desc: "Automatically identify and delineate building structures.",
  },
  {
    n: "03",
    icon: Road,
    title: "Road & Access Detection",
    desc: "Detect roads, pathways and narrow access corridors.",
  },
  {
    n: "04",
    icon: Layers3,
    title: "Land-Use Classification",
    desc: "Classify urban features and identify different land-use patterns.",
  },
  {
    n: "05",
    icon: ShieldAlert,
    title: "Topology Validation",
    desc: "Detect overlaps, gaps, invalid polygons and inconsistent geometries.",
  },
  {
    n: "06",
    icon: Satellite,
    title: "Ground Truth Support",
    desc: "Compare AI-generated results with GNSS/CORS and field verification data.",
  },
];

export default function AICapabilities() {
  return (
    <section id="features" className="relative py-20 lg:py-28">
      <div className="absolute inset-0 gis-grid-bg opacity-20" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="text-xs font-mono-coord tracking-wider text-cyan-light mb-3">
            CAPABILITIES
          </div>
          <h2 className="font-heading text-3xl lg:text-4xl font-bold text-white tracking-tight">
            Intelligence Built for Cadastral Mapping
          </h2>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f) => (
            <div
              key={f.n}
              className="group relative rounded-xl bg-blue/40 ring-1 ring-border/70 p-6 hover:ring-cyan/40 hover:-translate-y-0.5 transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-cyan/10 ring-1 ring-cyan/30 group-hover:bg-cyan/20 transition-colors">
                  <f.icon className="h-5 w-5 text-cyan-light" strokeWidth={1.75} />
                </div>
                <span className="font-mono-coord text-xs text-cyan-light/50">{f.n}</span>
              </div>
              <h3 className="font-heading text-base font-semibold text-white">{f.title}</h3>
              <p className="mt-2 text-sm text-datagrey/85 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}