import React from "react";
import { PencilRuler, Building2, MapPin, FileWarning } from "lucide-react";

const problems = [
  {
    icon: PencilRuler,
    title: "Manual Digitization",
    desc: "Cadastral boundaries often require extensive manual interpretation and editing.",
  },
  {
    icon: Building2,
    title: "Dense Urban Areas",
    desc: "Irregular parcels, overlapping structures and narrow roads make extraction difficult.",
  },
  {
    icon: MapPin,
    title: "Ground Truthing",
    desc: "Field verification is time-consuming and resource intensive.",
  },
  {
    icon: FileWarning,
    title: "Outdated Records",
    desc: "Rapid urban development creates gaps between physical reality and existing land records.",
  },
];

export default function ProblemSection() {
  return (
    <section className="relative py-20 lg:py-28">
      <div className="absolute inset-0 gis-grid-bg opacity-20" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="text-xs font-mono-coord tracking-wider text-cyan-light mb-3">
            THE CHALLENGE
          </div>
          <h2 className="font-heading text-3xl lg:text-4xl font-bold text-white tracking-tight">
            Urban Mapping Is Still Highly Manual
          </h2>
          <p className="mt-4 text-datagrey">
            Traditional cadastral workflows depend on slow, labor-intensive processes
            that struggle to keep pace with rapid urban growth.
          </p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {problems.map((p) => (
            <div
              key={p.title}
              className="group rounded-xl bg-blue/40 ring-1 ring-border/70 p-6 hover:ring-cyan/40 hover:bg-blue/60 transition-all"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-cyan/10 ring-1 ring-cyan/30 mb-4 group-hover:bg-cyan/20 transition-colors">
                <p.icon className="h-5 w-5 text-cyan-light" />
              </div>
              <h3 className="font-heading text-base font-semibold text-white">{p.title}</h3>
              <p className="mt-2 text-sm text-datagrey/85 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}