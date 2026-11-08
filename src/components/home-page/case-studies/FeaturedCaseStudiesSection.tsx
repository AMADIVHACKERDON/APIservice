"use client";

import React, { useState } from "react";
import { FEATURED_CASE_STUDIES, CaseStudyItem } from "../data/mock-data";
import { CaseStudyCard } from "./CaseStudyCard";
import { CaseStudyModal } from "./CaseStudyModal";
import { Briefcase, ArrowRight } from "lucide-react";

interface FeaturedCaseStudiesSectionProps {
  onStartSimilarProject: () => void;
}

export function FeaturedCaseStudiesSection({
  onStartSimilarProject,
}: FeaturedCaseStudiesSectionProps) {
  const [activeModalCase, setActiveModalCase] = useState<CaseStudyItem | null>(null);
  const [selectedIndustry, setSelectedIndustry] = useState<string>("All");

  const industries = ["All", "Financial Services", "Healthcare & MedTech", "Logistics & Transport", "B2B SaaS"];

  const filtered = selectedIndustry === "All"
    ? FEATURED_CASE_STUDIES
    : FEATURED_CASE_STUDIES.filter((c) => c.industry === selectedIndustry);

  return (
    <section id="case-studies" className="py-20 md:py-24 bg-white border-t border-[#cae9ff]">
      <div className="container-custom space-y-10">
        
        {/* Section Header: Title + Lead Copy */}
        <div className="space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#cae9ff] text-[#1b4965] border border-[#bee9e8] text-xs font-bold">
            <Briefcase className="h-3.5 w-3.5 text-[#1b4965]" />
            <span>Proven Impact</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#1b4965]">
            Featured Case Studies
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            Real-world engineering solutions delivering measurable uptime, speed, and business outcomes across diverse industries.
          </p>
        </div>

        {/* Tab Switcher - Placed prominently BELOW the title and description */}
        <div className="pt-1">
          <div className="flex flex-wrap items-center gap-2 p-1.5 bg-[#cae9ff]/50 rounded-2xl border border-[#bee9e8] w-fit shadow-xs">
            {industries.map((ind) => {
              const isSelected = selectedIndustry === ind;
              return (
                <button
                  key={ind}
                  onClick={() => setSelectedIndustry(ind)}
                  className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? "bg-[#1b4965] text-white shadow-sm shadow-[#1b4965]/25"
                      : "text-[#1b4965] hover:text-[#1b4965] hover:bg-white/80"
                  }`}
                >
                  {ind}
                </button>
              );
            })}
          </div>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
          {filtered.map((cs) => (
            <CaseStudyCard
              key={cs.id}
              caseStudy={cs}
              onReadCaseStudy={(item) => setActiveModalCase(item)}
            />
          ))}
        </div>

        {/* Section Footer */}
        <div className="text-center pt-4">
          <button
            onClick={onStartSimilarProject}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#1b4965] hover:text-[#5fa8d3] transition-colors cursor-pointer group"
          >
            <span>Have a similar challenge? Let&apos;s build your solution</span>
            <ArrowRight className="h-4 w-4 text-[#5fa8d3] group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* Case Study Modal */}
      <CaseStudyModal
        caseStudy={activeModalCase}
        onClose={() => setActiveModalCase(null)}
        onStartSimilarProject={onStartSimilarProject}
      />
    </section>
  );
}
