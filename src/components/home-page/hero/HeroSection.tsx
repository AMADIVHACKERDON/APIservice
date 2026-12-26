"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroVisual } from "./HeroVisual";

interface HeroSectionProps {
  onOpenProjectModal: () => void;
  onOpenConsultationModal: () => void;
  onOpenSolutionFinder: () => void;
}

export function HeroSection({
  onOpenProjectModal,
  onOpenConsultationModal,
  onOpenSolutionFinder,
}: HeroSectionProps) {
  return (
    <section className="relative pt-8 pb-16 md:pt-12 md:pb-20 lg:pt-16 lg:pb-24 overflow-hidden bg-white">
      {/* Background radial accent using new palette */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-[#e4e4e7]/60 via-[#d4d4d8]/25 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="container-custom">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Typography & CTAs */}
          <div className="lg:col-span-6 space-y-7">
            {/* Foundation Eyebrow Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#e4e4e7] text-[#171717] border border-[#d4d4d8] text-xs font-bold font-mono uppercase tracking-wider">
              <span className="text-[#5fa8d3]">✦</span>
              <span>ABOUT THE NEXTTECHGEN FOUNDATION</span>
            </div>

            {/* Massive 3-Stack Bold Headline */}
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-[#171717] leading-[0.98]">
              <span className="block">Software.</span>
              <span className="block">Intelligence.</span>
              <span className="block text-[#5fa8d3]">Hardware.</span>
            </h1>

            {/* Supporting Description with Foundation Mandate */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl font-normal">
              An engineering organization dedicated to bridging software platforms and physical hardware across seven core disciplines and seven continents. When you partner with our foundation, you work directly with the architects writing the code, training the models, and testing the silicon.
            </p>

            {/* Action Buttons (Clean rounded-full pills) */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onOpenConsultationModal}
                className="px-7 py-3.5 bg-[#171717] hover:bg-[#0a0a0a] active:bg-[#000000] text-white font-semibold text-sm rounded-full shadow-md shadow-[#171717]/25 hover:shadow-lg hover:shadow-[#171717]/35 transition-all flex items-center justify-center gap-2 cursor-pointer group"
              >
                <span>Get a free consultation</span>
                <ArrowRight className="h-4 w-4 text-[#d4d4d8] group-hover:translate-x-0.5 transition-transform" />
              </button>

              <Link
                href="#customer-experience"
                className="px-7 py-3.5 bg-white hover:bg-[#e4e4e7]/30 active:bg-[#e4e4e7]/50 text-[#171717] font-semibold text-sm rounded-full border border-[#d4d4d8] hover:border-[#71717a] shadow-2xs transition-all flex items-center justify-center gap-2"
              >
                <span>Experience 7 Fields</span>
              </Link>

              <Link
                href="#vision-mission"
                className="px-6 py-3.5 text-slate-600 hover:text-[#171717] font-semibold text-sm transition-colors flex items-center gap-1.5"
              >
                <span>Vision &amp; Mission</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#52525b]" />
              </Link>
            </div>
          </div>

          {/* Right Column: Circular Radar HUD Infographic */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            <HeroVisual onOpenProjectModal={onOpenProjectModal} />
          </div>
        </div>
      </div>
    </section>
  );
}
