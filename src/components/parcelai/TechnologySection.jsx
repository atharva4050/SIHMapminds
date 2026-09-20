import React from "react";
import { ChevronDown } from "lucide-react";

const pipeline = [
  "Drone Imagery / ORI",
  "DSM / DTM",
  "Preprocessing",
  "Deep Learning Segmentation",
  "Feature Extraction",
  "Polygon Generation",
  "Topology Validation",
  "GIS Database",
  "Web GIS Dashboard",
];

const tags = ["Python", "PyTorch", "OpenCV", "GeoPandas", "Rasterio", "Shapely", "GDAL", "PostGIS", "WebGIS"];

export default function TechnologySection() {
  return (
    <section id="technology" className="relative py-20 lg:py-28 bg-navy-deep/60">
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-xs font-mono-coord tracking-wider text-cyan-light mb-3">
              ARCHITECTURE
            </div>
            <h2 className="font-heading text-3xl lg:text-4xl font-bold text-white tracking-tight">
              Built on a GeoAI Pipeline
            </h2>
            <p className="mt-4 text-datagrey max-w-md">
              A modular stack from raw aerial capture to a validated Web GIS
              dashboard, engineered for accuracy and reproducibility.
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              {tags.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1.5 rounded-md bg-blue/50 ring-1 ring-border/70 text-xs font-mono-coord text-datagrey hover:text-cyan-light hover:ring-cyan/40 transition-colors"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="rounded-xl bg-blue/30 ring-1 ring-border/70 p-5 lg:p-6">
              {pipeline.map((step, i) => (
                <div key={step}>
                  <div className="flex items-center gap-3 rounded-lg bg-navy/60 ring-1 ring-border/60 px-4 py-3 hover:ring-cyan/40 transition-colors">
                    <span className="font-mono-coord text-xs text-cyan-light/70 w-6">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm font-medium text-white">{step}</span>
                  </div>
                  {i < pipeline.length - 1 && (
                    <div className="flex justify-center py-1.5">
                      <ChevronDown className="h-4 w-4 text-cyan/50" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}