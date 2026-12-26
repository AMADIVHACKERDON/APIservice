"use client";

import React from "react";
import { HOW_IT_WORKS_STEPS } from "../data/mock-data";
import { StepCard } from "./StepCard";
import { Workflow, ArrowRight } from "lucide-react";

interface HowItWorksSectionProps {
  onOpenProjectModal: () => void;
}

export function HowItWorksSection({ onOpenProjectModal }: HowItWorksSectionProps) {
  return (
    <section id="how-it-works" className="py-20 md:py-24 bg-white border-t border-slate-200/80">
      <div className="container-custom space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#e4e4e7] text-[#171717] border border-[#d4d4d8] text-xs font-bold font-mono">
            <Workflow className="h-3.5 w-3.5 text-[#52525b]" />
            Clear Engagement Journey
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#171717]">
            How It Works
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Move from a high-level business goal to a clear project brief and production delivery in four structured steps.
          </p>
        </div>

        {/* 4-Step Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {HOW_IT_WORKS_STEPS.map((item, index) => (
            <StepCard
              key={item.step}
              step={item.step}
              title={item.title}
              description={item.description}
              highlight={item.highlight}
              iconName={item.iconName}
              isLast={index === HOW_IT_WORKS_STEPS.length - 1}
            />
          ))}
        </div>

        {/* Bottom CTA trigger */}
        <div className="text-center pt-4">
          <button
            onClick={onOpenProjectModal}
            className="inline-flex items-center gap-2 px-7 py-3 bg-[#171717] hover:bg-[#0a0a0a] text-white text-xs sm:text-sm font-bold rounded-full shadow-md shadow-[#171717]/20 transition-all cursor-pointer"
          >
            <span>Start Step 1: Submit Your Project Brief</span>
            <ArrowRight className="h-4 w-4 text-[#d4d4d8]" />
          </button>
        </div>
      </div>
    </section>
  );
}

