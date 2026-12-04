import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Grid3x3, MapPinned, ArrowRight, Box } from "lucide-react";

const navLinks = [
  { label: "Overview", href: "#overview" },
  { label: "3D Digital Twin", to: "/twin", is3D: true },
  { label: "Search Khasra", href: "#khasra-search" },
  { label: "AI Mapping", href: "#ai-mapping" },
  { label: "Survey Flow", to: "/workflow" },
  { label: "GIS Dashboard", to: "/dashboard" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-navy/80 backdrop-blur-xl border-b border-border/80"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="mx-auto max-w-7xl px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group">
          <img src="/images/logo.png" alt="ParcelAI Logo" className="h-9 w-9 object-contain drop-shadow" />
          <span className="font-heading text-lg font-bold tracking-tight text-white">
            Parcel<span className="text-cyan-light">AI</span>
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((l) =>
            l.to ? (
              <Link
                key={l.label}
                to={l.to}
                className={`px-3.5 py-2 text-sm font-medium transition-all rounded-md flex items-center gap-1.5 ${
                  l.is3D
                    ? "bg-gradient-to-r from-cyan/20 to-blue/20 text-cyan-light border border-cyan/40 hover:border-cyan shadow-lg shadow-cyan/15 font-semibold"
                    : "text-datagrey hover:text-white hover:bg-white/5"
                }`}
              >
                {l.is3D && <Box className="w-3.5 h-3.5 text-cyan-light animate-pulse" />}
                <span>{l.label}</span>
                {l.is3D && (
                  <span className="px-1.5 py-0.2 rounded text-[9px] font-mono font-bold bg-cyan text-navy">
                    3D
                  </span>
                )}
              </Link>
            ) : (
              <a
                key={l.label}
                href={l.href}
                className="px-3.5 py-2 text-sm font-medium text-datagrey hover:text-white transition-colors rounded-md hover:bg-white/5"
              >
                {l.label}
              </a>
            )
          )}
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/twin"
            className="hidden xl:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-cyan/15 hover:bg-cyan/25 border border-cyan/40 text-cyan-light text-sm font-semibold transition-all shadow-md shadow-cyan/15"
          >
            <Box className="w-4 h-4 text-cyan-light" />
            <span>3D Cadastre</span>
          </Link>
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-success/10 ring-1 ring-success/30">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-success opacity-60 animate-ping" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-success" />
            </span>
            <span className="text-xs font-mono-coord text-success/90">AI Engine Online</span>
          </div>
          <Link
            to="/workflow"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-datagrey hover:text-white text-sm font-medium transition-colors border border-white/10"
          >
            5-Stage Flow
          </Link>
          <Link
            to="/dashboard"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-cyan hover:bg-cyan/90 text-white text-sm font-semibold transition-colors shadow-lg shadow-cyan/20"
          >
            GIS Workstation
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <button
            onClick={() => setOpen((o) => !o)}
            className="lg:hidden p-2 rounded-md text-datagrey hover:text-white"
            aria-label="Menu"
          >
            <Grid3x3 className="h-5 w-5" />
          </button>
        </div>
      </nav>

      {open && (
        <div className="lg:hidden border-t border-border bg-navy/95 backdrop-blur-xl px-6 py-4 space-y-1">
          {navLinks.map((l) =>
            l.to ? (
              <Link
                key={l.label}
                to={l.to}
                onClick={() => setOpen(false)}
                className="block px-3 py-2.5 text-sm font-medium text-cyan-light hover:text-white rounded-md hover:bg-cyan/10"
              >
                {l.label}
              </Link>
            ) : (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block px-3 py-2.5 text-sm font-medium text-datagrey hover:text-white rounded-md hover:bg-white/5"
              >
                {l.label}
              </a>
            )
          )}
          <Link
            to="/dashboard"
            className="block mt-2 px-4 py-2.5 text-center rounded-lg bg-cyan text-white text-sm font-semibold"
          >
            Launch Mapping
          </Link>
        </div>
      )}
    </header>
  );
}