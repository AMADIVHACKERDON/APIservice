"use client";

import React from "react";
import { FeaturedCaseStudiesSection } from "@/components/home-page/case-studies/FeaturedCaseStudiesSection";
import { useModals } from "@/context/ModalContext";
import { Briefcase, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function CaseStudiesPage() {
  const { openProjectModal } = useModals();

  return (
    <div className="py-12 md:py-16 space-y-8 bg-white text-[#1b4965]">
      <div className="container-custom">
        {/* Page Hero Header */}
        <div className="max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#cae9ff] text-[#1b4965] border border-[#bee9e8] text-xs font-bold font-mono">
            <Briefcase className="h-3.5 w-3.5 text-[#5fa8d3]" />
            <span>Proven Engineering Impact</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#1b4965] leading-tight">
            Case Studies &amp;{" "}
            <span className="text-[#5fa8d3]">Enterprise Deployments</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            Discover how The NextTechGen Foundation architects production web platforms, low-latency telemetry gateways, autonomous robotics fleets, and zero-trust security postures for our partners.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={() => openProjectModal(null)}
              className="px-7 py-3 bg-[#1b4965] hover:bg-[#102d3e] text-white text-xs font-bold rounded-full shadow-md shadow-[#1b4965]/20 transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>Commission a Similar Solution</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#bee9e8]" />
            </button>
            <Link
              href="/projects"
              className="px-7 py-3 bg-white hover:bg-[#cae9ff]/30 text-[#1b4965] border border-[#bee9e8] text-xs font-bold rounded-full transition-all flex items-center gap-2"
            >
              <span>Explore Live Hosted Projects</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Case Studies Section */}
      <FeaturedCaseStudiesSection
        onStartSimilarProject={() => openProjectModal(null)}
      />
    </div>
  );
}
