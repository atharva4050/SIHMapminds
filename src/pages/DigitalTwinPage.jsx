import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Box, Eye, Layers, Compass, ArrowLeft, Workflow, Map,
  CheckCircle2, Sparkles, Filter, Maximize2, RotateCcw, ListFilter
} from "lucide-react";
import ThreeCadastreScene from "@/components/parcelai/3d/ThreeCadastreScene";
import DigitalTwinHUD from "@/components/parcelai/3d/DigitalTwinHUD";
import ParcelDetailModal from "@/components/parcelai/3d/ParcelDetailModal";
import { PARCELS_DATA, SURVEY_STAGES } from "@/components/parcelai/3d/parcelData";

export default function DigitalTwinPage() {
  const [cameraMode, setCameraMode] = useState("orbit");
  const [renderMode, setRenderMode] = useState("cadastral");
  const [activeStep, setActiveStep] = useState(1);
  const [selectedParcel, setSelectedParcel] = useState(null);
  const [hoveredParcel, setHoveredParcel] = useState(null);
  const [isScanning, setIsScanning] = useState(true);
  const [droneSpeed, setDroneSpeed] = useState(1);
  const [showDrawer, setShowDrawer] = useState(false);
  const [zoneFilter, setZoneFilter] = useState("all");

  const filteredParcels =
    zoneFilter === "all"
      ? PARCELS_DATA
      : PARCELS_DATA.filter((p) => p.zone.toLowerCase().includes(zoneFilter.toLowerCase()));

  const handleSelectFromDrawer = (parcel) => {
    setSelectedParcel(parcel);
    setCameraMode("orbit");
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-navy-deep text-white font-sans select-none flex flex-col">
      {/* --- Top Bar Navigation --- */}
      <header className="h-14 bg-navy/90 backdrop-blur-xl border-b border-cyan/20 px-4 sm:px-6 flex items-center justify-between z-20 shrink-0">
        <div className="flex items-center gap-4">
          <Link
            to="/"
            className="flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-cyan-light" />
            <span className="hidden sm:inline">Back to Home</span>
          </Link>

          <div className="h-4 w-px bg-white/10 hidden sm:block" />

          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-cyan/15 border border-cyan/40 text-cyan-light">
              <Box className="w-4 h-4 animate-pulse" />
            </div>
            <div>
              <span className="font-heading text-sm sm:text-base font-bold tracking-tight text-white">
                GeoAI 3D <span className="text-cyan-light">Digital Twin</span>
              </span>
              <span className="ml-2 hidden md:inline-block px-2 py-0.5 rounded-full text-[10px] font-mono bg-cyan/10 text-cyan-light border border-cyan/30">
                WebGL 4K RTK
              </span>
            </div>
          </div>
        </div>

        {/* Center: Stage Title */}
        <div className="hidden lg:flex items-center gap-2 text-xs font-mono bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
          <span className="text-cyan-light font-bold">STAGE {activeStep}:</span>
          <span className="text-white">{SURVEY_STAGES[activeStep - 1]?.stepName}</span>
        </div>

        {/* Right side links */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowDrawer(!showDrawer)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
              showDrawer
                ? "bg-cyan text-white border-cyan shadow-md shadow-cyan/20"
                : "bg-white/5 border-white/10 text-slate-300 hover:text-white hover:bg-white/10"
            }`}
          >
            <ListFilter className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Cadastral Registry</span>
            <span className="ml-1 px-1.5 py-0.2 rounded-full bg-cyan-light/20 text-[10px] font-mono">
              {PARCELS_DATA.length}
            </span>
          </button>

          <Link
            to="/workflow"
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-slate-300 hover:text-white transition-colors"
          >
            <Workflow className="w-3.5 h-3.5 text-cyan-light" />
            <span>Survey Flow</span>
          </Link>

          <Link
            to="/dashboard"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan hover:bg-cyan/90 text-xs font-semibold text-white transition-all shadow-md shadow-cyan/25"
          >
            <Map className="w-3.5 h-3.5" />
            <span>GIS Map</span>
          </Link>
        </div>
      </header>

      {/* --- Main 3D Canvas Area --- */}
      <main className="relative flex-1 w-full h-full overflow-hidden">
        <ThreeCadastreScene
          cameraMode={cameraMode}
          renderMode={renderMode}
          activeStep={activeStep}
          selectedParcelId={selectedParcel?.id}
          onSelectParcel={setSelectedParcel}
          onHoverParcel={setHoveredParcel}
          isScanning={isScanning}
          droneSpeed={droneSpeed}
        />

        {/* Futuristic HUD Overlays */}
        <DigitalTwinHUD
          cameraMode={cameraMode}
          setCameraMode={setCameraMode}
          renderMode={renderMode}
          setRenderMode={setRenderMode}
          activeStep={activeStep}
          setActiveStep={setActiveStep}
          isScanning={isScanning}
          setIsScanning={setIsScanning}
          droneSpeed={droneSpeed}
          setDroneSpeed={setDroneSpeed}
          hoveredParcel={hoveredParcel}
          selectedParcel={selectedParcel}
        />

        {/* --- Side Drawer: Cadastral Parcels Browser --- */}
        {showDrawer && (
          <aside className="absolute top-4 right-4 bottom-24 w-80 sm:w-96 bg-navy/95 backdrop-blur-2xl border border-cyan/30 rounded-2xl shadow-2xl p-4 flex flex-col z-20 animate-in slide-in-from-right-10 duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-cyan-light" />
                <h4 className="text-sm font-bold text-white">Cadastral Registry</h4>
              </div>
              <button
                onClick={() => setShowDrawer(false)}
                className="text-xs text-slate-400 hover:text-white px-2 py-1 rounded bg-white/5 hover:bg-white/10"
              >
                Close
              </button>
            </div>

            {/* Filter Pills */}
            <div className="flex gap-1.5 py-2.5 overflow-x-auto text-[11px]">
              {["all", "residential", "commercial", "green"].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setZoneFilter(filter)}
                  className={`px-2.5 py-1 rounded-lg capitalize whitespace-nowrap transition-colors ${
                    zoneFilter === filter
                      ? "bg-cyan text-white font-semibold"
                      : "bg-white/5 text-slate-400 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            {/* Parcels Scrollable List */}
            <div className="flex-1 overflow-y-auto space-y-2 pr-1 mt-1">
              {filteredParcels.map((parcel) => {
                const isSelected = selectedParcel?.id === parcel.id;
                return (
                  <div
                    key={parcel.id}
                    onClick={() => handleSelectFromDrawer(parcel)}
                    className={`p-3 rounded-xl border text-left cursor-pointer transition-all ${
                      isSelected
                        ? "bg-cyan/20 border-cyan shadow-lg shadow-cyan/20"
                        : "bg-white/5 border-white/10 hover:bg-white/10 hover:border-cyan/40"
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-mono font-bold text-cyan-light">
                        {parcel.khasraNo}
                      </span>
                      <span
                        className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                        style={{
                          backgroundColor: `${parcel.zoneColor}22`,
                          color: parcel.zoneColor,
                          border: `1px solid ${parcel.zoneColor}55`,
                        }}
                      >
                        {parcel.zone}
                      </span>
                    </div>
                    <div className="text-xs font-semibold text-white truncate">
                      {parcel.title}
                    </div>
                    <div className="text-[11px] text-slate-300 mt-1 flex items-center justify-between">
                      <span>Owner: {parcel.owner.split("&")[0]}</span>
                      <span className="font-mono text-cyan-light font-bold">
                        {parcel.areaSqM} m²
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </aside>
        )}

        {/* --- Parcel Detail Modal --- */}
        {selectedParcel && (
          <ParcelDetailModal
            parcel={selectedParcel}
            onClose={() => setSelectedParcel(null)}
          />
        )}
      </main>
    </div>
  );
}
