import React from "react";
import {
  X, CheckCircle2, ShieldCheck, Download, ExternalLink,
  MapPin, Building, Ruler, Sparkles, QrCode, FileText, Share2
} from "lucide-react";
import { Link } from "react-router-dom";

export default function ParcelDetailModal({ parcel, onClose }) {
  if (!parcel) return null;

  const handleExportGeoJSON = () => {
    const geojson = {
      type: "Feature",
      properties: {
        khasraNo: parcel.khasraNo,
        title: parcel.title,
        owner: parcel.owner,
        zone: parcel.zone,
        areaSqM: parcel.areaSqM,
        svamitvaId: parcel.svamitvaId,
        heightMeters: parcel.height,
        elevation: parcel.elevation,
        corsAccuracy: parcel.corsAccuracy,
      },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [77.1645, 28.5612],
            [77.1652, 28.5612],
            [77.1652, 28.5618],
            [77.1645, 28.5618],
            [77.1645, 28.5612],
          ],
        ],
      },
    };

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(geojson, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `${parcel.khasraNo}_3D_Cadastre.geojson`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-md animate-in fade-in">
      <div className="relative w-full max-w-xl bg-navy/95 border border-cyan/40 rounded-2xl shadow-2xl shadow-cyan/20 overflow-hidden text-left flex flex-col max-h-[90vh]">
        {/* Glow accent bar */}
        <div
          className="h-1.5 w-full"
          style={{ backgroundColor: parcel.zoneColor }}
        />

        {/* Header */}
        <div className="p-5 sm:p-6 pb-4 flex items-start justify-between border-b border-white/10">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-sm font-mono font-bold text-cyan-light tracking-wide">
                {parcel.khasraNo}
              </span>
              <span
                className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full"
                style={{
                  backgroundColor: `${parcel.zoneColor}22`,
                  color: parcel.zoneColor,
                  border: `1px solid ${parcel.zoneColor}66`,
                }}
              >
                {parcel.zone}
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                <CheckCircle2 className="w-3 h-3" />
                SVAMITVA Verified
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
              {parcel.title}
            </h3>
            <p className="text-xs text-slate-400 flex items-center gap-1.5 mt-1">
              <MapPin className="w-3.5 h-3.5 text-cyan-light shrink-0" />
              <span>{parcel.address}</span>
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Content */}
        <div className="p-5 sm:p-6 space-y-4 overflow-y-auto">
          {/* Owner & SVAMITVA ID Ribbon */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-white/5 border border-white/10 rounded-xl p-3.5">
            <div>
              <div className="text-[10px] uppercase font-mono tracking-wider text-slate-400">
                Registered Title Holder
              </div>
              <div className="text-sm font-semibold text-white mt-0.5">
                {parcel.owner}
              </div>
            </div>
            <div>
              <div className="text-[10px] uppercase font-mono tracking-wider text-slate-400">
                SVAMITVA Sanad ID
              </div>
              <div className="text-xs font-mono font-bold text-cyan-light mt-0.5 flex items-center gap-1">
                <QrCode className="w-3.5 h-3.5" />
                {parcel.svamitvaId}
              </div>
            </div>
          </div>

          {/* 3D Geometry & Telemetry Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="bg-white/5 rounded-xl p-3 border border-white/5">
              <div className="text-[10px] font-mono uppercase text-slate-400">Surveyed Area</div>
              <div className="text-base font-bold text-white font-mono mt-1">
                {parcel.areaSqM} <span className="text-xs font-normal text-slate-400">m²</span>
              </div>
              <div className="text-[10px] text-slate-400">{parcel.dimensions}</div>
            </div>

            <div className="bg-white/5 rounded-xl p-3 border border-white/5">
              <div className="text-[10px] font-mono uppercase text-slate-400">Building Height</div>
              <div className="text-base font-bold text-white font-mono mt-1">
                {parcel.height} <span className="text-xs font-normal text-slate-400">m</span>
              </div>
              <div className="text-[10px] text-slate-400">{parcel.floors} Physical Floors</div>
            </div>

            <div className="bg-white/5 rounded-xl p-3 border border-white/5">
              <div className="text-[10px] font-mono uppercase text-slate-400">Ground Elevation</div>
              <div className="text-sm font-bold text-white font-mono mt-1">
                {parcel.elevation}
              </div>
              <div className="text-[10px] text-slate-400">CORS: {parcel.corsAccuracy}</div>
            </div>

            <div className="bg-white/5 rounded-xl p-3 border border-white/5">
              <div className="text-[10px] font-mono uppercase text-slate-400">AI Confidence</div>
              <div className="text-base font-bold text-cyan-light font-mono mt-1">
                {parcel.confidence}%
              </div>
              <div className="text-[10px] text-slate-400">DeepLabV3+ Boundary</div>
            </div>

            <div className="bg-white/5 rounded-xl p-3 border border-white/5">
              <div className="text-[10px] font-mono uppercase text-slate-400">Topology Audit</div>
              <div className="text-xs font-semibold text-emerald-400 mt-1">
                Zero Slivers
              </div>
              <div className="text-[10px] text-slate-400">Edge-Harmonized</div>
            </div>

            <div className="bg-white/5 rounded-xl p-3 border border-white/5">
              <div className="text-[10px] font-mono uppercase text-slate-400">Cadastral Value</div>
              <div className="text-xs font-bold text-amber-400 mt-1">
                {parcel.landValueEst}
              </div>
              <div className="text-[10px] text-slate-400">Guideline Value</div>
            </div>
          </div>

          {/* Geo Coordinates */}
          <div className="flex items-center justify-between text-xs bg-navy-deep/80 rounded-lg px-3 py-2 border border-white/10 font-mono text-slate-300">
            <span>Coordinates:</span>
            <span className="text-cyan-light">{parcel.coordinates}</span>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-6 pt-3 bg-navy-deep/90 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={handleExportGeoJSON}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-medium text-white border border-white/10 transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-cyan-light" />
            Export 3D GeoJSON
          </button>

          <div className="flex items-center gap-2">
            <Link
              to={`/workflow?step=5&khasra=${parcel.khasraNo}`}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-cyan hover:bg-cyan/90 text-xs font-semibold text-white transition-all shadow-md shadow-cyan/20"
            >
              <FileText className="w-3.5 h-3.5" />
              Generate Official Sanad
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
