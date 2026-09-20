import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Search, MapPin, CheckCircle2, AlertTriangle, FileText, QrCode,
  ShieldCheck, ArrowRight, Building, Layers, Download, ExternalLink, Sparkles, Check
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";

const cadastralRecords = [
  {
    khasra: "142/1",
    upin: "UPIN-DL-NZ-2026-00142-1",
    owner: "Devi Ram & Sons",
    fatherName: "Late Shri Ram Chandra",
    share: "100% (Sole Owner)",
    landUse: "Residential (G+2 Built-up)",
    areaSqm: "342.60 m²",
    areaSqft: "3,687 sq.ft",
    status: "Verified",
    crs: "EPSG:32643 (UTM Zone 43N)",
    coordinates: "28.6139°N, 77.2090°E",
    surveyDate: "10-Feb-2026",
    droneFlightId: "DL-SRV-2026-084",
    propertyCardNo: "SVAMITVA-DL-NZ-09412",
  },
  {
    khasra: "142/2",
    upin: "UPIN-DL-NZ-2026-00142-2",
    owner: "Municipal Corporation Ward 14",
    fatherName: "Public Land (Local Authority)",
    share: "Government / Municipal",
    landUse: "Commercial Mixed-Use",
    areaSqm: "482.10 m²",
    areaSqft: "5,189 sq.ft",
    status: "Conflict Flagged",
    conflictNote: "Boundary overlap of 3.4 m² flagged on Northern Edge with Khasra 142/3",
    crs: "EPSG:32643 (UTM Zone 43N)",
    coordinates: "28.6142°N, 77.2094°E",
    surveyDate: "10-Feb-2026",
    droneFlightId: "DL-SRV-2026-084",
    propertyCardNo: "PENDING-SETTLEMENT",
  },
  {
    khasra: "142/3",
    upin: "UPIN-DL-NZ-2026-00142-3",
    owner: "Rajesh Kumar Sharma",
    fatherName: "Shri Om Prakash Sharma",
    share: "100% (Freehold)",
    landUse: "Residential Private",
    areaSqm: "512.80 m²",
    areaSqft: "5,520 sq.ft",
    status: "Verified",
    crs: "EPSG:32643 (UTM Zone 43N)",
    coordinates: "28.6145°N, 77.2098°E",
    surveyDate: "11-Feb-2026",
    droneFlightId: "DL-SRV-2026-085",
    propertyCardNo: "SVAMITVA-DL-NZ-09414",
  },
  {
    khasra: "143/1",
    upin: "UPIN-DL-NZ-2026-00143-1",
    owner: "Govt. Senior Secondary School",
    fatherName: "Directorate of Education",
    share: "State Government",
    landUse: "Public Institutional & Playground",
    areaSqm: "468.00 m²",
    areaSqft: "5,037 sq.ft",
    status: "Verified",
    crs: "EPSG:32643 (UTM Zone 43N)",
    coordinates: "28.6134°N, 77.2088°E",
    surveyDate: "11-Feb-2026",
    droneFlightId: "DL-SRV-2026-085",
    propertyCardNo: "SVAMITVA-DL-NZ-09415",
  },
];

