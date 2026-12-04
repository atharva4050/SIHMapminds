import React from "react";
import { FileJson, Shapes, Box, FileSpreadsheet, Download, Check } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

const formats = [
  { icon: FileJson, name: "GeoJSON", desc: "Vector geometry + attributes", ext: "geojson" },
  { icon: Shapes, name: "Shapefile", desc: "ESRI-compatible vector", ext: "zip" },
  { icon: Box, name: "GeoPackage", desc: "Open OGC standard", ext: "gpkg" },
  { icon: FileSpreadsheet, name: "CSV Attributes", desc: "Tabular parcel data", ext: "csv" },
];

const meta = [
  { label: "Coordinate System", value: "WGS 84 / UTM 43N" },
  { label: "Survey Area", value: "12.4 km²" },
  { label: "Feature Count", value: "2,357" },
  { label: "Processing Date", value: "2026-09-11" },
  { label: "AI Confidence", value: "94.7%" },
];

export default function GISExport() {
  const { toast } = useToast();

  const handleDownload = (formatName = "GeoJSON", ext = "geojson") => {
    const sampleData = {
      type: "FeatureCollection",
      crs: { type: "name", properties: { name: "urn:ogc:def:crs:EPSG::32643" } },
      features: [
        {
          type: "Feature",
          properties: {
            khasra_no: "142/1",
            area_sqm: 342.6,
            owner: "Devi Ram & Sons",
            land_use: "Residential",
            confidence: 0.982,
            verified: true,
          },
          geometry: {
            type: "Polygon",
            coordinates: [[[77.2085, 28.6135], [77.2092, 28.6136], [77.2094, 28.6142], [77.2086, 28.6141], [77.2085, 28.6135]]],
          },
        },
      ],
    };

    const blob = new Blob([JSON.stringify(sampleData, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `parcelai_cadastral_survey.${ext}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast({
      title: `${formatName} Downloaded`,
      description: `Saved parcelai_cadastral_survey.${ext} ready for GIS analysis.`,
    });
  };

  return (
    <section className="relative py-20 lg:py-28 bg-navy-deep/60">
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="text-xs font-mono-coord tracking-wider text-cyan-light mb-3">
            OUTPUT
          </div>
          <h2 className="font-heading text-3xl lg:text-4xl font-bold text-white tracking-tight">
            GIS-Ready Outputs
          </h2>
        </div>

        <div className="mt-12 grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4">
            {formats.map((f) => (
              <div
                key={f.name}
                onClick={() => handleDownload(f.name, f.ext)}
                className="rounded-xl bg-blue/40 ring-1 ring-border/70 p-5 hover:ring-cyan/40 hover:bg-blue/60 transition-all cursor-pointer group"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-cyan/10 ring-1 ring-cyan/30 mb-3 group-hover:bg-cyan/20">
                  <f.icon className="h-5 w-5 text-cyan-light" strokeWidth={1.75} />
                </div>
                <div className="text-sm font-semibold text-white flex items-center justify-between">
                  <span>{f.name}</span>
                  <Download className="h-3.5 w-3.5 text-cyan-light/50 group-hover:text-cyan-light transition-colors" />
                </div>
                <div className="text-xs text-datagrey/80 mt-1">{f.desc}</div>
              </div>
            ))}
            <button
              type="button"
              onClick={() => handleDownload("GeoJSON Full Dataset", "geojson")}
              className="sm:col-span-2 flex items-center justify-between rounded-xl bg-cyan hover:bg-cyan/90 text-left ring-1 ring-cyan px-5 py-4 transition-all shadow-md group"
            >
              <div>
                <div className="text-sm font-semibold text-white">Export Validated Dataset</div>
                <div className="text-xs text-white/80">All layers · validated geometry only (UTM 43N)</div>
              </div>
              <Download className="h-5 w-5 text-white group-hover:translate-y-0.5 transition-transform" />
            </button>
          </div>

          <div className="rounded-xl bg-blue/40 ring-1 ring-border/70 p-6">
            <div className="text-xs font-mono-coord tracking-wider text-cyan-light mb-4">
              METADATA
            </div>
            <div className="space-y-3">
              {meta.map((m) => (
                <div key={m.label} className="flex items-center justify-between border-b border-border/60 pb-2.5">
                  <span className="text-xs text-datagrey/80">{m.label}</span>
                  <span className="text-xs font-mono-coord text-white">{m.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}