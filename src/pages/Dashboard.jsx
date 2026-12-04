import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Layers, Hexagon, Building2, Route as Road, Map as MapIcon, Mountain, Ruler,
  AlertTriangle, ScanLine, ShieldCheck, Download, MapPinned, Crosshair, Navigation,
  ChevronLeft, Eye, EyeOff, CheckCircle2, XCircle, Loader2, ZoomIn, ZoomOut,
  RotateCcw, Sparkles, FileText, Check, MapPin, UserCheck, Activity, Satellite,
  Columns2, ArrowRight, Workflow, CheckCheck
} from "lucide-react";
import { Image } from "@/components/ui/image";
import { useToast } from "@/components/ui/use-toast";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const MAP_IMG = "/images/hero_map.jpg";

// Sample Cadastral Parcels with attributes
const initialParcels = [
  {
    id: "DEL-NZ-2026-0841",
    khasra: "142/1",
    area: "342.6 sq.m",
    areaSqFt: "3,687 sq.ft",
    owner: "Devi Ram & Sons (Private Title)",
    landUse: "Residential (G+2)",
    buildings: 1,
    confidence: "98.2%",
    status: "Valid",
    points: "80,120 220,110 240,200 90,215",
    center: { x: 155, y: 160 },
    verified: true,
  },
  {
    id: "DEL-NZ-2026-0842",
    khasra: "142/2",
    area: "482.1 sq.m",
    areaSqFt: "5,189 sq.ft",
    owner: "Municipal Corporation Ward 14",
    landUse: "Commercial Mixed-Use",
    buildings: 2,
    confidence: "91.4%",
    status: "Conflict",
    conflictDetail: "Overlapping 3.4 sq.m with Khasra 142/3 along Northern Edge",
    points: "250,90 400,100 410,210 255,205",
    center: { x: 330, y: 150 },
    verified: false,
  },
  {
    id: "DEL-NZ-2026-0843",
    khasra: "142/3",
    area: "512.8 sq.m",
    areaSqFt: "5,520 sq.ft",
    owner: "Shri Rajesh Kumar Sharma",
    landUse: "Residential Private",
    buildings: 1,
    confidence: "96.5%",
    status: "Valid",
    points: "420,120 560,130 570,230 425,220",
    center: { x: 490, y: 175 },
    verified: true,
  },
  {
    id: "DEL-NZ-2026-0844",
    khasra: "143/1",
    area: "468.0 sq.m",
    areaSqFt: "5,037 sq.ft",
    owner: "Govt. School & Play Area",
    landUse: "Public Utility",
    buildings: 1,
    confidence: "99.1%",
    status: "Valid",
    points: "90,235 250,225 260,360 100,370",
    center: { x: 175, y: 295 },
    verified: true,
  },
  {
    id: "DEL-NZ-2026-0845",
    khasra: "143/2",
    area: "395.4 sq.m",
    areaSqFt: "4,256 sq.ft",
    owner: "Smt. Sunita Verma",
    landUse: "Residential (G+1)",
    buildings: 2,
    confidence: "94.8%",
    status: "Valid",
    points: "280,230 420,240 430,370 285,365",
    center: { x: 350, y: 300 },
    verified: false,
  },
  {
    id: "DEL-NZ-2026-0846",
    khasra: "143/3",
    area: "524.2 sq.m",
    areaSqFt: "5,642 sq.ft",
    owner: "Gram Panchayat Common Land",
    landUse: "Open / Institutional",
    buildings: 0,
    confidence: "97.3%",
    status: "Valid",
    points: "450,250 590,245 600,380 455,385",
    center: { x: 520, y: 315 },
    verified: true,
  },
];

function InteractiveToggle({ checked, onChange, color = "bg-cyan" }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`relative h-5 w-9 rounded-full transition-colors ${checked ? color : "bg-border"}`}
      aria-label="toggle layer"
    >
      <span
        className="absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all shadow-sm"
        style={{ left: checked ? "18px" : "2px" }}
      />
    </button>
  );
}

