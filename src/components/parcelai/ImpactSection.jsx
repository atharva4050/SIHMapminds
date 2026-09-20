import React from "react";
import { TrendingDown, TrendingUp, Target, CheckCircle2 } from "lucide-react";

const stats = [
  { icon: TrendingDown, label: "Manual Effort", accent: "text-cyan-light" },
  { icon: TrendingUp, label: "Mapping Speed", accent: "text-cyan-light" },
  { icon: Target, label: "Spatial Accuracy", accent: "text-cyan-light" },
  { icon: CheckCircle2, label: "Consistent Validation", accent: "text-success" },
];

export default function ImpactSection() {
  return (
    <section className="relative py-20 lg:py-28">
      <div className="absolute inset-0 gis-grid-bg opacity-20" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <div className="text-xs font-mono-coord tracking-wider text-cyan-light mb-3">
            IMPACT
          </div>
          <h2 className="font-heading text-3xl lg:text-4xl font-bold text-white tracking-tight">
            Transforming Urban Land Records
          </h2>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-xl bg-blue/40 ring-1 ring-border/70 p-8 text-center hover:ring-cyan/40 transition-all"
            >
              <s.icon className={`h-8 w-8 mx-auto mb-4 ${s.accent}`} strokeWidth={1.75} />
              <div className="font-heading text-lg font-semibold text-white">{s.label}</div>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-datagrey max-w-2xl mx-auto">
          From weeks of manual digitization to an AI-assisted mapping workflow.
        </p>
      </div>
    </section>
  );
}