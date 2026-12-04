import React from "react";
import Navbar from "@/components/parcelai/Navbar";
import Hero from "@/components/parcelai/Hero";
import ProblemSection from "@/components/parcelai/ProblemSection";
import SolutionSection from "@/components/parcelai/SolutionSection";
import AICapabilities from "@/components/parcelai/AICapabilities";
import TechnologySection from "@/components/parcelai/TechnologySection";
import BeforeAfter from "@/components/parcelai/BeforeAfter";
import ValidationSection from "@/components/parcelai/ValidationSection";
import GroundTruthing from "@/components/parcelai/GroundTruthing";
import GISExport from "@/components/parcelai/GISExport";
import ImpactSection from "@/components/parcelai/ImpactSection";
import KhasraSearch from "@/components/parcelai/KhasraSearch";
import WorkflowRoadmap from "@/components/parcelai/WorkflowRoadmap";
import FinalCTA from "@/components/parcelai/FinalCTA";
import Footer from "@/components/parcelai/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-navy text-foreground">
      <Navbar />
      <main>
        <Hero />
        <KhasraSearch />
        <ProblemSection />
        <SolutionSection />
        <div id="ai-mapping">
          <AICapabilities />
        </div>
        <TechnologySection />
        <BeforeAfter />
        <ValidationSection />
        <GroundTruthing />
        <GISExport />
        <WorkflowRoadmap />
        <ImpactSection />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}