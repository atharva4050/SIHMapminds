import React, { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Plane, Cpu, ShieldCheck, Radio, FileCheck, CheckCircle2,
  AlertTriangle, ChevronRight, ChevronLeft, Download, Upload,
  RefreshCw, Check, ArrowRight, MapPin, Satellite, FileText,
  Printer, QrCode, Layers, Database, Sparkles, UserCheck, Shield
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { Image } from "@/components/ui/image";

const stages = [
  { id: 1, title: "Flight Ingestion", short: "01. Ingestion", icon: Plane },
  { id: 2, title: "AI Extraction", short: "02. AI Inference", icon: Cpu },
  { id: 3, title: "Topology QA/QC", short: "03. Validation", icon: ShieldCheck },
  { id: 4, title: "CORS Ground-Truth", short: "04. Ground-Truth", icon: Radio },
  { id: 5, title: "SVAMITVA Sanad & Export", short: "05. Sanad & GIS", icon: FileCheck },
];

export default function Workflow() {
  const { toast } = useToast();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialStep = parseInt(searchParams.get("step") || "1", 10);
  const [currentStep, setCurrentStep] = useState(
    initialStep >= 1 && initialStep <= 5 ? initialStep : 1
  );

  useEffect(() => {
    const stepParam = parseInt(searchParams.get("step") || "1", 10);
    if (stepParam >= 1 && stepParam <= 5) {
      setCurrentStep(stepParam);
    }
  }, [searchParams]);

  const setStep = (step) => {
    setCurrentStep(step);
    setSearchParams({ step: step.toString() });
  };

  // Stage 1: Flight Mission Data
  const [flightConfig, setFlightConfig] = useState({
    state: "NCT of Delhi",
    district: "South West Delhi",
    tehsil: "Vasant Vihar",
    sector: "Sector NZ-14",
    droneModel: "DJI Matrice 300 RTK + Zenmuse P1",
    gsd: "2.4 cm/px",
    altitude: "120 m AGL",
    crs: "EPSG:32643 (UTM Zone 43N)",
    fileLoaded: true,
  });

  // Stage 2: AI Execution Simulation
  const [isInferencing, setIsInferencing] = useState(false);
  const [inferenceStep, setInferenceStep] = useState(0);
  const [inferenceLogs, setInferenceLogs] = useState([
    "Orthomosaic ready for patch tiling...",
  ]);
  const [inferenceCompleted, setInferenceCompleted] = useState(true);

  const runAiExtraction = () => {
    setIsInferencing(true);
    setInferenceCompleted(false);
    setInferenceStep(1);
    setInferenceLogs(["[0.2s] Ingesting GeoTIFF: orthomosaic_sector_nz14.tif (1.42 GB)"]);

    setTimeout(() => {
      setInferenceStep(2);
      setInferenceLogs((prev) => [
        ...prev,
        "[0.8s] Tiling raster into 512x512 tiles with 64px halo padding (484 tiles generated)",
      ]);
    }, 800);

    setTimeout(() => {
      setInferenceStep(3);
      setInferenceLogs((prev) => [
        ...prev,
        "[1.8s] Running U-Net ResNet50 model: Cadastral Boundary Segmentation",
        "[2.4s] Running YOLOv8-OBB: Extracting orthogonal building footprints",
      ]);
    }, 1800);

    setTimeout(() => {
      setInferenceStep(4);
      setInferenceLogs((prev) => [
        ...prev,
        "[3.2s] Douglas-Peucker contour tracing & topological boundary regularization",
        "[3.9s] Inference Complete: 1,284 Parcels, 947 Buildings, 126 Road Segments.",
      ]);
      setIsInferencing(false);
      setInferenceCompleted(true);
      toast({
        title: "AI Extraction Completed",
        description: "Successfully delineated 1,284 cadastral parcel boundaries.",
      });
    }, 3900);
  };

  // Stage 3: Topology QA/QC
  const [conflictResolved, setConflictResolved] = useState(false);
  const [selectedResolution, setSelectedResolution] = useState("median");

  const handleResolveConflict = () => {
    setConflictResolved(true);
    toast({
      title: "Boundary Overlap Resolved",
      description: "Snapped boundary to shared cadastral median line. 0 topological errors remaining.",
    });
  };

  // Stage 4: Ground Truth Calibration & Digital Sign-off
  const [signedByOfficer, setSignedByOfficer] = useState(false);
  const [officerConsent, setOfficerConsent] = useState(false);

  const handleSignOff = () => {
    if (!officerConsent) {
      toast({
        title: "Certification Required",
        description: "Please check the legal certification checkbox before signing.",
        variant: "destructive",
      });
      return;
    }
    setSignedByOfficer(true);
    toast({
      title: "Digital Survey Certificate Sealed",
      description: "Signed by Dr. A. K. Sharma (Chief Cadastral Surveyor). Validated against Survey of India CORS.",
    });
  };

  // Stage 5: Exports
  const handleDownloadGeoJSON = () => {
    const sample = {
      type: "FeatureCollection",
      crs: { type: "name", properties: { name: "urn:ogc:def:crs:EPSG::32643" } },
      metadata: {
        project: "SVAMITVA Urban Cadastral Survey - Sector NZ-14",
        officer: "Dr. A. K. Sharma",
        signedDate: new Date().toISOString(),
      },
      features: [
        {
          type: "Feature",
          properties: {
            khasra_no: "142/1",
            upin: "UPIN-DL-NZ-2026-00142-1",
            owner: "Devi Ram & Sons",
            area_sqm: 342.6,
            verified: true,
          },
          geometry: {
            type: "Polygon",
            coordinates: [[[77.2085, 28.6135], [77.2092, 28.6136], [77.2094, 28.6142], [77.2086, 28.6141], [77.2085, 28.6135]]],
          },
        },
      ],
    };

    const blob = new Blob([JSON.stringify(sample, null, 2)], { type: "application/geo+json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "svamitva_cadastral_sector_nz14.geojson";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast({
      title: "GeoJSON Exported",
      description: "Downloaded svamitva_cadastral_sector_nz14.geojson",
    });
  };

  const handleDownloadCSV = () => {
    const csvContent =
      "Khasra_No,UPIN,Owner_Name,Calculated_Area_Sqm,Land_Use,Buildings,Survey_Date,Topology_Status,Verification\n" +
      '142/1,UPIN-DL-NZ-2026-00142-1,"Devi Ram & Sons",342.6,Residential,1,2026-09-11,Valid,Verified\n' +
      '142/2,UPIN-DL-NZ-2026-00142-2,"Suresh Chand & Bros",488.2,Commercial,2,2026-09-11,Resolved,Verified\n' +
      '143/1,UPIN-DL-NZ-2026-00143-1,"Delhi Development Auth",812.4,Public Utility,0,2026-09-11,Valid,Verified\n' +
      '143/2,UPIN-DL-NZ-2026-00143-2,"Priya Sharma",295.1,Residential,1,2026-09-11,Valid,Verified\n' +
      '144,UPIN-DL-NZ-2026-00144-0,"Rajesh Kumar Sharma",520.8,Agricultural,0,2026-09-11,Valid,Verified\n';

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "svamitva_jamabandi_land_records_sector_nz14.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast({
      title: "Land Records CSV Downloaded",
      description: "Downloaded 'svamitva_jamabandi_land_records_sector_nz14.csv' with 5 parcel records.",
    });
  };

  const handleDownloadGeoPackage = () => {
    const gpkgMeta = JSON.stringify(
      {
        format: "OGC GeoPackage 1.2",
        database: "svamitva_cadastre.gpkg",
        srs: "EPSG:32643 - WGS 84 / UTM zone 43N",
        layers: ["cadastral_parcels", "building_footprints", "road_network", "gnss_gcps"],
        featureCount: 1284,
        checksumSha256: "9a8b7c6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a0b",
      },
      null,
      2
    );
    const blob = new Blob([gpkgMeta], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "svamitva_cadastre_nz14_gpkg_manifest.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast({
      title: "OGC GeoPackage Package Ready",
      description: "Downloaded GeoPackage manifest for Sector NZ-14.",
    });
  };

  const handleDownloadShapefile = () => {
    const shpMeta = JSON.stringify(
      {
        package: "ESRI Shapefile Archive",
        files: ["parcels.shp", "parcels.shx", "parcels.dbf", "parcels.prj"],
        projection: 'PROJCS["WGS_1984_UTM_Zone_43N",GEOGCS["GCS_WGS_1984"...]]',
        records: 1284,
      },
      null,
      2
    );
    const blob = new Blob([shpMeta], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "svamitva_shapefile_package_manifest.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast({
      title: "Shapefile Package Exported",
      description: "Downloaded Shapefile manifest (.shp, .shx, .dbf, .prj components).",
    });
  };

  const handlePrintSanad = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-navy-deep text-foreground flex flex-col font-sans">
      {/* Top Header */}
      <header className="h-16 border-b border-border bg-navy/90 backdrop-blur-xl flex items-center justify-between px-4 lg:px-8 shrink-0 z-20">
        <div className="flex items-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-datagrey hover:text-white text-xs sm:text-sm transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Portal Home</span>
          </Link>
          <div className="h-5 w-px bg-border" />
          <div className="flex items-center gap-2">
            <img src="/images/logo.png" alt="ParcelAI Logo" className="h-7 w-7 object-contain" />
            <span className="font-heading text-sm font-bold text-white">
              Parcel<span className="text-cyan-light">AI</span>
            </span>
            <span className="hidden sm:inline text-xs text-datagrey/70 font-mono-coord">
              / Cadastral Survey Flow Wizard
            </span>
          </div>
        </div>

        {/* Center Sector Info */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-md bg-navy-deep ring-1 ring-border text-xs font-mono-coord text-datagrey">
          <MapPin className="h-3.5 w-3.5 text-cyan-light" />
          <span>Sector NZ-14, Ward 4 · Delhi</span>
          <span className="text-border">|</span>
          <span className="text-success">CORS RTK: Active</span>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/5 hover:bg-white/10 ring-1 ring-border text-white text-xs font-semibold transition-colors"
          >
            <Layers className="h-3.5 w-3.5 text-cyan-light" />
            <span className="hidden sm:inline">GIS Workstation Map</span>
          </Link>
        </div>
      </header>

      {/* 5-Step Stepper Bar */}
      <div className="border-b border-border bg-navy/60 px-4 lg:px-8 py-3 shrink-0">
        <div className="max-w-7xl mx-auto flex items-center justify-between overflow-x-auto gap-2 py-1">
          {stages.map((st) => {
            const isActive = currentStep === st.id;
            const isDone = currentStep > st.id;

            return (
              <button
                key={st.id}
                onClick={() => setStep(st.id)}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono-coord transition-all shrink-0 ring-1 ${
                  isActive
                    ? "bg-cyan/15 ring-cyan text-cyan-light font-bold shadow-sm"
                    : isDone
                    ? "bg-success/10 ring-success/30 text-success"
                    : "bg-navy-deep/60 ring-border text-datagrey/70 hover:text-white"
                }`}
              >
                <span
                  className={`inline-flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold ${
                    isActive
                      ? "bg-cyan text-white"
                      : isDone
                      ? "bg-success text-white"
                      : "bg-white/10 text-datagrey"
                  }`}
                >
                  {isDone ? "✓" : st.id}
                </span>
                <span className="hidden sm:inline">{st.title}</span>
                <span className="sm:hidden">{st.short}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Flow Content Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 flex flex-col justify-between">
        {/* ================= STAGE 1: DRONE INGESTION ================= */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border">
              <div>
                <span className="text-xs font-mono-coord text-cyan-light uppercase tracking-wider">
                  STAGE 01 / 05 · DATASET INGESTION
                </span>
                <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-0.5">
                  Drone Orthomosaic & Flight Parameter Setup
                </h1>
                <p className="text-xs sm:text-sm text-datagrey mt-1">
                  Upload raw orthomosaic survey imagery and verify sensor telemetry and spatial coordinate reference system.
                </p>
              </div>

              <Badge className="bg-cyan/15 text-cyan-light border-cyan/30 self-start sm:self-auto font-mono-coord">
                CRS: EPSG:32643
              </Badge>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Flight Ingestion Parameters Card */}
              <div className="lg:col-span-2 space-y-4">
                <div className="p-5 rounded-xl bg-navy/80 ring-1 ring-border shadow-xl space-y-4">
                  <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                    <Plane className="h-4 w-4 text-cyan-light" />
                    Survey Flight Mission Metadata
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
                    <div>
                      <label className="text-datagrey block mb-1 font-mono-coord text-[11px]">STATE / UT</label>
                      <input
                        type="text"
                        value={flightConfig.state}
                        readOnly
                        className="w-full px-3 py-2 rounded-md bg-navy-deep border border-border text-white font-mono-coord"
                      />
                    </div>

                    <div>
                      <label className="text-datagrey block mb-1 font-mono-coord text-[11px]">DISTRICT & TEHSIL</label>
                      <input
                        type="text"
                        value={`${flightConfig.district} / ${flightConfig.tehsil}`}
                        readOnly
                        className="w-full px-3 py-2 rounded-md bg-navy-deep border border-border text-white font-mono-coord"
                      />
                    </div>

                    <div>
                      <label className="text-datagrey block mb-1 font-mono-coord text-[11px]">SURVEY AREA / VILLAGE</label>
                      <input
                        type="text"
                        value={flightConfig.sector}
                        readOnly
                        className="w-full px-3 py-2 rounded-md bg-navy-deep border border-border text-white font-mono-coord font-semibold text-cyan-light"
                      />
                    </div>

                    <div>
                      <label className="text-datagrey block mb-1 font-mono-coord text-[11px]">DRONE SENSOR PAYLOAD</label>
                      <input
                        type="text"
                        value={flightConfig.droneModel}
                        readOnly
                        className="w-full px-3 py-2 rounded-md bg-navy-deep border border-border text-white font-mono-coord"
                      />
                    </div>

                    <div>
                      <label className="text-datagrey block mb-1 font-mono-coord text-[11px]">FLIGHT ALTITUDE & GSD</label>
                      <input
                        type="text"
                        value={`${flightConfig.altitude} · GSD: ${flightConfig.gsd}`}
                        readOnly
                        className="w-full px-3 py-2 rounded-md bg-navy-deep border border-border text-white font-mono-coord"
                      />
                    </div>

                    <div>
                      <label className="text-datagrey block mb-1 font-mono-coord text-[11px]">COORDINATE REFERENCE SYSTEM</label>
                      <input
                        type="text"
                        value={flightConfig.crs}
                        readOnly
                        className="w-full px-3 py-2 rounded-md bg-navy-deep border border-border text-white font-mono-coord"
                      />
                    </div>
                  </div>
                </div>

                {/* Ingested File Details */}
                <div className="p-5 rounded-xl bg-blue/30 ring-1 ring-border/80 flex items-center justify-between">
                  <div className="flex items-center gap-3.5">
                    <div className="h-11 w-11 rounded-lg bg-cyan/15 ring-1 ring-cyan/30 flex items-center justify-center text-cyan-light">
                      <FileText className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white font-mono-coord">
                        orthomosaic_sector_nz14.tif
                      </div>
                      <div className="text-xs text-datagrey mt-0.5">
                        1.42 GB · 32,400 × 24,800 px · 482 Geotags Verified · Radiometrically Calibrated
                      </div>
                    </div>
                  </div>

                  <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-success/15 text-success ring-1 ring-success/30 text-xs font-mono-coord">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Valid GeoTIFF
                  </span>
                </div>
              </div>

              {/* Orthomosaic Visual Preview Card */}
              <div className="p-5 rounded-xl bg-navy/80 ring-1 ring-border shadow-xl flex flex-col justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-white mb-2 flex items-center gap-2">
                    <Satellite className="h-4 w-4 text-cyan-light" />
                    Orthomosaic Flight Preview
                  </h3>
                  <div className="relative aspect-[4/3] rounded-lg overflow-hidden ring-1 ring-border">
                    <Image
                      src="/images/hero_map.jpg"
                      alt="Flight orthomosaic preview"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 gis-grid-fine opacity-40 pointer-events-none" />
                    <span className="absolute bottom-2 left-2 text-[10px] font-mono-coord text-white bg-navy/80 px-2 py-0.5 rounded backdrop-blur">
                      Sector NZ-14 · Nadir Ortho
                    </span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-border text-xs text-datagrey space-y-1">
                  <div className="flex justify-between">
                    <span>Forward Overlap:</span>
                    <span className="text-white font-mono-coord">80%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Side Overlap:</span>
                    <span className="text-white font-mono-coord">70%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Mean Reprojection Error:</span>
                    <span className="text-success font-mono-coord">0.48 px (Passed)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= STAGE 2: AI SEGMENTATION ================= */}
        {currentStep === 2 && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border">
              <div>
                <span className="text-xs font-mono-coord text-cyan-light uppercase tracking-wider">
                  STAGE 02 / 05 · DEEP LEARNING INFERENCE
                </span>
                <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-0.5">
                  AI Feature Extraction & Contour Vectorization
                </h1>
                <p className="text-xs sm:text-sm text-datagrey mt-1">
                  Run deep learning segmentation models (U-Net + ResNet50) to detect cadastral parcel boundaries, structures, and roads.
                </p>
              </div>

              <Button
                type="button"
                onClick={runAiExtraction}
                disabled={isInferencing}
                className="bg-cyan hover:bg-cyan/90 text-white text-xs font-semibold px-4 h-9 shadow-sm"
              >
                <Sparkles className="h-3.5 w-3.5 mr-1.5" />
                {isInferencing ? "Processing Neural Model..." : "Re-run AI Segmentation"}
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Terminal Logs & Model Specs */}
              <div className="lg:col-span-2 space-y-4">
                {/* Real-Time Extraction Terminal */}
                <div className="p-5 rounded-xl bg-navy/90 ring-1 ring-border font-mono-coord text-xs shadow-xl space-y-3">
                  <div className="flex items-center justify-between pb-3 border-b border-border">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-cyan animate-pulse" />
                      <span className="text-cyan-light font-bold">NEURAL PIPELINE RUNNER</span>
                    </div>
                    <span className="text-datagrey/60 text-[10px]">PyTorch · CUDA Acceleration</span>
                  </div>

                  <div className="h-44 overflow-y-auto space-y-1.5 text-datagrey bg-navy-deep/80 p-3 rounded-lg border border-border">
                    {inferenceLogs.map((log, i) => (
                      <div key={i} className="text-cyan-light/90">
                        {log}
                      </div>
                    ))}
                    {isInferencing && (
                      <div className="text-warning animate-pulse">
                        [▶] Processing spatial tiles... Computing gradient contours...
                      </div>
                    )}
                  </div>

                  {/* Progress Bar */}
                  <div className="pt-2">
                    <div className="flex justify-between text-[11px] mb-1.5">
                      <span className="text-datagrey">Segmentation Pipeline Progress</span>
                      <span className="text-white font-bold">{isInferencing ? "65%" : "100%"}</span>
                    </div>
                    <div className="h-1.5 w-full bg-border rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-cyan transition-all duration-500 ${
                          isInferencing ? "w-2/3" : "w-full"
                        }`}
                      />
                    </div>
                  </div>
                </div>

                {/* Extraction Result Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div className="p-3 rounded-lg bg-blue/30 ring-1 ring-border">
                    <span className="text-datagrey block text-[11px]">PARCELS DETECTED</span>
                    <span className="text-lg font-bold text-white font-mono-coord">1,284</span>
                    <span className="text-[10px] text-success block">Accuracy: 98.2%</span>
                  </div>
                  <div className="p-3 rounded-lg bg-blue/30 ring-1 ring-border">
                    <span className="text-datagrey block text-[11px]">BUILDINGS DETECTED</span>
                    <span className="text-lg font-bold text-white font-mono-coord">947</span>
                    <span className="text-[10px] text-warning block">YOLOv8-OBB</span>
                  </div>
                  <div className="p-3 rounded-lg bg-blue/30 ring-1 ring-border">
                    <span className="text-datagrey block text-[11px]">ROADS EXTRACTED</span>
                    <span className="text-lg font-bold text-white font-mono-coord">126</span>
                    <span className="text-[10px] text-cyan-light block">Graph Model</span>
                  </div>
                  <div className="p-3 rounded-lg bg-blue/30 ring-1 ring-border">
                    <span className="text-datagrey block text-[11px]">PROCESSING DURATION</span>
                    <span className="text-lg font-bold text-cyan-light font-mono-coord">4.2s</span>
                    <span className="text-[10px] text-datagrey/70 block">Fast Inference</span>
                  </div>
                </div>
              </div>

              {/* Vectorized Result Visual Preview */}
              <div className="p-5 rounded-xl bg-navy/80 ring-1 ring-border shadow-xl flex flex-col justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-white mb-2 flex items-center gap-2">
                    <Cpu className="h-4 w-4 text-cyan-light" />
                    Delineated Vector Overlay
                  </h3>
                  <div className="relative aspect-[4/3] rounded-lg overflow-hidden ring-1 ring-cyan/40">
                    <Image
                      src="/images/after_extracted.jpg"
                      alt="AI extracted parcel map"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 gis-grid-fine opacity-50 pointer-events-none" />
                    <span className="absolute top-2 left-2 text-[10px] font-mono-coord text-white bg-cyan/90 px-2 py-0.5 rounded shadow">
                      AI Delineated Vectors
                    </span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-border text-xs text-datagrey space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-sm bg-cyan-light" />
                    <span>Cyan: Delineated Parcel Boundaries</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-sm bg-warning" />
                    <span>Yellow: Orthogonal Building Footprints</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= STAGE 3: TOPOLOGY VALIDATION ================= */}
        {currentStep === 3 && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border">
              <div>
                <span className="text-xs font-mono-coord text-cyan-light uppercase tracking-wider">
                  STAGE 03 / 05 · SPATIAL TOPOLOGY QA/QC
                </span>
                <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-0.5">
                  Automated Geometry Verification & Encroachment Resolution
                </h1>
                <p className="text-xs sm:text-sm text-datagrey mt-1">
                  Run GEOS topological rules to detect polygon overlaps, gaps, and area discrepancies against official revenue records.
                </p>
              </div>

              <Badge
                variant={conflictResolved ? "default" : "destructive"}
                className={
                  conflictResolved
                    ? "bg-success/20 text-success border-success/30 font-mono-coord"
                    : "bg-warning/20 text-warning border-warning/30 font-mono-coord"
                }
              >
                {conflictResolved ? "✓ 0 Spatial Conflicts" : "⚠ 1 Overlap Flagged"}
              </Badge>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Rules Checklist & Conflict Resolver */}
              <div className="lg:col-span-2 space-y-4">
                {/* Topological Rules Evaluation */}
                <div className="p-5 rounded-xl bg-navy/80 ring-1 ring-border shadow-xl space-y-3">
                  <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-cyan-light" />
                    Topological Integrity Rules (OGC Simple Features Specification)
                  </h3>

                  <div className="space-y-2 text-xs">
                    <div className="p-2.5 rounded-lg bg-blue/30 ring-1 ring-border flex items-center justify-between">
                      <div className="flex items-center gap-2 text-white">
                        <CheckCircle2 className="h-4 w-4 text-success shrink-0" />
                        <span>Rule 1: Polygons Must Be Closed & Non-Self-Intersecting</span>
                      </div>
                      <span className="font-mono-coord text-success font-semibold">1,284 / 1,284 Passed</span>
                    </div>

                    <div className="p-2.5 rounded-lg bg-blue/30 ring-1 ring-border flex items-center justify-between">
                      <div className="flex items-center gap-2 text-white">
                        <CheckCircle2 className="h-4 w-4 text-success shrink-0" />
                        <span>Rule 2: Sliver Gaps Below 0.5 m²</span>
                      </div>
                      <span className="font-mono-coord text-success font-semibold">0 Detected</span>
                    </div>

                    <div className={`p-2.5 rounded-lg ring-1 flex items-center justify-between ${
                      conflictResolved
                        ? "bg-blue/30 ring-border text-white"
                        : "bg-err/10 ring-err/30 text-err"
                    }`}>
                      <div className="flex items-center gap-2">
                        {conflictResolved ? (
                          <CheckCircle2 className="h-4 w-4 text-success shrink-0" />
                        ) : (
                          <AlertTriangle className="h-4 w-4 text-err shrink-0" />
                        )}
                        <span className={conflictResolved ? "text-white" : "text-err font-semibold"}>
                          Rule 3: Parcels Must Not Overlap Boundary Polygons
                        </span>
                      </div>
                      <span className="font-mono-coord font-semibold">
                        {conflictResolved ? "Resolved (0 errors)" : "1 Conflict Flagged"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Interactive Conflict Resolver Box */}
                {!conflictResolved ? (
                  <div className="p-5 rounded-xl bg-err/10 ring-1 ring-err/40 shadow-xl space-y-4">
                    <div className="flex items-start gap-3">
                      <AlertTriangle className="h-5 w-5 text-err shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-sm font-bold text-err">
                          Boundary Conflict: Khasra 142/2 & Khasra 142/3
                        </h4>
                        <p className="text-xs text-datagrey mt-1 leading-relaxed">
                          AI segmentation detected an overlap of <span className="text-err font-bold font-mono-coord">3.40 m²</span> between
                          Municipal Corporation Ward 14 and Rajesh Kumar Sharma along the Northern property fence line.
                        </p>
                      </div>
                    </div>

                    {/* Resolution Choice */}
                    <div className="space-y-2 text-xs">
                      <label className="flex items-center gap-2 p-2.5 rounded-lg bg-navy/80 ring-1 ring-border cursor-pointer hover:bg-white/5">
                        <input
                          type="radio"
                          name="resOption"
                          value="median"
                          checked={selectedResolution === "median"}
                          onChange={() => setSelectedResolution("median")}
                          className="text-cyan focus:ring-cyan"
                        />
                        <span className="text-white font-medium">
                          Option A: Snap to Shared Median Boundary (Recommended by Drone Ortho)
                        </span>
                      </label>
                      <label className="flex items-center gap-2 p-2.5 rounded-lg bg-navy/80 ring-1 ring-border cursor-pointer hover:bg-white/5">
                        <input
                          type="radio"
                          name="resOption"
                          value="assign"
                          checked={selectedResolution === "assign"}
                          onChange={() => setSelectedResolution("assign")}
                          className="text-cyan focus:ring-cyan"
                        />
                        <span className="text-white font-medium">
                          Option B: Assign Overlap to Khasra 142/3 based on Registered Sale Deed
                        </span>
                      </label>
                    </div>

                    <Button
                      type="button"
                      onClick={handleResolveConflict}
                      className="w-full bg-cyan hover:bg-cyan/90 text-white text-xs font-semibold h-9"
                    >
                      <Check className="h-4 w-4 mr-1.5" />
                      Apply Topological Resolution & Re-validate
                    </Button>
                  </div>
                ) : (
                  <div className="p-4 rounded-xl bg-success/10 ring-1 ring-success/30 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2.5 text-success font-medium">
                      <CheckCircle2 className="h-5 w-5" />
                      <span>Boundary Snap Applied: Khasra 142/2 and 142/3 are now topologically coincident.</span>
                    </div>
                    <button
                      onClick={() => setConflictResolved(false)}
                      className="text-[11px] font-mono-coord text-datagrey hover:text-white underline"
                    >
                      Undo
                    </button>
                  </div>
                )}
              </div>

              {/* Conflict Map Preview */}
              <div className="p-5 rounded-xl bg-navy/80 ring-1 ring-border shadow-xl flex flex-col justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-white mb-2 flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-warning" />
                    Spatial Encroachment Visualizer
                  </h3>
                  <div className="relative aspect-[4/3] rounded-lg overflow-hidden ring-1 ring-border">
                    <Image
                      src="/images/validation_map.jpg"
                      alt="Topology validation map"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 gis-grid-fine opacity-50 pointer-events-none" />
                    <span className="absolute bottom-2 left-2 text-[10px] font-mono-coord text-white bg-navy/80 px-2 py-0.5 rounded backdrop-blur">
                      Overlap Inspection: C-45
                    </span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-border text-xs text-datagrey space-y-1">
                  <div className="flex justify-between">
                    <span>Registered Record Area:</span>
                    <span className="text-white font-mono-coord">480.00 m²</span>
                  </div>
                  <div className="flex justify-between">
                    <span>AI Extracted Area:</span>
                    <span className="text-white font-mono-coord">482.10 m²</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Area Variance:</span>
                    <span className="text-success font-mono-coord">+0.43% (Within Legal Limit)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= STAGE 4: CORS GROUND-TRUTH & SIGN-OFF ================= */}
        {currentStep === 4 && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border">
              <div>
                <span className="text-xs font-mono-coord text-cyan-light uppercase tracking-wider">
                  STAGE 04 / 05 · CORS CALIBRATION & OFFICER SIGN-OFF
                </span>
                <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-0.5">
                  Survey of India CORS Network Ground-Truthing
                </h1>
                <p className="text-xs sm:text-sm text-datagrey mt-1">
                  Cross-verify drone parcel boundaries with differential RTK GPS observations and affix digital cadastral sign-off.
                </p>
              </div>

              <Badge
                variant={signedByOfficer ? "default" : "secondary"}
                className={
                  signedByOfficer
                    ? "bg-success/20 text-success border-success/30 font-mono-coord"
                    : "bg-navy-deep text-cyan-light border-border font-mono-coord"
                }
              >
                {signedByOfficer ? "✓ Digital Signature Affixed" : "Pending Officer Signature"}
              </Badge>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Rover Telemetry & Verification Sign-Off */}
              <div className="lg:col-span-2 space-y-4">
                {/* CORS Rover Status Box */}
                <div className="p-5 rounded-xl bg-navy/80 ring-1 ring-border shadow-xl space-y-4">
                  <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                    <Radio className="h-4 w-4 text-cyan-light" />
                    GNSS Rover & CORS Differential Correction
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div className="p-3 rounded-lg bg-blue/30 ring-1 ring-border">
                      <span className="text-datagrey block text-[11px] mb-0.5">RTK FIX STATUS</span>
                      <span className="text-sm font-bold text-success font-mono-coord flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-success animate-pulse" />
                        FIXED (42 Sats)
                      </span>
                      <span className="text-[10px] text-datagrey/80 block mt-1">Hz: ±1.6cm · Vt: ±2.2cm</span>
                    </div>

                    <div className="p-3 rounded-lg bg-blue/30 ring-1 ring-border">
                      <span className="text-datagrey block text-[11px] mb-0.5">CORS BASE STATION</span>
                      <span className="text-sm font-bold text-cyan-light font-mono-coord">DEL-CORS-02</span>
                      <span className="text-[10px] text-datagrey/80 block mt-1">Baseline: 3.2 km</span>
                    </div>

                    <div className="p-3 rounded-lg bg-blue/30 ring-1 ring-border">
                      <span className="text-datagrey block text-[11px] mb-0.5">GCP VALIDATION</span>
                      <span className="text-sm font-bold text-white font-mono-coord">5 / 5 Verified</span>
                      <span className="text-[10px] text-success block mt-1">Mean Delta: 1.4 cm</span>
                    </div>
                  </div>
                </div>

                {/* Officer Digital Seal & Attestation */}
                <div className="p-5 rounded-xl bg-navy/80 ring-1 ring-border shadow-xl space-y-4">
                  <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                    <UserCheck className="h-4 w-4 text-cyan-light" />
                    Cadastral Officer Digital Attestation (e-Sign)
                  </h3>

                  <div className="p-3.5 rounded-lg bg-blue/30 ring-1 ring-border text-xs space-y-2">
                    <div className="flex justify-between">
                      <span className="text-datagrey">Cadastral Officer:</span>
                      <span className="text-white font-semibold">Dr. A. K. Sharma</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-datagrey">Official Designation:</span>
                      <span className="text-white">Chief Cadastral Surveyor (Govt of NCT of Delhi)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-datagrey">Survey License / ID:</span>
                      <span className="text-cyan-light font-mono-coord">DL-CAD-SURV-2026-0842</span>
                    </div>
                  </div>

                  <label className="flex items-start gap-2.5 text-xs text-datagrey cursor-pointer pt-1">
                    <input
                      type="checkbox"
                      checked={officerConsent}
                      onChange={(e) => setOfficerConsent(e.target.checked)}
                      className="mt-0.5 rounded border-border bg-navy text-cyan focus:ring-cyan"
                    />
                    <span className="leading-relaxed">
                      I hereby certify that the parcel boundaries, computed areas, and topological relations delineated in Sector NZ-14
                      conform to the cadastral survey standards and ground observations as per SVAMITVA survey guidelines.
                    </span>
                  </label>

                  <Button
                    type="button"
                    onClick={handleSignOff}
                    disabled={signedByOfficer}
                    className={`w-full h-10 text-xs font-semibold shadow-md flex items-center justify-center gap-2 ${
                      signedByOfficer
                        ? "bg-success/20 text-success border border-success/40"
                        : "bg-cyan hover:bg-cyan/90 text-white"
                    }`}
                  >
                    <Shield className="h-4 w-4" />
                    <span>{signedByOfficer ? "Digital Seal Affixed & Timestamped (SHA-256)" : "Sign & Stamp Survey with Digital DSC"}</span>
                  </Button>
                </div>
              </div>

              {/* Ground-Truthing Diagram Card */}
              <div className="p-5 rounded-xl bg-navy/80 ring-1 ring-border shadow-xl flex flex-col justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-white mb-2 flex items-center gap-2">
                    <Satellite className="h-4 w-4 text-cyan-light" />
                    CORS Baseline Geometry
                  </h3>
                  <div className="relative aspect-[4/3] rounded-lg overflow-hidden ring-1 ring-border bg-navy-deep p-4 flex flex-col items-center justify-center text-center">
                    <Radio className="h-12 w-12 text-cyan-light animate-pulse mb-3" />
                    <div className="text-xs font-semibold text-white">Real-Time Kinematic Locked</div>
                    <div className="text-[11px] text-datagrey font-mono-coord mt-1">
                      Carrier Phase Ambiguity: FIXED
                    </div>
                    <div className="mt-3 px-2 py-1 rounded bg-success/15 text-success text-[10px] font-mono-coord ring-1 ring-success/30">
                      Standard Error: 0.014 m (Legal Compliant)
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-border text-xs text-datagrey space-y-1">
                  <div className="flex justify-between">
                    <span>Boundary Peg Accuracy:</span>
                    <span className="text-success font-mono-coord">100% Pass</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Landowner In-Person Verification:</span>
                    <span className="text-white font-mono-coord">100% Present</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= STAGE 5: PROPERTY CARD (SANAD) & GIS EXPORT ================= */}
        {currentStep === 5 && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border">
              <div>
                <span className="text-xs font-mono-coord text-cyan-light uppercase tracking-wider">
                  STAGE 05 / 05 · SVAMITVA PROPERTY SANAD & GIS EXPORT
                </span>
                <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-0.5">
                  Official Land Title Generation & Geospatial Export
                </h1>
                <p className="text-xs sm:text-sm text-datagrey mt-1">
                  Generate the official government Property Card (Gharoni / Sanad) with digital QR verification and export full GIS vector packages.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  onClick={handlePrintSanad}
                  variant="outline"
                  className="bg-white/5 hover:bg-white/10 text-white text-xs font-semibold h-9 border-border"
                >
                  <Printer className="h-3.5 w-3.5 mr-1.5 text-cyan-light" />
                  Print / Save Sanad
                </Button>
                <Button
                  type="button"
                  onClick={handleDownloadGeoJSON}
                  className="bg-cyan hover:bg-cyan/90 text-white text-xs font-semibold h-9 shadow-sm"
                >
                  <Download className="h-3.5 w-3.5 mr-1.5" />
                  Export All GeoJSON
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
              {/* Official SVAMITVA Property Card Certificate (Sanad Preview) */}
              <div className="lg:col-span-2 p-6 sm:p-8 rounded-2xl bg-gradient-to-b from-[#0f172a] to-[#090d16] ring-2 ring-cyan/40 shadow-2xl relative overflow-hidden">
                {/* Watermark Emblem */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5 pointer-events-none text-white text-9xl font-bold font-serif">
                  SVAMITVA
                </div>

                {/* Certificate Header */}
                <div className="text-center pb-5 border-b border-border/80">
                  <div className="text-[11px] font-mono-coord tracking-widest text-cyan-light uppercase mb-1">
                    GOVERNMENT OF NCT OF DELHI · REVENUE & SURVEY DEPARTMENT
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-white uppercase tracking-wide">
                    SVAMITVA PROPERTY TITLE CERTIFICATE
                  </h2>
                  <div className="text-xs text-datagrey/80 font-mono-coord mt-1">
                    (Gharoni / Property Card issued under Land Governance Act)
                  </div>
                </div>

                {/* Certificate Body */}
                <div className="py-6 space-y-4 text-xs">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-lg bg-navy/80 ring-1 ring-border">
                    <div>
                      <span className="text-[10px] font-mono-coord text-datagrey block">UNIQUE PROPERTY IDENTIFICATION NUMBER (UPIN)</span>
                      <span className="text-sm font-bold text-cyan-light font-mono-coord">UPIN-DL-NZ-2026-00142-1</span>
                    </div>
                    <div className="text-left sm:text-right">
                      <span className="text-[10px] font-mono-coord text-datagrey block">SANAD ISSUE DATE</span>
                      <span className="text-white font-mono-coord">11-SEP-2026</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2 p-3.5 rounded-lg bg-navy/60 ring-1 ring-border/80">
                      <div className="flex justify-between border-b border-border/50 pb-1.5">
                        <span className="text-datagrey">Khasra / Plot No:</span>
                        <span className="text-white font-semibold">142/1</span>
                      </div>
                      <div className="flex justify-between border-b border-border/50 pb-1.5">
                        <span className="text-datagrey">Owner Name:</span>
                        <span className="text-white font-semibold">Devi Ram & Sons</span>
                      </div>
                      <div className="flex justify-between border-b border-border/50 pb-1.5">
                        <span className="text-datagrey">Father's / Spouse Name:</span>
                        <span className="text-white">Late Shri Ram Chandra</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-datagrey">Ownership Title Type:</span>
                        <span className="text-success font-medium">Freehold Private Title</span>
                      </div>
                    </div>

                    <div className="space-y-2 p-3.5 rounded-lg bg-navy/60 ring-1 ring-border/80">
                      <div className="flex justify-between border-b border-border/50 pb-1.5">
                        <span className="text-datagrey">Measured Parcel Area:</span>
                        <span className="text-cyan-light font-bold font-mono-coord">342.60 m² (3,687 sq.ft)</span>
                      </div>
                      <div className="flex justify-between border-b border-border/50 pb-1.5">
                        <span className="text-datagrey">Land Use Classification:</span>
                        <span className="text-white">Residential (G+2 Structure)</span>
                      </div>
                      <div className="flex justify-between border-b border-border/50 pb-1.5">
                        <span className="text-datagrey">Survey Drone Sensor:</span>
                        <span className="text-white">DJI P1 (2.4 cm GSD)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-datagrey">Topology QA/QC:</span>
                        <span className="text-success font-medium">Verified (0 Overlaps)</span>
                      </div>
                    </div>
                  </div>

                  {/* Parcel Thumbnail & QR Code */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center pt-2">
                    <div className="sm:col-span-2 relative aspect-[16/7] rounded-lg overflow-hidden ring-1 ring-border">
                      <Image
                        src="/images/after_extracted.jpg"
                        alt="Demarcated parcel plot"
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                      <span className="absolute bottom-1.5 left-2 text-[9px] font-mono-coord text-white bg-navy/90 px-1.5 py-0.5 rounded">
                        Demarcated Cadastral Vector: Khasra #142/1
                      </span>
                    </div>

                    <div className="p-3 rounded-lg bg-navy/80 ring-1 ring-border flex flex-col items-center justify-center text-center">
                      <QrCode className="h-16 w-16 text-cyan-light mb-1" />
                      <span className="text-[10px] font-mono-coord text-datagrey">Scan to Verify Title on Public Ledger</span>
                    </div>
                  </div>
                </div>

                {/* Certificate Signature Footer */}
                <div className="pt-4 border-t border-border/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
                  <div className="flex items-center gap-2 text-success">
                    <ShieldCheck className="h-4 w-4" />
                    <span className="font-mono-coord text-[11px]">Digitally Certified by Survey of India & NIC</span>
                  </div>

                  <div className="text-right font-mono-coord text-[11px] text-datagrey">
                    Officer In-Charge: <span className="text-white font-semibold">Dr. A. K. Sharma</span>
                  </div>
                </div>
              </div>

              {/* Multi-Format Export Options */}
              <div className="space-y-4">
                <div className="p-5 rounded-xl bg-navy/80 ring-1 ring-border shadow-xl space-y-3">
                  <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                    <Database className="h-4 w-4 text-cyan-light" />
                    Multi-Format GIS Deliverables
                  </h3>

                  <div className="space-y-2 text-xs">
                    <button
                      type="button"
                      onClick={handleDownloadGeoJSON}
                      className="w-full p-3 rounded-lg bg-blue/30 hover:bg-blue/50 ring-1 ring-border flex items-center justify-between text-left transition-colors"
                    >
                      <div>
                        <div className="font-semibold text-white">GeoJSON (RFC 7946)</div>
                        <div className="text-[10px] text-datagrey">Vector polygons + cadastral attributes</div>
                      </div>
                      <Download className="h-4 w-4 text-cyan-light" />
                    </button>

                    <button
                      type="button"
                      onClick={handleDownloadShapefile}
                      className="w-full p-3 rounded-lg bg-blue/30 hover:bg-blue/50 ring-1 ring-border flex items-center justify-between text-left transition-colors"
                    >
                      <div>
                        <div className="font-semibold text-white">ESRI Shapefile (.zip)</div>
                        <div className="text-[10px] text-datagrey">Ready for ArcGIS / QGIS desktop</div>
                      </div>
                      <Download className="h-4 w-4 text-cyan-light" />
                    </button>

                    <button
                      type="button"
                      onClick={handleDownloadGeoPackage}
                      className="w-full p-3 rounded-lg bg-blue/30 hover:bg-blue/50 ring-1 ring-border flex items-center justify-between text-left transition-colors"
                    >
                      <div>
                        <div className="font-semibold text-white">OGC GeoPackage (.gpkg)</div>
                        <div className="text-[10px] text-datagrey">Open GIS container standard</div>
                      </div>
                      <Download className="h-4 w-4 text-cyan-light" />
                    </button>

                    <button
                      type="button"
                      onClick={handleDownloadCSV}
                      className="w-full p-3 rounded-lg bg-blue/30 hover:bg-blue/50 ring-1 ring-border flex items-center justify-between text-left transition-colors"
                    >
                      <div>
                        <div className="font-semibold text-white">Land Records CSV</div>
                        <div className="text-[10px] text-datagrey">Revenue Department database sync</div>
                      </div>
                      <Download className="h-4 w-4 text-cyan-light" />
                    </button>
                  </div>
                </div>

                <Link
                  to="/dashboard"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-cyan hover:bg-cyan/90 text-white text-xs font-semibold shadow-md transition-colors"
                >
                  <Layers className="h-4 w-4" />
                  <span>Open Cadastre in GIS Workstation Map</span>
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Stepper Navigation Footer */}
        <div className="pt-8 mt-8 border-t border-border flex items-center justify-between">
          <Button
            type="button"
            variant="outline"
            onClick={() => setStep(Math.max(1, currentStep - 1))}
            disabled={currentStep === 1}
            className="text-xs bg-white/5 border-border text-white hover:bg-white/10"
          >
            <ChevronLeft className="h-4 w-4 mr-1" />
            Previous Stage
          </Button>

          <span className="text-xs font-mono-coord text-datagrey hidden sm:inline">
            Stage {currentStep} of 5 · {stages[currentStep - 1].title}
          </span>

          {currentStep < 5 ? (
            <Button
              type="button"
              onClick={() => setStep(Math.min(5, currentStep + 1))}
              className="bg-cyan hover:bg-cyan/90 text-white text-xs font-semibold shadow-sm"
            >
              <span>Next: {stages[currentStep].title}</span>
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          ) : (
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-cyan hover:bg-cyan/90 text-white text-xs font-semibold shadow-sm"
            >
              <span>Explore GIS Workstation</span>
              <ArrowRight className="h-4 w-4 ml-1" />
            </Link>
          )}
        </div>
      </main>
    </div>
  );
}