export default function Dashboard() {
  const { toast } = useToast();

  // Layer Visibility State
  const [layers, setLayers] = useState({
    imagery: true,
    grid: true,
    parcels: true,
    buildings: true,
    roads: true,
    landUse: true,
    overlapping: true,
    gaps: false,
    invalidGeo: true,
    surveyArea: true,
    dsm: false,
    dtm: false,
  });

  const toggleLayer = (key) => {
    setLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // Zoom & Coordinate State
  const [zoom, setZoom] = useState(1);
  const [coords, setCoords] = useState({ lat: "28.6139°N", lng: "77.2090°E", x: 320, y: 240 });
  const [splitView, setSplitView] = useState(false);

  // Parcel Selection & Data
  const [parcels, setParcels] = useState(initialParcels);
  const [selectedParcel, setSelectedParcel] = useState(null);

  // Validation Simulation State
  const [isValidating, setIsValidating] = useState(false);
  const [validationProgress, setValidationProgress] = useState(100);
  const [conflictsCount, setConflictsCount] = useState(18);

  // Field Verification Modal
  const [fieldModalOpen, setFieldModalOpen] = useState(false);
  const [fieldChecklist, setFieldChecklist] = useState({
    rtkFix: true,
    corsConnected: true,
    boundaryPegs: true,
    ownerConsent: true,
    photoGeoTagged: false,
  });

  // Track Mouse on Map
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
    const relY = Math.max(0, Math.min(rect.height, e.clientY - rect.top));
    
    // Simulate slight coordinate changes across the bbox
    const latOffset = (240 - relY) * 0.000045;
    const lngOffset = (relX - 320) * 0.000052;
    const currentLat = (28.6139 + latOffset).toFixed(4);
    const currentLng = (77.2090 + lngOffset).toFixed(4);

    setCoords({
      lat: `${currentLat}°N`,
      lng: `${currentLng}°E`,
      x: Math.round(relX),
      y: Math.round(relY),
    });
  };

  // Run Topology Validation - Resolves all errors to 0
  const handleRunValidation = () => {
    setIsValidating(true);
    setValidationProgress(15);

    const interval = setInterval(() => {
      setValidationProgress((prev) => {
        if (prev >= 90) {
          clearInterval(interval);
          setTimeout(() => {
            setIsValidating(false);
            setValidationProgress(100);
            setConflictsCount(0);
            setParcels((prev) =>
              prev.map((p) => ({
                ...p,
                status: "Valid",
                verified: true,
                conflictDetail: "",
              }))
            );
            if (selectedParcel) {
              setSelectedParcel((p) => ({
                ...p,
                status: "Valid",
                verified: true,
                conflictDetail: "",
              }));
            }
            toast({
              title: "All Topology Conflicts Resolved (0 Errors)",
              description: "GEOS Engine snapped all boundaries to legal survey lines. 1,284 parcels 100% verified with 0 errors.",
            });
          }, 400);
          return 100;
        }
        return prev + 25;
      });
    }, 200);
  };

  const handleResolveSingleConflict = (parcelId) => {
    setParcels((prev) =>
      prev.map((p) => (p.id === parcelId ? { ...p, status: "Valid", verified: true, conflictDetail: "" } : p))
    );
    setConflictsCount((c) => Math.max(0, c - 1));
    if (selectedParcel && selectedParcel.id === parcelId) {
      setSelectedParcel((p) => ({ ...p, status: "Valid", verified: true, conflictDetail: "" }));
    }
    toast({
      title: "Boundary Dispute Resolved (0 Errors)",
      description: "Overlapping edge snapped to shared median line. 0 conflicts on this parcel.",
    });
  };

  // Export GIS GeoJSON
  const handleExportGIS = () => {
    const geojsonData = {
      type: "FeatureCollection",
      crs: {
        type: "name",
        properties: { name: "urn:ogc:def:crs:EPSG::32643" }, // UTM 43N
      },
      metadata: {
        project: "ParcelAI Urban Cadastral Survey",
        organization: "Smart Land Governance - SIH 2026",
        exportedAt: new Date().toISOString(),
        totalParcels: parcels.length,
        averageConfidence: "95.6%",
      },
      features: parcels.map((p, idx) => ({
        type: "Feature",
        id: p.id,
        properties: {
          khasra_no: p.khasra,
          area_sqm: parseFloat(p.area),
          owner_name: p.owner,
          land_use: p.landUse,
          building_count: p.buildings,
          ai_confidence: p.confidence,
          topology_status: p.status,
          is_verified: p.verified,
        },
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [77.2085 + idx * 0.0003, 28.6135 + idx * 0.0002],
              [77.2092 + idx * 0.0003, 28.6136 + idx * 0.0002],
              [77.2094 + idx * 0.0003, 28.6142 + idx * 0.0002],
              [77.2086 + idx * 0.0003, 28.6141 + idx * 0.0002],
              [77.2085 + idx * 0.0003, 28.6135 + idx * 0.0002],
            ],
          ],
        },
      })),
    };

    const blob = new Blob([JSON.stringify(geojsonData, null, 2)], {
      type: "application/geo+json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "parcelai_cadastral_survey_utm43n.geojson";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast({
      title: "GIS Data Exported",
      description: "Downloaded 'parcelai_cadastral_survey_utm43n.geojson' for QGIS/ArcGIS.",
    });
  };

  // Toggle Parcel Verification
  const handleVerifyParcel = (parcelId) => {
    setParcels((prev) =>
      prev.map((p) => {
        if (p.id === parcelId) {
          const updated = {
            ...p,
            verified: !p.verified,
            status: !p.verified ? "Valid" : p.status,
          };
          setSelectedParcel(updated);
          return updated;
        }
        return p;
      })
    );
    toast({
      title: "Parcel Status Updated",
      description: `Parcel ${parcelId} marked as verified by Cadastral Officer.`,
    });
  };

  return (
    <div className="min-h-screen bg-navy-deep text-foreground flex flex-col font-sans select-none">
      {/* Top Navigation Bar */}
      <header className="h-14 border-b border-border bg-navy/90 backdrop-blur-xl flex items-center justify-between px-4 lg:px-6 shrink-0 z-20">
        <div className="flex items-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-datagrey hover:text-white text-sm transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
            <span className="hidden sm:inline font-medium">Home</span>
          </Link>
          <div className="h-5 w-px bg-border" />
          <div className="flex items-center gap-2">
            <span className="relative inline-flex h-7 w-7 items-center justify-center rounded-md bg-cyan/15 ring-1 ring-cyan/40">
              <MapPinned className="h-4 w-4 text-cyan-light" />
            </span>
            <span className="font-heading text-sm font-bold text-white tracking-tight">
              Parcel<span className="text-cyan-light">AI</span>
            </span>
            <span className="hidden md:inline text-xs text-datagrey/70 font-mono-coord">
              / Cadastral GIS Platform · Live Survey
            </span>
          </div>
        </div>

        {/* Center Telemetry Readout */}
        <div className="hidden lg:flex items-center gap-4 px-3 py-1 rounded-md bg-navy-deep/80 ring-1 ring-border text-xs font-mono-coord text-datagrey">
          <span className="flex items-center gap-1 text-cyan-light">
            <Satellite className="h-3.5 w-3.5" /> GNSS CORS: Locked (48 Sats)
          </span>
          <span className="text-border">|</span>
          <span className="text-success">RTK Accuracy: ±1.8 cm</span>
          <span className="text-border">|</span>
          <span>CRS: EPSG:32643 (UTM 43N)</span>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* 2-Sided Split View Toggle */}
          <button
            onClick={() => {
              setSplitView((s) => !s);
              toast({
                title: !splitView ? "2-Sided Split Screen Enabled" : "Unified Map Mode Active",
                description: !splitView
                  ? "Left Side: Raw Drone Imagery | Right Side: AI Vector Cadastre"
                  : "Returned to single layered composite GIS view.",
              });
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all border ${
              splitView
                ? "bg-cyan/20 border-cyan text-cyan-light shadow-sm"
                : "bg-white/5 border-border text-datagrey hover:text-white"
            }`}
            title="Toggle 2-Sided Split View (Drone vs Vector)"
          >
            <Columns2 className="h-3.5 w-3.5 text-cyan-light" />
            <span>{splitView ? "2 Sides (Active)" : "2 Sides Split View"}</span>
          </button>

          {/* Direct link to Survey Flow Wizard */}
          <Link
            to="/workflow"
            className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/5 hover:bg-white/10 text-white text-xs font-medium border border-border transition-colors"
          >
            <Workflow className="h-3.5 w-3.5 text-cyan-light" />
            <span>5-Stage Flow App</span>
            <ArrowRight className="h-3 w-3 text-cyan-light" />
          </Link>

          <button
            onClick={handleExportGIS}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-cyan hover:bg-cyan/90 text-white text-xs font-semibold shadow-sm transition-colors"
          >
            <Download className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Export GeoJSON</span>
          </button>
        </div>
      </header>

      {/* Main Workspace Layout */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Left Sidebar: GIS Layers Management */}
        <aside className="hidden lg:flex flex-col w-64 border-r border-border bg-navy/80 backdrop-blur-md overflow-y-auto shrink-0 z-10">
          <div className="p-4 space-y-6">
            {/* Project Base Layers */}
            <div>
              <div className="text-[10px] font-mono-coord tracking-wider text-cyan-light/80 mb-2 px-1">
                PROJECT DATASETS
              </div>
              <div className="space-y-1">
                <div className="flex items-center justify-between px-2.5 py-2 rounded-md hover:bg-white/5 transition-colors">
                  <div className="flex items-center gap-2 text-xs font-medium text-white">
                    <MapIcon className="h-4 w-4 text-cyan-light" />
                    <span>Drone Orthomosaic</span>
                  </div>
                  <InteractiveToggle checked={layers.imagery} onChange={() => toggleLayer("imagery")} />
                </div>
                <div className="flex items-center justify-between px-2.5 py-2 rounded-md hover:bg-white/5 transition-colors">
                  <div className="flex items-center gap-2 text-xs text-datagrey">
                    <MapPinned className="h-4 w-4 text-datagrey/80" />
                    <span>Survey Boundary</span>
                  </div>
                  <InteractiveToggle checked={layers.surveyArea} onChange={() => toggleLayer("surveyArea")} />
                </div>
                <div className="flex items-center justify-between px-2.5 py-2 rounded-md hover:bg-white/5 transition-colors">
                  <div className="flex items-center gap-2 text-xs text-datagrey">
                    <ScanLine className="h-4 w-4 text-datagrey/80" />
                    <span>Cadastral Grid</span>
                  </div>
                  <InteractiveToggle checked={layers.grid} onChange={() => toggleLayer("grid")} />
                </div>
                <div className="flex items-center justify-between px-2.5 py-2 rounded-md hover:bg-white/5 transition-colors">
                  <div className="flex items-center gap-2 text-xs text-datagrey">
                    <Mountain className="h-4 w-4 text-datagrey/80" />
                    <span>DSM Hillshade</span>
                  </div>
                  <InteractiveToggle checked={layers.dsm} onChange={() => toggleLayer("dsm")} />
                </div>
              </div>
            </div>

            {/* AI Segmented Layers */}
            <div>
              <div className="text-[10px] font-mono-coord tracking-wider text-cyan-light/80 mb-2 px-1">
                AI EXTRACTION LAYERS
              </div>
              <div className="space-y-1">
                <div className="flex items-center justify-between px-2.5 py-2 rounded-md hover:bg-white/5 transition-colors">
                  <div className="flex items-center gap-2 text-xs text-datagrey">
                    <span className="h-2.5 w-2.5 rounded-sm bg-cyan-light shadow-sm" />
                    <span>Parcel Boundaries</span>
                  </div>
                  <InteractiveToggle checked={layers.parcels} onChange={() => toggleLayer("parcels")} />
                </div>
                <div className="flex items-center justify-between px-2.5 py-2 rounded-md hover:bg-white/5 transition-colors">
                  <div className="flex items-center gap-2 text-xs text-datagrey">
                    <span className="h-2.5 w-2.5 rounded-sm bg-warning shadow-sm" />
                    <span>Building Footprints</span>
                  </div>
                  <InteractiveToggle checked={layers.buildings} onChange={() => toggleLayer("buildings")} color="bg-warning" />
                </div>
                <div className="flex items-center justify-between px-2.5 py-2 rounded-md hover:bg-white/5 transition-colors">
                  <div className="flex items-center gap-2 text-xs text-datagrey">
                    <span className="h-2.5 w-2.5 rounded-sm bg-success shadow-sm" />
                    <span>Roads & Corridors</span>
                  </div>
                  <InteractiveToggle checked={layers.roads} onChange={() => toggleLayer("roads")} color="bg-success" />
                </div>
                <div className="flex items-center justify-between px-2.5 py-2 rounded-md hover:bg-white/5 transition-colors">
                  <div className="flex items-center gap-2 text-xs text-datagrey">
                    <span className="h-2.5 w-2.5 rounded-sm bg-[#9b6dff] shadow-sm" />
                    <span>Land Use Zoning</span>
                  </div>
                  <InteractiveToggle checked={layers.landUse} onChange={() => toggleLayer("landUse")} color="bg-[#9b6dff]" />
                </div>
              </div>
            </div>

            {/* Topology Validation Layers */}
            <div>
              <div className="text-[10px] font-mono-coord tracking-wider text-cyan-light/80 mb-2 px-1">
                TOPOLOGY VALIDATION
              </div>
              <div className="space-y-1">
                <div className="flex items-center justify-between px-2.5 py-2 rounded-md hover:bg-white/5 transition-colors">
                  <div className="flex items-center gap-2 text-xs text-datagrey">
                    <AlertTriangle className="h-3.5 w-3.5 text-err" />
                    <span>Overlapping Parcels</span>
                  </div>
                  <InteractiveToggle checked={layers.overlapping} onChange={() => toggleLayer("overlapping")} color="bg-err" />
                </div>
                <div className="flex items-center justify-between px-2.5 py-2 rounded-md hover:bg-white/5 transition-colors">
                  <div className="flex items-center gap-2 text-xs text-datagrey">
                    <XCircle className="h-3.5 w-3.5 text-err" />
                    <span>Geometry Conflicts</span>
                  </div>
                  <InteractiveToggle checked={layers.invalidGeo} onChange={() => toggleLayer("invalidGeo")} color="bg-err" />
                </div>
                <div className="flex items-center justify-between px-2.5 py-2 rounded-md hover:bg-white/5 transition-colors">
                  <div className="flex items-center gap-2 text-xs text-datagrey">
                    <ScanLine className="h-3.5 w-3.5 text-warning" />
                    <span>Sliver Gaps</span>
                  </div>
                  <InteractiveToggle checked={layers.gaps} onChange={() => toggleLayer("gaps")} color="bg-warning" />
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Center Interactive Map Viewer */}
        <main
          className="flex-1 relative overflow-hidden bg-navy-deep cursor-crosshair"
          onMouseMove={handleMouseMove}
        >
          {/* Map Viewer - Conditional Split View (2 Sides) vs Single Unified Map */}
          {splitView ? (
            /* ================= DUAL SPLIT VIEW (2 SIDES) ================= */
            <div className="h-full w-full flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-border">
              {/* SIDE 1: RAW DRONE ORTHOMOSAIC */}
              <div className="flex-1 relative overflow-hidden bg-[#070b14] flex flex-col">
                <div className="h-9 border-b border-border bg-navy/95 backdrop-blur px-3 flex items-center justify-between text-xs font-mono-coord text-cyan-light shrink-0 z-10">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-cyan-light animate-ping" />
                    <span className="font-semibold text-white">SIDE 1 · RAW DRONE ORTHOMOSAIC</span>
                  </div>
                  <span className="text-[10px] text-datagrey hidden sm:inline">GSD: 2.4 cm/px · RGB Sensor</span>
                </div>

                <div
                  className="flex-1 relative overflow-hidden transition-transform duration-200 ease-out origin-center"
                  style={{ transform: `scale(${zoom})` }}
                >
                  <Image
                    src={MAP_IMG}
                    alt="Raw Drone Orthomosaic"
                    className="absolute inset-0 h-full w-full object-cover"
                    fittingType="fill"
                  />
                  {layers.grid && <div className="absolute inset-0 gis-grid-fine opacity-40 pointer-events-none" />}
                </div>

                <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded bg-navy/85 backdrop-blur ring-1 ring-border text-[10px] font-mono-coord text-datagrey z-10">
                  Raw Sensor RGB · Unprocessed Flyover
                </div>
              </div>

              {/* SIDE 2: AI VECTOR CADASTRAL */}
              <div className="flex-1 relative overflow-hidden bg-[#070b14] flex flex-col">
                <div className="h-9 border-b border-border bg-navy/95 backdrop-blur px-3 flex items-center justify-between text-xs font-mono-coord text-success shrink-0 z-10">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-success" />
                    <span className="font-semibold text-white">SIDE 2 · AI VECTOR CADASTRAL</span>
                  </div>
                  <span className="text-[10px] text-cyan-light">Interactive · Click to Inspect</span>
                </div>

                <div
                  className="flex-1 relative overflow-hidden transition-transform duration-200 ease-out origin-center"
                  style={{ transform: `scale(${zoom})` }}
                >
                  <div className="absolute inset-0 bg-[#090e1a]" />
                  {layers.grid && <div className="absolute inset-0 gis-grid-fine opacity-50 pointer-events-none" />}

                  <svg
                    className="absolute inset-0 h-full w-full"
                    viewBox="0 0 680 480"
                    preserveAspectRatio="none"
                  >
                    {/* Roads & Pathways */}
                    {layers.roads && (
                      <g fill="none" stroke="hsl(146 60% 45%)" strokeWidth="2.5" strokeDasharray="8 4" opacity="0.8">
                        <line x1="0" y1="395" x2="680" y2="395" />
                        <line x1="0" y1="100" x2="680" y2="100" />
                        <line x1="260" y1="0" x2="260" y2="480" strokeWidth="2" />
                        <text x="20" y="390" fill="hsl(146 60% 65%)" fontSize="10" fontFamily="monospace">
                          Access Road 6m
                        </text>
                      </g>
                    )}

                    {/* Land Use Zoning */}
                    {layers.landUse && (
                      <g opacity="0.15" pointerEvents="none">
                        <polygon points="80,120 400,100 410,210 90,215" fill="#38bdf8" />
                        <polygon points="90,235 430,240 430,370 100,370" fill="#a855f7" />
                        <polygon points="420,120 600,130 600,380 425,220" fill="#22c55e" />
                      </g>
                    )}

                    {/* Parcels */}
                    {layers.parcels && (
                      <g>
                        {parcels.map((p) => {
                          const isSelected = selectedParcel?.id === p.id;
                          const isConflict = p.status === "Conflict" && layers.overlapping;

                          return (
                            <g key={p.id} className="cursor-pointer group">
                              <polygon
                                points={p.points}
                                onClick={() => setSelectedParcel(p)}
                                fill={
                                  isSelected
                                    ? "hsl(189 100% 50% / 0.45)"
                                    : isConflict
                                    ? "hsl(0 80% 55% / 0.3)"
                                    : "hsl(189 75% 65% / 0.16)"
                                }
                                stroke={
                                  isSelected
                                    ? "#38bdf8"
                                    : isConflict
                                    ? "#ef4444"
                                    : "hsl(189 75% 65%)"
                                }
                                strokeWidth={isSelected ? "3" : isConflict ? "2.2" : "1.75"}
                                className="transition-all duration-150 hover:fill-cyan/40"
                              />
                              <text
                                x={p.center.x}
                                y={p.center.y}
                                textAnchor="middle"
                                fill={isConflict ? "#fca5a5" : "#e0f2fe"}
                                fontSize="11"
                                fontFamily="monospace"
                                fontWeight="bold"
                                className="pointer-events-none drop-shadow-md"
                              >
                                #{p.khasra}
                              </text>
                            </g>
                          );
                        })}
                      </g>
                    )}

                    {/* Buildings */}
                    {layers.buildings && (
                      <g fill="hsl(41 89% 61% / 0.3)" stroke="hsl(41 89% 61%)" strokeWidth="1.5">
                        <rect x="120" y="140" width="45" height="35" rx="2" />
                        <rect x="175" y="152" width="32" height="28" rx="2" />
                        <rect x="295" y="125" width="48" height="40" rx="2" />
                        <rect x="355" y="128" width="38" height="35" rx="2" />
                        <rect x="465" y="150" width="42" height="38" rx="2" />
                        <rect x="140" y="270" width="55" height="45" rx="2" />
                        <rect x="320" y="280" width="40" height="35" rx="2" />
                      </g>
                    )}

                    {/* Conflict Marker */}
                    {layers.overlapping && (
                      <g pointerEvents="none">
                        <circle cx="330" cy="150" r="7" fill="#ef4444" className="animate-ping opacity-75" />
                        <circle cx="330" cy="150" r="5" fill="#ef4444" />
                      </g>
                    )}
                  </svg>
                </div>

                <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded bg-navy/85 backdrop-blur ring-1 ring-border text-[10px] font-mono-coord text-cyan-light z-10">
                  AI Model: U-Net ResNet50 · 98.4% IoU
                </div>
              </div>
            </div>
          ) : (
            /* ================= UNIFIED COMPOSITE MAP VIEW (Single) ================= */
            <div
              className="absolute inset-0 transition-transform duration-200 ease-out origin-center"
              style={{
                transform: `scale(${zoom})`,
                filter: layers.dsm ? "contrast(140%) brightness(85%) hue-rotate(180deg)" : "none",
              }}
            >
              {/* Drone Orthomosaic Image Layer */}
              {layers.imagery ? (
                <Image
                  src={MAP_IMG}
                  alt="Drone orthomosaic survey map"
                  className="absolute inset-0 h-full w-full object-cover opacity-85"
                  fittingType="fill"
                />
              ) : (
                <div className="absolute inset-0 bg-[#0c121e]" />
              )}

              {/* Fine GIS Grid overlay */}
              {layers.grid && <div className="absolute inset-0 gis-grid-fine opacity-60 pointer-events-none" />}

              {/* Survey Area Boundary */}
              {layers.surveyArea && (
                <div className="absolute inset-8 border border-dashed border-cyan/40 pointer-events-none rounded-sm">
                  <span className="absolute top-2 left-2 text-[9px] font-mono-coord text-cyan-light bg-navy/70 px-1.5 py-0.5 rounded">
                    AOI: 4.8 Hectares
                  </span>
                </div>
              )}

              {/* Interactive Vector GIS Overlay (SVG) */}
              <svg
                className="absolute inset-0 h-full w-full"
                viewBox="0 0 680 480"
                preserveAspectRatio="none"
              >
                {/* Roads & Pathways Layer */}
                {layers.roads && (
                  <g fill="none" stroke="hsl(146 60% 45%)" strokeWidth="2.5" strokeDasharray="8 4" opacity="0.8">
                    <line x1="0" y1="395" x2="680" y2="395" />
                    <line x1="0" y1="100" x2="680" y2="100" />
                    <line x1="260" y1="0" x2="260" y2="480" strokeWidth="2" />
                    <text x="20" y="390" fill="hsl(146 60% 65%)" fontSize="10" fontFamily="monospace">
                      Access Road 6m
                    </text>
                  </g>
                )}

                {/* Land Use Zoning Tint */}
                {layers.landUse && (
                  <g opacity="0.12" pointerEvents="none">
                    <polygon points="80,120 400,100 410,210 90,215" fill="#38bdf8" />
                    <polygon points="90,235 430,240 430,370 100,370" fill="#a855f7" />
                    <polygon points="420,120 600,130 600,380 425,220" fill="#22c55e" />
                  </g>
                )}

                {/* Parcel Polygons (Clickable) */}
                {layers.parcels && (
                  <g>
                    {parcels.map((p) => {
                      const isSelected = selectedParcel?.id === p.id;
                      const isConflict = p.status === "Conflict" && layers.overlapping;

                      return (
                        <g key={p.id} className="cursor-pointer group">
                          <polygon
                            points={p.points}
                            onClick={() => setSelectedParcel(p)}
                            fill={
                              isSelected
                                ? "hsl(189 100% 50% / 0.35)"
                                : isConflict
                                ? "hsl(0 80% 55% / 0.22)"
                                : "hsl(189 75% 65% / 0.08)"
                            }
                            stroke={
                              isSelected
                                ? "#38bdf8"
                                : isConflict
                                ? "#ef4444"
                                : "hsl(189 75% 65%)"
                            }
                            strokeWidth={isSelected ? "3" : isConflict ? "2.2" : "1.75"}
                            className="transition-all duration-150 hover:fill-cyan/30"
                          />
                          {/* Khasra Label */}
                          <text
                            x={p.center.x}
                            y={p.center.y}
                            textAnchor="middle"
                            fill={isConflict ? "#fca5a5" : "#e0f2fe"}
                            fontSize="11"
                            fontFamily="monospace"
                            fontWeight="bold"
                            className="pointer-events-none drop-shadow-md"
                          >
                            #{p.khasra}
                          </text>
                        </g>
                      );
                    })}
                  </g>
                )}

                {/* Building Footprint Polygons Layer */}
                {layers.buildings && (
                  <g fill="hsl(41 89% 61% / 0.2)" stroke="hsl(41 89% 61%)" strokeWidth="1.5">
                    <rect x="120" y="140" width="45" height="35" rx="2" />
                    <rect x="175" y="152" width="32" height="28" rx="2" />
                    <rect x="295" y="125" width="48" height="40" rx="2" />
                    <rect x="355" y="128" width="38" height="35" rx="2" />
                    <rect x="465" y="150" width="42" height="38" rx="2" />
                    <rect x="140" y="270" width="55" height="45" rx="2" />
                    <rect x="320" y="280" width="40" height="35" rx="2" />
                  </g>
                )}

                {/* Conflict Highlight Markers */}
                {layers.overlapping && (
                  <g pointerEvents="none">
                    <circle cx="330" cy="150" r="7" fill="#ef4444" className="animate-ping opacity-75" />
                    <circle cx="330" cy="150" r="5" fill="#ef4444" />
                  </g>
                )}
              </svg>
            </div>
          )}

          {/* Map Navigation & Zoom Controls (Floating Top-Left) */}
          <div className="absolute top-4 left-4 flex flex-col gap-1.5 z-10">
            <div className="flex items-center rounded-lg bg-navy/90 backdrop-blur-md ring-1 ring-border p-1 shadow-lg">
              <button
                onClick={() => setZoom((z) => Math.min(2.5, +(z + 0.25).toFixed(2)))}
                className="p-1.5 text-datagrey hover:text-white rounded hover:bg-white/10 transition-colors"
                title="Zoom In"
                aria-label="Zoom In"
              >
                <ZoomIn className="h-4 w-4" />
              </button>
              <div className="h-4 w-px bg-border mx-1" />
              <button
                onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.25).toFixed(2)))}
                className="p-1.5 text-datagrey hover:text-white rounded hover:bg-white/10 transition-colors"
                title="Zoom Out"
                aria-label="Zoom Out"
              >
                <ZoomOut className="h-4 w-4" />
              </button>
              <div className="h-4 w-px bg-border mx-1" />
              <button
                onClick={() => setZoom(1)}
                className="px-2 py-1 text-[10px] font-mono-coord text-cyan-light hover:text-white rounded hover:bg-white/10 transition-colors"
                title="Reset Zoom"
              >
                {Math.round(zoom * 100)}%
              </button>
            </div>

            {/* Quick Layer Toggles */}
            <div className="flex gap-1.5">
              <button
                onClick={() => toggleLayer("imagery")}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium backdrop-blur-md ring-1 ring-border shadow-sm transition-all ${
                  layers.imagery ? "bg-cyan/20 text-cyan-light ring-cyan/40" : "bg-navy/80 text-datagrey"
                }`}
              >
                {layers.imagery ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                Imagery
              </button>
              <button
                onClick={() => toggleLayer("grid")}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium backdrop-blur-md ring-1 ring-border shadow-sm transition-all ${
                  layers.grid ? "bg-cyan/20 text-cyan-light ring-cyan/40" : "bg-navy/80 text-datagrey"
                }`}
              >
                <ScanLine className="h-3 w-3" />
                Grid
              </button>
            </div>
          </div>

          {/* Compass & Scale Indicator (Top-Right) */}
          <div className="absolute top-4 right-4 flex flex-col items-center gap-1.5 z-10 pointer-events-none">
            <div className="flex flex-col items-center px-2 py-1.5 rounded-md bg-navy/85 backdrop-blur ring-1 ring-border shadow-md">
              <Navigation className="h-4 w-4 text-cyan-light rotate-0 drop-shadow" />
              <span className="text-[9px] font-mono-coord font-bold text-white">N</span>
            </div>
          </div>

          {/* Scale Legend (Bottom-Left) */}
          <div className="absolute bottom-4 left-4 flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-navy/85 backdrop-blur ring-1 ring-border shadow-md z-10">
            <div className="flex items-center gap-1">
              <div className="h-1.5 w-14 bg-cyan-light/80 rounded-sm" />
              <span className="text-[10px] font-mono-coord text-white">50m</span>
            </div>
          </div>

          {/* Real-Time Cursor Coordinates (Bottom-Right) */}
          <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-md bg-navy/85 backdrop-blur ring-1 ring-border font-mono-coord text-[11px] text-datagrey shadow-md z-10 flex items-center gap-2">
            <Crosshair className="h-3.5 w-3.5 text-cyan-light animate-pulse" />
            <span className="text-white font-medium">{coords.lat}</span>
            <span>·</span>
            <span className="text-white font-medium">{coords.lng}</span>
            <span className="text-[10px] text-datagrey/60 hidden sm:inline">({coords.x}, {coords.y})</span>
          </div>

          {/* Click to Select Tip (Floating Bottom Center) */}
          {!selectedParcel && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 hidden md:flex items-center gap-2 px-3 py-1 rounded-full bg-navy/90 backdrop-blur ring-1 ring-cyan/40 text-[11px] font-mono-coord text-cyan-light shadow-lg">
              <Sparkles className="h-3 w-3" />
              Click any parcel on the map to inspect cadastral title & topology
            </div>
          )}
        </main>

        {/* Right Sidebar: AI Extraction Analytics & Actions */}
        <aside className="hidden xl:flex flex-col w-80 border-l border-border bg-navy/80 backdrop-blur-md overflow-y-auto shrink-0 z-10">
          <div className="p-5 space-y-5">
            {/* Header */}
            <div>
              <div className="text-[10px] font-mono-coord tracking-wider text-cyan-light/80 mb-1">
                AI EXTRACTION METRICS
              </div>
              <div className="text-sm font-semibold text-white">Survey Sector NZ-14 · Real-Time</div>
            </div>

            {/* Statistics Cards */}
            <div className="space-y-2">
              <div className="flex items-center justify-between rounded-lg bg-blue/40 ring-1 ring-border/70 px-3.5 py-2.5">
                <span className="text-xs text-datagrey">Parcels Delineated</span>
                <span className="text-sm font-mono-coord font-semibold text-white">1,284</span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-blue/40 ring-1 ring-border/70 px-3.5 py-2.5">
                <span className="text-xs text-datagrey">Building Footprints</span>
                <span className="text-sm font-mono-coord font-semibold text-white">947</span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-blue/40 ring-1 ring-border/70 px-3.5 py-2.5">
                <span className="text-xs text-datagrey">Road Segments</span>
                <span className="text-sm font-mono-coord font-semibold text-white">126</span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-blue/40 ring-1 ring-border/70 px-3.5 py-2.5">
                <span className="text-xs text-datagrey">Topology Conflicts</span>
                <span className={`text-sm font-mono-coord font-semibold ${conflictsCount > 0 ? "text-warning" : "text-success"}`}>
                  {conflictsCount > 0 ? `${conflictsCount} flagged` : "0 (All Resolved · Pass)"}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-blue/40 ring-1 ring-border/70 px-3.5 py-2.5">
                <span className="text-xs text-datagrey">Mean AI Confidence</span>
                <span className="text-sm font-mono-coord font-semibold text-cyan-light">94.7%</span>
              </div>
            </div>

            {/* Validation Progress Card */}
            <div className="rounded-lg bg-blue/40 ring-1 ring-border/70 p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-datagrey">Spatial Topology Engine</span>
                <span className="text-xs font-mono-coord text-success inline-flex items-center gap-1">
                  {isValidating ? (
                    <>
                      <Loader2 className="h-3 w-3 animate-spin text-cyan-light" />
                      Validating...
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="h-3 w-3" />
                      100% Complete
                    </>
                  )}
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-border overflow-hidden">
                <div
                  className="h-full bg-cyan-light transition-all duration-300"
                  style={{ width: `${validationProgress}%` }}
                />
              </div>
              <div className="text-[10px] text-datagrey/80 mt-2 font-mono-coord">
                {isValidating ? "Checking polygon intersections..." : "GEOS / Shapely topology checks passed"}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2.5 pt-2">
              <Button
                type="button"
                onClick={handleRunValidation}
                disabled={isValidating}
                className="w-full h-10 bg-cyan hover:bg-cyan/90 text-white text-xs font-semibold shadow-md flex items-center justify-center gap-2"
              >
                {isValidating ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <ShieldCheck className="h-4 w-4" />
                )}
                <span>
                  {conflictsCount > 0 ? "Resolve All Conflicts & Validate (0 Errors)" : "Re-Run Validation (0 Errors)"}
                </span>
              </Button>

              <Button
                type="button"
                variant="outline"
                onClick={handleExportGIS}
                className="w-full h-10 bg-white/5 hover:bg-white/10 border-border text-white text-xs font-semibold flex items-center justify-center gap-2"
              >
                <Download className="h-4 w-4 text-cyan-light" />
                <span>Export Cadastral GIS Data</span>
              </Button>

              <Button
                type="button"
                variant="outline"
                onClick={() => setFieldModalOpen(true)}
                className="w-full h-10 bg-white/5 hover:bg-white/10 border-border text-white text-xs font-semibold flex items-center justify-center gap-2"
              >
                <Crosshair className="h-4 w-4 text-warning" />
                <span>Open Field Verification (Ground Truth)</span>
              </Button>
            </div>

            {/* Map Legend */}
            <div className="pt-4 border-t border-border/70">
              <div className="text-[10px] font-mono-coord tracking-wider text-cyan-light/80 mb-2.5">
                SYMBOLOGY LEGEND
              </div>
              <div className="space-y-2 text-xs text-datagrey">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-sm bg-cyan-light" />
                  <span>AI Delineated Parcel Boundary</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-sm bg-warning" />
                  <span>Extracted Building Footprint</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-sm bg-success" />
                  <span>Access Road Corridor</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-sm bg-err" />
                  <span>Boundary Conflict / Overlap</span>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Cadastral Parcel Inspector Dialog */}
      <Dialog open={!!selectedParcel} onOpenChange={(open) => !open && setSelectedParcel(null)}>
        <DialogContent className="sm:max-w-md bg-navy border-border text-foreground">
          {selectedParcel && (
            <>
              <DialogHeader>
                <div className="flex items-center justify-between pr-4">
                  <span className="text-[10px] font-mono-coord text-cyan-light tracking-wider uppercase">
                    Cadastral Record Details
                  </span>
                  <Badge
                    variant={selectedParcel.status === "Conflict" ? "destructive" : "default"}
                    className={
                      selectedParcel.status === "Conflict"
                        ? "bg-err text-white"
                        : "bg-success/20 text-success border-success/40"
                    }
                  >
                    {selectedParcel.status === "Conflict" ? "Conflict Flagged" : "Topology Valid"}
                  </Badge>
                </div>
                <DialogTitle className="text-xl font-bold text-white flex items-center gap-2 pt-1">
                  Khasra No. #{selectedParcel.khasra}
                </DialogTitle>
                <DialogDescription className="text-datagrey font-mono-coord text-xs">
                  Parcel UID: {selectedParcel.id}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-3 py-2 text-xs">
                <div className="grid grid-cols-2 gap-2">
                  <div className="p-3 rounded-lg bg-navy-deep/80 ring-1 ring-border">
                    <span className="text-datagrey block mb-1">Calculated Area</span>
                    <span className="text-sm font-bold text-white font-mono-coord">{selectedParcel.area}</span>
                    <span className="text-[10px] text-datagrey/60 block">{selectedParcel.areaSqFt}</span>
                  </div>
                  <div className="p-3 rounded-lg bg-navy-deep/80 ring-1 ring-border">
                    <span className="text-datagrey block mb-1">AI Boundary Confidence</span>
                    <span className="text-sm font-bold text-cyan-light font-mono-coord">{selectedParcel.confidence}</span>
                    <span className="text-[10px] text-success block">U-Net Segmenter</span>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-navy-deep/80 ring-1 ring-border space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-datagrey">Registered Title:</span>
                    <span className="text-white font-medium">{selectedParcel.owner}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-datagrey">Land Use Class:</span>
                    <span className="text-white font-medium">{selectedParcel.landUse}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-datagrey">Building Count:</span>
                    <span className="text-white font-medium">{selectedParcel.buildings} Structure(s)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-datagrey">Officer Verification:</span>
                    <span className={selectedParcel.verified ? "text-success font-semibold" : "text-warning"}>
                      {selectedParcel.verified ? "✓ Verified & Approved" : "Pending Field Sign-Off"}
                    </span>
                  </div>
                </div>

                {selectedParcel.status === "Conflict" && (
                  <div className="p-3 rounded-lg bg-err/10 ring-1 ring-err/30 text-err flex flex-col gap-1.5">
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                      <span>{selectedParcel.conflictDetail}</span>
                    </div>
                    <div className="flex items-center gap-2 mt-1 ml-6">
                      <Button
                        type="button"
                        size="sm"
                        onClick={() => handleResolveSingleConflict(selectedParcel.id)}
                        className="h-7 text-[11px] bg-success hover:bg-success/90 text-white font-semibold shadow-sm"
                      >
                        <Check className="h-3 w-3 mr-1" />
                        Snap Boundary (Fix Error)
                      </Button>
                      <Link
                        to="/workflow?step=3"
                        className="text-xs font-semibold text-cyan-light hover:underline"
                      >
                        Open Stage 03 Workflow →
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              <DialogFooter className="flex-col sm:flex-row gap-2">
                <Link
                  to="/workflow?step=5"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md bg-white/5 hover:bg-white/10 border border-border text-white text-xs font-medium transition-colors"
                >
                  <FileText className="h-3.5 w-3.5 text-cyan-light" />
                  <span>Sanad (Stage 5)</span>
                </Link>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => handleExportGIS()}
                  className="w-full sm:w-auto text-xs bg-white/5 border-border text-white hover:bg-white/10"
                >
                  <Download className="h-3.5 w-3.5 mr-1.5 text-cyan-light" />
                  GeoJSON
                </Button>
                <Button
                  type="button"
                  onClick={() => handleVerifyParcel(selectedParcel.id)}
                  className={`w-full sm:w-auto text-xs font-semibold ${
                    selectedParcel.verified
                      ? "bg-navy-deep border border-border text-white hover:bg-white/10"
                      : "bg-cyan hover:bg-cyan/90 text-white"
                  }`}
                >
                  <UserCheck className="h-3.5 w-3.5 mr-1.5" />
                  {selectedParcel.verified ? "Revoke Approval" : "Sign & Approve"}
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Field Ground-Truthing Modal */}
      <Dialog open={fieldModalOpen} onOpenChange={setFieldModalOpen}>
        <DialogContent className="sm:max-w-lg bg-navy border-border text-foreground">
          <DialogHeader>
            <div className="flex items-center gap-2 text-cyan-light">
              <Crosshair className="h-4 w-4" />
              <span className="text-xs font-mono-coord uppercase tracking-wider">Field Ground-Truthing Module</span>
            </div>
            <DialogTitle className="text-xl font-bold text-white">
              GNSS / CORS Survey Calibration
            </DialogTitle>
            <DialogDescription className="text-datagrey text-xs">
              Synchronize field rover observations with AI cadastral boundaries.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-2 text-xs">
            {/* Rover Status */}
            <div className="grid grid-cols-2 gap-2.5">
              <div className="p-3 rounded-lg bg-navy-deep/80 ring-1 ring-border">
                <span className="text-datagrey block mb-1">GNSS Rover Status</span>
                <span className="text-sm font-bold text-success font-mono-coord flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-success animate-pulse" />
                  RTK FIXED (48 Sats)
                </span>
                <span className="text-[10px] text-datagrey/70 mt-1 block">Hz: ±1.8cm · Vt: ±2.4cm</span>
              </div>
              <div className="p-3 rounded-lg bg-navy-deep/80 ring-1 ring-border">
                <span className="text-datagrey block mb-1">CORS Base Station</span>
                <span className="text-sm font-bold text-cyan-light font-mono-coord">DEL-CORS-02</span>
                <span className="text-[10px] text-datagrey/70 mt-1 block">Baseline: 3.2 km</span>
              </div>
            </div>

            {/* Field Verification Checklist */}
            <div className="p-3 rounded-lg bg-navy-deep/80 ring-1 ring-border space-y-2">
              <span className="font-semibold text-white block mb-1">Verification Checklist:</span>
              {Object.entries({
                rtkFix: "Verify RTK base station position & baseline fix",
                corsConnected: "Connect Survey of India CORS real-time stream",
                boundaryPegs: "Check physical boundary stones / demarcation pegs",
                ownerConsent: "Obtain landowner presence & thumbprint verification",
                photoGeoTagged: "Capture geo-tagged verification photograph",
              }).map(([key, label]) => (
                <label key={key} className="flex items-center gap-2 text-datagrey cursor-pointer hover:text-white">
                  <input
                    type="checkbox"
                    checked={fieldChecklist[key]}
                    onChange={(e) =>
                      setFieldChecklist((prev) => ({ ...prev, [key]: e.target.checked }))
                    }
                    className="rounded border-border bg-navy text-cyan focus:ring-cyan"
                  />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setFieldModalOpen(false)}
              className="text-xs bg-white/5 border-border text-white"
            >
              Cancel
            </Button>
            <Button
              type="button"
              onClick={() => {
                setFieldModalOpen(false);
                toast({
                  title: "Field Data Synchronized",
                  description: "Ground truth observations matched with AI boundaries. 0.8% error margin confirmed.",
                });
              }}
              className="text-xs bg-cyan hover:bg-cyan/90 text-white font-semibold"
            >
              <Check className="h-3.5 w-3.5 mr-1.5" />
              Sync Field Survey to Database
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}