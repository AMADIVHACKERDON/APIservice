"use client";

import React from "react";
import { HowItWorksSection } from "@/components/home-page/how-it-works/HowItWorksSection";
import { useModals } from "@/context/ModalContext";
import { Milestone, ArrowRight, ShieldCheck, Terminal, Rocket } from "lucide-react";
import Link from "next/link";

export default function HowItWorksPage() {
  const { openProjectModal } = useModals();

  return (
    <div className="py-12 md:py-16 space-y-16 bg-white text-[#171717]">
      <div className="container-custom">
        {/* Page Hero Header */}
        <div className="max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#e4e4e7] text-[#171717] border border-[#d4d4d8] text-xs font-bold font-mono">
            <Milestone className="h-3.5 w-3.5 text-[#52525b]" />
            <span>Delivery Methodology</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#171717] leading-tight">
            How The NextTechGen Foundation{" "}
            <span className="text-[#52525b]">Delivers Results</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            Whether building a multi-tenant web application, architecting a cloud telemetry broker, or designing custom microcontrollers, our engineering process eliminates ambiguity and delivers working systems with verified milestones.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={() => openProjectModal(null)}
              className="px-7 py-3 bg-[#171717] hover:bg-[#0a0a0a] text-white text-xs font-bold rounded-full shadow-md shadow-[#171717]/20 transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>Start Your Project Brief</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#d4d4d8]" />
            </button>
            <Link
              href="/fields"
              className="px-7 py-3 bg-white hover:bg-[#e4e4e7]/30 text-[#171717] border border-[#d4d4d8] text-xs font-bold rounded-full transition-all flex items-center gap-2"
            >
              <span>Explore the 7 Disciplines</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 4-Step Process Section */}
      <HowItWorksSection onOpenProjectModal={() => openProjectModal(null)} />

      {/* In-Depth Process Guarantees */}
      <div className="container-custom space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#71717a]">
            Our Delivery Commitments
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-[#171717]">
            Predictable Execution, Zero Guesswork
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-7 bg-white rounded-3xl border border-[#e4e4e7] shadow-xs space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#e4e4e7]/60 border border-[#d4d4d8] text-[#171717] flex items-center justify-center font-bold">
              <ShieldCheck className="h-6 w-6 text-[#171717]" />
            </div>
            <h3 className="text-lg font-bold text-[#171717]">1. Upfront Technical Scoping</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              We define protocols, schemas, and deliverables before a single line of production code is written, preventing scope creep and budget surprises.
            </p>
          </div>

          <div className="p-7 bg-white rounded-3xl border border-[#e4e4e7] shadow-xs space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#e4e4e7]/60 border border-[#d4d4d8] text-[#171717] flex items-center justify-center font-bold">
              <Terminal className="h-6 w-6 text-[#171717]" />
            </div>
            <h3 className="text-lg font-bold text-[#171717]">2. Live Frontend Staging</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              You don&apos;t wait until the end of the project to see progress. We host interactive preview sandboxes so you can test features and telemetry streams in real time.
            </p>
          </div>

          <div className="p-7 bg-white rounded-3xl border border-[#e4e4e7] shadow-xs space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#e4e4e7]/60 border border-[#d4d4d8] text-[#171717] flex items-center justify-center font-bold">
              <Rocket className="h-6 w-6 text-[#171717]" />
            </div>
            <h3 className="text-lg font-bold text-[#171717]">3. Verified Handoff &amp; Docs</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Complete OpenAPI specifications, GitHub repositories, CI/CD deployment pipelines, and hardware PCB Gerber files are provided for seamless ownership.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
