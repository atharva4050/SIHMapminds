import React from "react";
import { BrainCircuit, ClipboardCheck, Radio, Wrench, Hexagon } from "lucide-react";

const flow = [
  { icon: BrainCircuit, label: "AI Prediction" },
  { icon: ClipboardCheck, label: "Field Verification" },
  { icon: Radio, label: "GNSS / CORS Observation" },
  { icon: Wrench, label: "Correction" },
  { icon: Hexagon, label: "Validated Parcel" },
];

export default function GroundTruthing() {
  return (
    <section className="relative py-20 lg:py-28">
      <div className="absolute inset-0 gis-grid-bg opacity-20" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="text-xs font-mono-coord tracking-wider text-cyan-light mb-3">
            FIELD INTEGRATION
          </div>
          <h2 className="font-heading text-3xl lg:text-4xl font-bold text-white tracking-tight">
            AI-Assisted. Field-Verified.
          </h2>
          <p className="mt-4 text-datagrey">
            Survey teams stay in the loop. AI predictions are cross-checked against
            ground observations and corrected before being committed to the cadastre.
          </p>
        </div>

        <div className="mt-12 rounded-xl bg-blue/30 ring-1 ring-border/70 p-6 lg:p-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 lg:gap-6 items-center">
            {flow.map((f, i) => (
              <div key={f.label} className="flex flex-col items-center text-center relative">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-navy ring-1 ring-cyan/30 mb-3">
                  <f.icon className="h-6 w-6 text-cyan-light" strokeWidth={1.75} />
                </div>
                <div className="text-xs font-semibold text-white leading-tight">{f.label}</div>
                {i < flow.length - 1 && (
                  <div className="hidden md:block absolute top-7 -right-3 text-cyan/50 text-lg">→</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}