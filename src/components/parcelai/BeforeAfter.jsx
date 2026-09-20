import React from "react";
import { ArrowRight } from "lucide-react";
import { Image } from "@/components/ui/image";

const BEFORE_IMG = "/images/before_raw.jpg";
const AFTER_IMG = "/images/after_extracted.jpg";

export default function BeforeAfter() {
  return (
    <section className="relative py-20 lg:py-28">
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <div className="text-xs font-mono-coord tracking-wider text-cyan-light mb-3">
            THE TRANSFORMATION
          </div>
          <h2 className="font-heading text-3xl lg:text-4xl font-bold text-white tracking-tight">
            From Raw Imagery to Validated Cadastre
          </h2>
        </div>

        <div className="mt-14 grid md:grid-cols-2 gap-6 lg:gap-8 items-stretch relative">
          {/* BEFORE */}
          <div className="rounded-xl overflow-hidden ring-1 ring-border bg-navy-deep">
            <div className="relative aspect-[4/3]">
              <Image
                src={BEFORE_IMG}
                alt="Manual cadastral mapping — raw drone imagery"
                className="absolute inset-0 h-full w-full object-cover opacity-90"
                fittingType="fill"
              />
              <div className="absolute inset-0 bg-navy/20" />
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-navy/80 ring-1 ring-white/20 text-[11px] font-mono-coord tracking-wider text-white/80">
                BEFORE
              </div>
              <div className="absolute bottom-3 left-3 right-3 text-white/85 text-xs font-medium">
                Manual cadastral mapping — messy, unstructured visual interpretation
              </div>
            </div>
          </div>

          {/* transformation indicator */}
          <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex-col items-center">
            <div className="px-3 py-1.5 rounded-full bg-cyan text-white text-[11px] font-mono-coord tracking-wider shadow-lg ring-2 ring-navy">
              AI EXTRACTION
            </div>
            <div className="mt-1 h-10 w-px bg-gradient-to-b from-cyan to-transparent" />
          </div>

          {/* AFTER */}
          <div className="rounded-xl overflow-hidden ring-1 ring-cyan/30 bg-navy-deep">
            <div className="relative aspect-[4/3]">
              <Image
                src={AFTER_IMG}
                alt="AI-assisted cadastral map with clean polygons"
                className="absolute inset-0 h-full w-full object-cover"
                fittingType="fill"
              />
              <div className="absolute inset-0 gis-grid-fine opacity-40" />
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-cyan/90 text-[11px] font-mono-coord tracking-wider text-white">
                AFTER
              </div>
              <div className="absolute bottom-3 left-3 right-3 text-white/90 text-xs font-medium">
                AI-assisted cadastral map — clean parcels, building footprints & roads
              </div>
            </div>
          </div>
        </div>

        <div className="md:hidden flex items-center justify-center gap-2 mt-4 text-cyan-light text-xs font-mono-coord">
          BEFORE <ArrowRight className="h-4 w-4" /> AI EXTRACTION <ArrowRight className="h-4 w-4" /> AFTER
        </div>
      </div>
    </section>
  );
}