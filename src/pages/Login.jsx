import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { db } from "@/api/base44Client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Mail, Lock, Loader2, ShieldCheck, MapPinned, Grid3x3, ArrowRight, LockKeyhole, Sparkles
} from "lucide-react";
import GoogleIcon from "@/components/GoogleIcon";
import { safeReturnTo } from "@/lib/authReturnTo";
import { Image } from "@/components/ui/image";

const BG_IMG = "/images/hero_map.jpg";

function CrosshairCorners() {
  return (
    <>
      <span className="pointer-events-none absolute -top-1 -left-1 h-3 w-3 border-t border-l border-cyan-light/70" />
      <span className="pointer-events-none absolute -top-1 -right-1 h-3 w-3 border-t border-r border-cyan-light/70" />
      <span className="pointer-events-none absolute -bottom-1 -left-1 h-3 w-3 border-b border-l border-cyan-light/70" />
      <span className="pointer-events-none absolute -bottom-1 -right-1 h-3 w-3 border-b border-r border-cyan-light/70" />
    </>
  );
}

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("officer.sharma@cadastre.gov.in");
  const [password, setPassword] = useState("••••••••");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const returnTo = safeReturnTo();

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await db.auth.loginViaEmailPassword(email, password);
      const target = returnTo === "/" || returnTo === "/login" ? "/dashboard" : returnTo;
      window.location.href = target;
    } catch (err) {
      setError(err.message || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = () => {
    db.auth.loginWithProvider("google", returnTo);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden bg-navy-deep">
      {/* satellite background */}
      <div className="absolute inset-0">
        <Image
          src={BG_IMG}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-25 animate-drift"
          fittingType="fill"
        />
        <div className="absolute inset-0 bg-navy-deep/80" />
        <div className="absolute inset-0 gis-grid-fine opacity-30" />
      </div>

      <div className="relative w-full max-w-md">
        {/* logo */}
        <div className="flex flex-col items-center mb-8">
          <span className="relative inline-flex h-12 w-12 items-center justify-center rounded-xl bg-cyan/15 ring-1 ring-cyan/40 mb-3">
            <MapPinned className="h-6 w-6 text-cyan-light" />
            <Grid3x3 className="absolute h-4 w-4 text-cyan-light/50" />
          </span>
          <span className="font-heading text-xl font-bold text-white">
            Parcel<span className="text-cyan-light">AI</span>
          </span>
          <p className="text-xs font-mono-coord tracking-wider text-cyan-light/70 mt-1">
            SECURE OFFICER LOGIN
          </p>
        </div>

        {/* terminal card */}
        <div className="rounded-xl bg-navy/80 backdrop-blur-xl ring-1 ring-border p-7 shadow-2xl">
          {/* encryption status */}
          <div className="flex items-center justify-between mb-6">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono-coord text-success">
              <ShieldCheck className="h-3.5 w-3.5" />
              Encryption: AES-256 Active
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-mono-coord text-datagrey/60">
              <LockKeyhole className="h-3 w-3" />
              GovTech
            </span>
          </div>

          <Button
            type="button"
            className="w-full h-11 text-sm font-semibold mb-3 bg-cyan hover:bg-cyan/90 text-white shadow-lg shadow-cyan/20 flex items-center justify-center gap-2"
            onClick={() => handleSubmit()}
          >
            <Sparkles className="w-4 h-4 text-white" />
            Quick Access · Enter as Chief Cadastral Officer
          </Button>

          <Button
            variant="outline"
            className="w-full h-11 text-sm font-medium mb-5 bg-white/5 border-border text-white hover:bg-white/10 hover:text-white"
            onClick={handleGoogle}
          >
            <GoogleIcon className="w-4 h-4 mr-2" />
            Continue with Google
          </Button>

          <div className="relative mb-5">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-[10px] uppercase tracking-wider">
              <span className="bg-navy px-3 text-datagrey/60 font-mono-coord">or secure credentials</span>
            </div>
          </div>

          {error && (
            <div className="mb-4 px-3 py-2.5 rounded-lg bg-err/10 ring-1 ring-err/30 text-err text-sm flex items-start gap-2">
              <span className="mt-0.5">✕</span>
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-xs font-mono-coord tracking-wider text-cyan-light/70">
                OFFICER EMAIL
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-datagrey/60" aria-hidden="true" />
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  autoFocus
                  placeholder="officer@cadastre.gov.in"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 h-11 bg-navy/60 border-border text-white placeholder:text-datagrey/40 focus-visible:ring-cyan"
                  required
                />
                <CrosshairCorners />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" className="text-xs font-mono-coord tracking-wider text-cyan-light/70">
                  ACCESS KEY
                </Label>
                <Link to="/forgot-password" className="text-xs text-cyan-light hover:underline">
                  Forgot?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-datagrey/60" aria-hidden="true" />
                <Input
                  id="password"
                  type="password"
                  autoComplete="current-password"
                  placeholder="••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 h-11 bg-navy/60 border-border text-white placeholder:text-datagrey/40 focus-visible:ring-cyan"
                  required
                />
                <CrosshairCorners />
              </div>
            </div>
            <Button
              type="submit"
              className="w-full h-11 font-semibold bg-cyan hover:bg-cyan/90 text-white"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Authenticating...
                </>
              ) : (
                <>
                  Launch Command Center
                  <ArrowRight className="h-4 w-4 ml-2" />
                </>
              )}
            </Button>
          </form>
        </div>

        <p className="text-center text-sm text-datagrey/70 mt-6">
          Don't have an account?{" "}
          <Link
            to={"/register" + (returnTo !== "/" ? "?returnTo=" + encodeURIComponent(returnTo) : "")}
            className="text-cyan-light font-medium hover:underline"
          >
            Request access
          </Link>
        </p>

        <p className="text-center text-[10px] font-mono-coord text-datagrey/40 mt-4 tracking-wider">
          SMART LAND GOVERNANCE • GEOAI • UTM 43N
        </p>
      </div>
    </div>
  );
}