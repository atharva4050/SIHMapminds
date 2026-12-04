import React, { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, AlertTriangle, XCircle, ArrowRight, ShieldCheck, Check, Sparkles } from "lucide-react";
import { Image } from "@/components/ui/image";
import { useToast } from "@/components/ui/use-toast";

const VALID_IMG = "/images/validation_map.jpg";

const rawChecks = [
  { label: "Geometry Validity", status: "valid", value: "1,266 / 1,284" },
  { label: "Parcel Overlap Detection", status: "review", value: "18 flagged" },
  { label: "Boundary Consistency", status: "valid", value: "Pass" },
  { label: "Area Mismatch", status: "review", value: "7 parcels" },
  { label: "Missing Polygons", status: "valid", value: "0 detected" },
  { label: "Field Verification Status", status: "conflict", value: "3 pending" },
];

const resolvedChecks = [
  { label: "Geometry Validity", status: "valid", value: "1,284 / 1,284 (100% Valid)" },
  { label: "Parcel Overlap Detection", status: "valid", value: "0 Overlaps · All Snapped" },
  { label: "Boundary Consistency", status: "valid", value: "Pass · Sub-cm Precision" },
  { label: "Area Mismatch", status: "valid", value: "0 Mismatch · Jamabandi Match" },
  { label: "Missing Polygons", status: "valid", value: "0 detected · Complete Cadastre" },
  { label: "Field Verification Status", status: "valid", value: "All 1,284 Approved & Certified" },
];

const statusMap = {
  valid: { icon: CheckCircle2, text: "Valid", cls: "text-success", ring: "ring-success/30 bg-success/10" },
  review: { icon: AlertTriangle, text: "Requires Review", cls: "text-warning", ring: "ring-warning/30 bg-warning/10" },
  conflict: { icon: XCircle, text: "Conflict Detected", cls: "text-err", ring: "ring-err/30 bg-err/10" },
};

export default function ValidationSection() {
  const { toast } = useToast();
  const [resolved, setResolved] = useState(false);
  const checks = resolved ? resolvedChecks : rawChecks;

  return (
    <section id="validation" className="relative py-20 lg:py-28 bg-navy-deep/60">
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <div className="text-xs font-mono-coord tracking-wider text-cyan-light mb-3">
              VALIDATION
            </div>
            <h2 className="font-heading text-3xl lg:text-4xl font-bold text-white tracking-tight">
              Every Polygon. Every Boundary. Validated.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              setResolved(!resolved);
              toast({
                title: !resolved ? "All Conflicts Auto-Resolved (0 Errors)" : "Reverted to Raw Audit State",
                description: !resolved
                  ? "Boundary overlaps snapped to shared median line. 0 errors remaining."
                  : "Displaying raw detected conflicts before topological snapping.",
              });
            }}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all shadow-md ${
              resolved
                ? "bg-success text-white ring-1 ring-success shadow-success/20"
                : "bg-cyan hover:bg-cyan/90 text-white shadow-cyan/20"
            }`}
          >
            {resolved ? <Check className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}
            <span>{resolved ? "All 0 Errors · Validated" : "Auto-Resolve All (0 Errors)"}</span>
          </button>
        </div>

        <div className="mt-12 grid lg:grid-cols-5 gap-6">
          {/* map */}
          <div className="lg:col-span-3 rounded-xl overflow-hidden ring-1 ring-border bg-navy-deep">
            <div className="relative aspect-[16/10]">
              <Image
                src={VALID_IMG}
                alt="Validation map with highlighted conflict parcels"
                className="absolute inset-0 h-full w-full object-cover"
                fittingType="fill"
              />
              <div className="absolute inset-0 gis-grid-fine opacity-30" />
              <div
                className={`absolute top-3 left-3 px-2.5 py-1 rounded text-[11px] font-mono-coord transition-colors ${
                  resolved
                    ? "bg-navy/90 ring-1 ring-success/60 text-success"
                    : "bg-navy/80 ring-1 ring-err/40 text-err"
                }`}
              >
                {resolved ? "100% TOPOLOGY VALIDATED (0 ERRORS)" : "CONFLICT HIGHLIGHT"}
              </div>
              <div className="absolute bottom-3 right-3 font-mono-coord text-[10px] text-white/70">
                SCALE 1:2500
              </div>
            </div>
          </div>

          {/* checks */}
          <div className="lg:col-span-2 space-y-3">
            {checks.map((c) => {
              const s = statusMap[c.status];
              return (
                <div
                  key={c.label}
                  className="flex items-center justify-between rounded-lg bg-blue/40 ring-1 ring-border/70 px-4 py-3.5"
                >
                  <div>
                    <div className="text-sm font-medium text-white">{c.label}</div>
                    <div className="text-xs text-datagrey/70 font-mono-coord mt-0.5">{c.value}</div>
                  </div>
                  <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md ring-1 ${s.ring}`}>
                    <s.icon className={`h-3.5 w-3.5 ${s.cls}`} />
                    <span className={`text-xs font-medium ${s.cls}`}>{s.text}</span>
                  </div>
                </div>
              );
            })}

            {/* Quick Flow Actions */}
            <div className="pt-2 flex flex-col sm:flex-row gap-2">
              <Link
                to="/workflow?step=3"
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-cyan hover:bg-cyan/90 text-white text-xs font-semibold shadow-sm transition-colors"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Resolve Conflicts in Stage 3</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/dashboard"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 ring-1 ring-border text-white text-xs font-semibold transition-colors"
              >
                <span>Inspect in GIS Map</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}