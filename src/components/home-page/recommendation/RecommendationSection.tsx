"use client";

import React, { useState } from "react";
import { SolutionFinderModal } from "./SolutionFinderModal";
import { ServiceItem } from "../data/mock-data";
import { Sparkles, ArrowRight, HelpCircle, CheckCircle2, ShieldCheck, Zap } from "lucide-react";

interface RecommendationSectionProps {
  onSelectRecommendedService: (service: ServiceItem) => void;
}

export function RecommendationSection({
  onSelectRecommendedService,
}: RecommendationSectionProps) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <section className="py-16 md:py-20 bg-white">
        <div className="container-custom">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#e4e4e7]/50 via-white to-[#d4d4d8]/40 text-[#171717] p-8 sm:p-12 lg:p-16 border border-[#e4e4e7] shadow-md">
            {/* Background ambient accents */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#e4e4e7]/40 rounded-full blur-3xl -z-0 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#d4d4d8]/40 rounded-full blur-3xl -z-0 pointer-events-none" />

            <div className="relative z-10 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Column: Heading & Copy */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#e4e4e7] text-[#171717] border border-[#d4d4d8] text-xs font-bold font-mono">
                  <HelpCircle className="h-3.5 w-3.5 text-[#52525b]" />
                  <span>Interactive Guidance</span>
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#171717] leading-tight">
                  Tell Us Your Goal.{" "}
                  <span className="text-[#52525b]">
                    We&apos;ll Help You Find the Right Solution.
                  </span>
                </h2>

                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl font-normal">
                  You don&apos;t need technical expertise or the formal industry names for software frameworks. Simply describe what your business wants to accomplish, and we will structure the ideal service plan.
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                  <button
                    onClick={() => setModalOpen(true)}
                    className="px-7 py-3.5 bg-[#171717] hover:bg-[#0a0a0a] text-white font-bold text-xs sm:text-sm rounded-full shadow-md shadow-[#171717]/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Sparkles className="h-4 w-4 text-[#d4d4d8]" />
                    <span>Find My Solution</span>
                    <ArrowRight className="h-4 w-4 text-[#d4d4d8]" />
                  </button>
                  <span className="text-xs text-slate-500 text-center sm:text-left font-mono">
                    Takes under 60 seconds • Instant recommendation
                  </span>
                </div>
              </div>

              {/* Right Column: Interactive Quick Scenarios */}
              <div className="lg:col-span-5 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-[#71717a] font-mono">
                  Common Business Starting Points
                </p>

                <div
                  onClick={() => setModalOpen(true)}
                  className="p-4 rounded-2xl bg-white hover:bg-[#e4e4e7]/20 border border-[#e4e4e7] hover:border-[#52525b] transition-all cursor-pointer group shadow-xs"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#e4e4e7] text-[#171717] flex items-center justify-center">
                        <Zap className="h-4 w-4 text-[#52525b]" />
                      </div>
                      <span className="text-sm font-bold text-[#171717] group-hover:text-[#52525b] transition-colors">
                        &ldquo;We need to turn our idea into an MVP&rdquo;
                      </span>
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-[#52525b] group-hover:translate-x-1 transition-all" />
                  </div>
                  <p className="text-xs text-slate-500 mt-2 pl-11">
                    Matched to Web & Mobile App Development with rapid wireframing.
                  </p>
                </div>

                <div
                  onClick={() => setModalOpen(true)}
                  className="p-4 rounded-2xl bg-white hover:bg-[#e4e4e7]/20 border border-[#e4e4e7] hover:border-[#52525b] transition-all cursor-pointer group shadow-xs"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#d4d4d8] text-[#171717] flex items-center justify-center">
                        <CheckCircle2 className="h-4 w-4 text-[#171717]" />
                      </div>
                      <span className="text-sm font-bold text-[#171717] group-hover:text-[#52525b] transition-colors">
                        &ldquo;We want to automate manual spreadsheets&rdquo;
                      </span>
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-[#52525b] group-hover:translate-x-1 transition-all" />
                  </div>
                  <p className="text-xs text-slate-500 mt-2 pl-11">
                    Matched to Workflow Integration, AI data extraction, and CRM APIs.
                  </p>
                </div>

                <div
                  onClick={() => setModalOpen(true)}
                  className="p-4 rounded-2xl bg-white hover:bg-[#e4e4e7]/20 border border-[#e4e4e7] hover:border-[#52525b] transition-all cursor-pointer group shadow-xs"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#e4e4e7] text-[#171717] flex items-center justify-center">
                        <ShieldCheck className="h-4 w-4 text-[#71717a]" />
                      </div>
                      <span className="text-sm font-bold text-[#171717] group-hover:text-[#52525b] transition-colors">
                        &ldquo;We need to pass an enterprise security review&rdquo;
                      </span>
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-[#52525b] group-hover:translate-x-1 transition-all" />
                  </div>
                  <p className="text-xs text-slate-500 mt-2 pl-11">
                    Matched to Cybersecurity posture audit and SOC 2 readiness.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modal Recommender */}
      <SolutionFinderModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSelectRecommendedService={onSelectRecommendedService}
      />
    </>
  );
}

