import React from "react";
import { Link } from "react-router-dom";
import { MapPinned, Grid3x3 } from "lucide-react";

const links = ["Overview", "AI Mapping", "GIS Dashboard", "Validation", "Technology"];

export default function Footer() {
  return (
    <footer className="relative border-t border-border bg-navy-deep">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-14">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <img src="/images/logo.png" alt="ParcelAI Logo" className="h-9 w-9 object-contain drop-shadow" />
              <span className="font-heading text-lg font-bold text-white">
                Parcel<span className="text-cyan-light">AI</span>
              </span>
            </div>
            <p className="text-sm text-datagrey/80 max-w-xs">
              AI-Based Urban Cadastral Mapping Platform for smart land governance.
            </p>
            <div className="mt-4 text-xs font-mono-coord tracking-wider text-cyan-light/70">
              SMART LAND GOVERNANCE • GEOAI • URBAN PLANNING
            </div>
          </div>

          <div>
            <div className="text-xs font-mono-coord tracking-wider text-datagrey/60 mb-4">
              CADASTRAL SUITE
            </div>
            <ul className="space-y-2.5">
              <li>
                <a href="#khasra-search" className="text-sm text-datagrey hover:text-cyan-light transition-colors">
                  Khasra Title Search
                </a>
              </li>
              <li>
                <Link to="/workflow" className="text-sm text-datagrey hover:text-cyan-light transition-colors">
                  5-Stage Survey Workflow
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="text-sm text-datagrey hover:text-cyan-light transition-colors">
                  GIS Vector Workstation
                </Link>
              </li>
              <li>
                <a href="#ai-mapping" className="text-sm text-datagrey hover:text-cyan-light transition-colors">
                  Drone AI Feature Extraction
                </a>
              </li>
              <li>
                <a href="#validation" className="text-sm text-datagrey hover:text-cyan-light transition-colors">
                  Topology QA & Conflict Resolver
                </a>
              </li>
            </ul>
          </div>

          <div>
            <div className="text-xs font-mono-coord tracking-wider text-datagrey/60 mb-4">
              GOVERNANCE ACCESS
            </div>
            <ul className="space-y-2.5">
              <li>
                <Link to="/workflow" className="text-sm text-cyan-light font-medium hover:underline flex items-center gap-1.5">
                  Start Cadastral Survey →
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="text-sm text-datagrey hover:text-cyan-light transition-colors">
                  Revenue Officer GIS Workstation
                </Link>
              </li>
              <li>
                <Link to="/login" className="text-sm text-datagrey hover:text-cyan-light transition-colors">
                  Surveyor Single Sign-On (SSO)
                </Link>
              </li>
              <li>
                <span className="inline-block mt-2 px-2.5 py-1 text-[11px] rounded bg-white/5 border border-white/10 text-cyan-light font-mono-coord">
                  MoPR · SVAMITVA Standard
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-datagrey/60">
            Smart India Hackathon · ParcelAI GeoAI Prototype
          </p>
          <p className="text-xs text-datagrey/60 font-mono-coord">
            v1.0 · UTM 43N · WGS 84
          </p>
        </div>
      </div>
    </footer>
  );
}