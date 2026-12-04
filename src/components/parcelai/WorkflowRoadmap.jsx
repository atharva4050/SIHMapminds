import React from "react";
import { Link } from "react-router-dom";
import {
  Plane, ScanLine, ShieldCheck, Radio, FileCheck, ArrowRight,
  Layers, CheckCircle2, Cpu, Database
} from "lucide-react";

const steps = [
  {
    step: "01",
    icon: Plane,
    title: "Flight Ingestion & Orthomosaic",
    desc: "Import raw drone imagery with 2.4cm GSD, geotags, and camera telemetry in EPSG:32643 UTM 43N.",
    badge: "Input Layer",
    stepIndex: 1,
  },
  {
    step: "02",
    icon: Cpu,
    title: "Deep Learning AI Segmentation",
    desc: "U-Net + ResNet50 delineates parcel boundaries, buildings, and roads with sub-pixel edge snapping.",
    badge: "AI Inference",
    stepIndex: 2,
  },
  {
    step: "03",
    icon: ShieldCheck,
    title: "Automated Topology Validation",
    desc: "Detect overlaps, sliver gaps, and area discrepancies against Jamabandi records via GEOS engine.",
    badge: "Spatial QA/QC",
    stepIndex: 3,
  },
  {
    step: "04",
    icon: Radio,
    title: "GNSS CORS Ground-Truthing",
    desc: "Cross-validate boundaries with Survey of India CORS RTK network for sub-2cm legal precision.",
    badge: "Legal Calibration",
    stepIndex: 4,
  },
  {
    step: "05",
    icon: FileCheck,
    title: "SVAMITVA Property Card & GIS Export",
    desc: "Issue digitally signed Gharoni / Sanad certificates with QR codes, Shapefile, and GeoJSON outputs.",
    badge: "Final Cadastre",
    stepIndex: 5,
  },
];

export default function WorkflowRoadmap() {
  return (
    <section id="workflow-flow" className="relative py-20 lg:py-24 bg-navy-deep/80 overflow-hidden border-t border-border/80">
      <div className="absolute inset-0 gis-grid-fine opacity-20 pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-cyan/10 blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="text-xs font-mono-coord tracking-wider text-cyan-light mb-2">
              END-TO-END OPERATIONAL LIFECYCLE
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white tracking-tight">
              The 5-Step Cadastral Survey Workflow
            </h2>
            <p className="mt-3 text-datagrey text-sm sm:text-base">
              From raw drone flight passes to legally recognized SVAMITVA property title cards.
              Follow the standardized pipeline designed for Survey Officers.
            </p>
          </div>

          <Link
            to="/workflow"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-cyan hover:bg-cyan/90 text-white text-sm font-semibold shadow-lg shadow-cyan/20 transition-all shrink-0"
          >
            <span>Launch Survey Flow App</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* 5-Step Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {steps.map((s, idx) => (
            <div
              key={s.step}
              className="relative rounded-xl bg-blue/30 ring-1 ring-border/70 p-5 flex flex-col justify-between hover:ring-cyan/50 hover:bg-blue/50 transition-all group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-cyan/10 ring-1 ring-cyan/30 text-cyan-light group-hover:bg-cyan/20 transition-colors">
                    <s.icon className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-mono-coord font-bold text-datagrey/60 group-hover:text-cyan-light transition-colors">
                    STEP {s.step}
                  </span>
                </div>

                <span className="inline-block px-2 py-0.5 rounded text-[10px] font-mono-coord text-cyan-light bg-navy/80 ring-1 ring-cyan/30 mb-2.5">
                  {s.badge}
                </span>

                <h3 className="text-sm font-bold text-white leading-snug mb-2 group-hover:text-cyan-light transition-colors">
                  {s.title}
                </h3>

                <p className="text-xs text-datagrey/80 leading-relaxed mb-4">
                  {s.desc}
                </p>
              </div>

              <Link
                to={`/workflow?step=${s.stepIndex}`}
                className="inline-flex items-center gap-1.5 text-xs font-mono-coord text-cyan-light/80 hover:text-white transition-colors pt-2 border-t border-border/50"
              >
                <span>Execute Step {s.step}</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