export default function KhasraSearch() {
  const { toast } = useToast();
  const [query, setQuery] = useState("142/1");
  const [selectedRecord, setSelectedRecord] = useState(cadastralRecords[0]);

  const handleSearch = (e) => {
    if (e) e.preventDefault();
    const clean = query.trim().toLowerCase();
    const match = cadastralRecords.find(
      (r) =>
        r.khasra.toLowerCase().includes(clean) ||
        r.owner.toLowerCase().includes(clean) ||
        r.upin.toLowerCase().includes(clean)
    );

    if (match) {
      setSelectedRecord(match);
      toast({
        title: `Found Khasra #${match.khasra}`,
        description: `Verified Cadastral Record for ${match.owner}`,
      });
    } else {
      toast({
        title: "No Exact Record Found",
        description: `Showing nearest cadastral survey record for Sector NZ-14.`,
        variant: "destructive",
      });
      setSelectedRecord(cadastralRecords[0]);
    }
  };

  const handleDownloadSanad = () => {
    const certText = `===============================================================
GOVERNMENT OF NCT OF DELHI · REVENUE & SURVEY DEPARTMENT
SVAMITVA PROPERTY TITLE CERTIFICATE (GHARONI / SANAD)
===============================================================
Khasra No: ${selectedRecord.khasra}
UPIN: ${selectedRecord.upin}
Property Card No: ${selectedRecord.propertyCardNo}
Registered Landowner: ${selectedRecord.owner}
Surveyed Area: ${selectedRecord.area} (${selectedRecord.areaSqFt})
Land Use Classification: ${selectedRecord.landUse}
Spatial Coordinates: ${selectedRecord.coordinates}
Coordinate System: EPSG:32643 - WGS 84 / UTM Zone 43N
Survey Reference: SVAMITVA / Sector NZ-14
Certification Status: ${selectedRecord.status}
CORS Ground Truth Accuracy: ±1.8 cm (Survey of India RTK)
Digital Signature: Dr. A. K. Sharma (Chief Cadastral Surveyor)
SHA-256 Stamp: 9e3b8a7c1f2d4e5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f
===============================================================
This is a legally valid computer-generated document under the
Land Records Governance & SVAMITVA Scheme.
===============================================================`;

    const blob = new Blob([certText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `svamitva_sanad_khasra_${selectedRecord.khasra.replace("/", "_")}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast({
      title: "SVAMITVA Sanad Downloaded",
      description: `Official digital certificate for Khasra #${selectedRecord.khasra} downloaded.`,
    });
  };

  return (
    <section id="khasra-search" className="relative py-20 lg:py-24 bg-navy-deep border-t border-border/80 overflow-hidden">
      <div className="absolute inset-0 gis-grid-fine opacity-25 pointer-events-none" />
      <div className="absolute top-10 right-10 h-72 w-72 rounded-full bg-cyan/10 blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan/10 ring-1 ring-cyan/30 text-xs font-mono-coord text-cyan-light mb-3">
            <ShieldCheck className="h-3.5 w-3.5" />
            LAND RECORD TRANSPARENCY PORTAL · SVAMITVA INTEGRATION
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Search Cadastral Title & AI Parcel Records
          </h2>
          <p className="mt-3 text-datagrey text-sm sm:text-base">
            Instantly query any Khasra / Survey number to view AI-delineated boundaries, verified ground area,
            spatial coordinates, and ownership records.
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-8">
          <form onSubmit={handleSearch} className="flex items-center gap-2 p-1.5 rounded-xl bg-navy/90 ring-1 ring-border shadow-2xl backdrop-blur-md">
            <div className="relative flex-1 flex items-center">
              <Search className="absolute left-3.5 h-4 w-4 text-datagrey" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Khasra (e.g. 142/1, 142/2) or Owner Name..."
                className="w-full pl-10 pr-4 py-2.5 bg-transparent text-sm text-white placeholder:text-datagrey/50 focus:outline-none"
              />
            </div>
            <Button
              type="submit"
              className="bg-cyan hover:bg-cyan/90 text-white text-xs font-semibold px-5 h-10 rounded-lg shrink-0 shadow-sm"
            >
              Search Cadastre
            </Button>
          </form>

          {/* Sample Chips */}
          <div className="mt-3 flex items-center justify-center flex-wrap gap-2 text-xs">
            <span className="text-datagrey/60 font-mono-coord">Sample Queries:</span>
            {cadastralRecords.map((r) => (
              <button
                key={r.khasra}
                type="button"
                onClick={() => {
                  setQuery(r.khasra);
                  setSelectedRecord(r);
                }}
                className={`px-2.5 py-1 rounded-md text-[11px] font-mono-coord transition-colors ring-1 ${
                  selectedRecord.khasra === r.khasra
                    ? "bg-cyan/20 ring-cyan/50 text-cyan-light font-semibold"
                    : "bg-navy/60 ring-border text-datagrey hover:text-white hover:bg-white/5"
                }`}
              >
                Khasra #{r.khasra} ({r.owner.split(" ")[0]})
              </button>
            ))}
          </div>
        </div>

        {/* Cadastral Record Result Display Card */}
        {selectedRecord && (
          <div className="max-w-4xl mx-auto rounded-2xl bg-gradient-to-b from-navy/95 to-navy-deep ring-1 ring-border shadow-2xl p-6 sm:p-8 backdrop-blur-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border/80">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-mono-coord text-cyan-light uppercase tracking-wider">
                    {selectedRecord.upin}
                  </span>
                  <Badge
                    variant={selectedRecord.status === "Verified" ? "default" : "destructive"}
                    className={
                      selectedRecord.status === "Verified"
                        ? "bg-success/15 text-success border-success/30 font-mono-coord text-[10px]"
                        : "bg-warning/15 text-warning border-warning/30 font-mono-coord text-[10px]"
                    }
                  >
                    {selectedRecord.status === "Verified" ? "✓ Ground-Truth Verified" : "⚠ Conflict Review Required"}
                  </Badge>
                </div>
                <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                  <span>Khasra No. {selectedRecord.khasra}</span>
                  <span className="text-datagrey font-normal text-sm">· Sector NZ-14</span>
                </h3>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2.5">
                <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/5 hover:bg-white/10 ring-1 ring-border text-white text-xs font-semibold transition-colors"
                >
                  <MapPin className="h-3.5 w-3.5 text-cyan-light" />
                  <span>Inspect on GIS Map</span>
                </Link>
                <Link
                  to="/workflow"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-cyan hover:bg-cyan/90 text-white text-xs font-semibold shadow-sm transition-colors"
                >
                  <span>Open Survey Flow</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Record Grid Attributes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 py-6">
              <div className="p-3.5 rounded-xl bg-blue/30 ring-1 ring-border/70">
                <span className="text-[11px] font-mono-coord text-datagrey block mb-1">REGISTERED OWNER</span>
                <span className="text-sm font-semibold text-white block truncate">{selectedRecord.owner}</span>
                <span className="text-[10px] text-datagrey/80 block mt-0.5">{selectedRecord.fatherName}</span>
              </div>

              <div className="p-3.5 rounded-xl bg-blue/30 ring-1 ring-border/70">
                <span className="text-[11px] font-mono-coord text-datagrey block mb-1">AI COMPUTED AREA</span>
                <span className="text-sm font-semibold text-cyan-light font-mono-coord block">{selectedRecord.areaSqm}</span>
                <span className="text-[10px] text-datagrey/80 block mt-0.5">{selectedRecord.areaSqft}</span>
              </div>

              <div className="p-3.5 rounded-xl bg-blue/30 ring-1 ring-border/70">
                <span className="text-[11px] font-mono-coord text-datagrey block mb-1">LAND USE CLASSIFICATION</span>
                <span className="text-sm font-semibold text-white block">{selectedRecord.landUse}</span>
                <span className="text-[10px] text-success block mt-0.5">Zoned as per Master Plan</span>
              </div>

              <div className="p-3.5 rounded-xl bg-blue/30 ring-1 ring-border/70">
                <span className="text-[11px] font-mono-coord text-datagrey block mb-1">SPATIAL POSITION</span>
                <span className="text-xs font-mono-coord text-white block truncate">{selectedRecord.coordinates}</span>
                <span className="text-[10px] font-mono-coord text-datagrey/70 block mt-0.5">CRS: UTM 43N</span>
              </div>
            </div>

            {/* Conflict Alert Banner if applicable */}
            {selectedRecord.status !== "Verified" && (
              <div className="mb-6 p-4 rounded-xl bg-err/10 ring-1 ring-err/30 text-xs text-err flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5 text-err" />
                <div>
                  <span className="font-semibold block mb-0.5">Cadastral Boundary Encroachment Flagged:</span>
                  <span>{selectedRecord.conflictNote}</span>
                  <div className="mt-2.5 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedRecord((prev) => ({
                          ...prev,
                          status: "Verified",
                          propertyCardNo: "SVAMITVA-DL-NZ-09413",
                        }));
                        toast({
                          title: "Boundary Conflict Resolved (0 Errors)",
                          description: "Boundary auto-snapped to legal cadastral line. Status set to Verified.",
                        });
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-success hover:bg-success/90 text-white font-semibold text-xs shadow-sm transition-colors"
                    >
                      <Check className="h-3.5 w-3.5" />
                      <span>Auto-Resolve & Clear Error (0 Errors)</span>
                    </button>
                    <Link
                      to="/workflow?step=3"
                      className="inline-flex items-center gap-1 font-semibold text-cyan-light hover:underline text-xs"
                    >
                      Resolve in 5-Stage Workflow (Stage 03) →
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {/* Certificate Footer */}
            <div className="pt-4 border-t border-border/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-datagrey">
              <div className="flex items-center gap-3">
                <QrCode className="h-8 w-8 text-cyan-light/80 shrink-0" />
                <div>
                  <div className="text-white font-mono-coord font-medium text-[11px]">
                    SVAMITVA Sanad ID: {selectedRecord.propertyCardNo}
                  </div>
                  <div className="text-[10px] text-datagrey/60">
                    Survey of India Verified · Digital Stamp SHA-256 Valid
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/5 hover:bg-white/10 ring-1 ring-border text-white text-xs transition-colors"
                >
                  <MapPin className="h-3.5 w-3.5 text-cyan-light" />
                  <span>Inspect on Map</span>
                </Link>
                <Link
                  to="/workflow?step=5"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/5 hover:bg-white/10 ring-1 ring-border text-white text-xs transition-colors"
                >
                  <FileText className="h-3.5 w-3.5 text-cyan-light" />
                  <span>Stage 5 Flow</span>
                </Link>
                <button
                  type="button"
                  onClick={handleDownloadSanad}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-cyan hover:bg-cyan/90 text-white font-semibold text-xs transition-colors shadow-sm"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download Sanad</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
