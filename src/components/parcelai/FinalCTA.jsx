import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, LayoutDashboard } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="relative py-20 lg:py-28 bg-navy-deep overflow-hidden">
      <div className="absolute inset-0 gis-grid-bg opacity-25" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[400px] rounded-full bg-cyan/10 blur-3xl" />
      <div className="relative mx-auto max-w-4xl px-6 lg:px-8 text-center">
        <h2 className="font-heading text-3xl lg:text-[2.75rem] font-bold text-white tracking-tight leading-tight">
          Turn Drone Imagery Into Actionable Land Intelligence.
        </h2>
        <p className="mt-5 text-datagrey text-lg max-w-2xl mx-auto">
          Accelerate cadastral mapping with AI-powered extraction, GIS intelligence
          and automated spatial validation.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-cyan hover:bg-cyan/90 text-white text-sm font-semibold transition-colors"
          >
            Launch AI Mapping
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white/5 hover:bg-white/10 ring-1 ring-border text-white text-sm font-semibold transition-colors"
          >
            <LayoutDashboard className="h-4 w-4" />
            View Dashboard
          </Link>
        </div>
      </div>
    </section>
  );
}