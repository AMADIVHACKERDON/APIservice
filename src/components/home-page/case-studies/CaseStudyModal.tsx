"use client";

import React from "react";
import { CaseStudyItem } from "../data/mock-data";
import { X, ArrowRight, Building, CheckCircle2, TrendingUp, Cpu } from "lucide-react";

interface CaseStudyModalProps {
  caseStudy: CaseStudyItem | null;
  onClose: () => void;
  onStartSimilarProject: () => void;
}

export function CaseStudyModal({
  caseStudy,
  onClose,
  onStartSimilarProject,
}: CaseStudyModalProps) {
  if (!caseStudy) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-[#cae9ff] overflow-hidden z-10 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-6 bg-[#cae9ff]/30 border-b border-[#cae9ff] text-[#1b4965] flex items-start justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#62b6cb] font-mono">
              <Building className="h-3.5 w-3.5 text-[#5fa8d3]" />
              <span>{caseStudy.client} • {caseStudy.industry}</span>
            </div>
            <h3 className="text-xl font-black tracking-tight text-[#1b4965]">
              {caseStudy.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-[#1b4965] hover:bg-[#cae9ff]/50 rounded-full transition-colors cursor-pointer"
            aria-label="Close dialog"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Measurable Outcome Highlight */}
          <div className="p-4 rounded-2xl bg-[#cae9ff]/30 border border-[#bee9e8] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-[#1b4965] text-[#bee9e8]">
                <TrendingUp className="h-5 w-5" />
              </div>
              <div>
                <span className="text-2xl font-black text-[#1b4965] block font-mono">
                  {caseStudy.outcome_metric}
                </span>
                <span className="text-xs font-semibold text-slate-600">
                  {caseStudy.outcome_label}
                </span>
              </div>
            </div>
            <span className="hidden sm:inline-block text-[11px] font-bold text-[#1b4965] bg-white px-3 py-1 rounded-full border border-[#cae9ff] font-mono">
              Verified Result
            </span>
          </div>

          {/* Overview */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#62b6cb] mb-2 font-mono">
              Project Overview
            </h4>
            <p className="text-sm text-slate-700 leading-relaxed">
              {caseStudy.summary}
            </p>
          </div>

          {/* Challenge & Solution Grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-[#cae9ff]/15 border border-[#cae9ff] space-y-1.5">
              <h5 className="text-xs font-bold text-[#1b4965] uppercase tracking-wider font-mono">
                The Engineering Challenge
              </h5>
              <p className="text-xs text-slate-600 leading-relaxed">
                {caseStudy.challenge}
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-[#cae9ff]/15 border border-[#cae9ff] space-y-1.5">
              <h5 className="text-xs font-bold text-[#1b4965] uppercase tracking-wider font-mono">
                Delivered Solution
              </h5>
              <p className="text-xs text-slate-600 leading-relaxed">
                {caseStudy.solution}
              </p>
            </div>
          </div>

          {/* Disciplines Involved */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#62b6cb] mb-2 font-mono">
              Disciplines Involved
            </h4>
            <div className="flex flex-wrap gap-2">
              {caseStudy.services.map((svc, idx) => (
                <span
                  key={idx}
                  className="text-xs bg-[#cae9ff]/30 text-[#1b4965] px-3 py-1 rounded-full font-bold flex items-center gap-1.5 border border-[#cae9ff]"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#5fa8d3]" />
                  {svc}
                </span>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#1b4965] mb-2 flex items-center gap-1.5 font-mono">
              <Cpu className="h-3.5 w-3.5 text-[#5fa8d3]" />
              Technology Stack Used
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {caseStudy.technologies.map((t, idx) => (
                <span
                  key={idx}
                  className="text-xs font-mono bg-white text-[#1b4965] px-2.5 py-1 rounded-full border border-[#cae9ff] font-bold"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-6 bg-[#cae9ff]/10 border-t border-[#cae9ff] flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-white hover:bg-[#cae9ff]/30 text-[#1b4965] font-bold text-xs rounded-full border border-[#cae9ff] transition-colors cursor-pointer"
          >
            Close
          </button>
          <button
            onClick={() => {
              onClose();
              onStartSimilarProject();
            }}
            className="px-6 py-2.5 bg-[#1b4965] hover:bg-[#102d3e] text-white font-bold text-xs rounded-full shadow-md shadow-[#1b4965]/20 transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <span>Start a Similar Project</span>
            <ArrowRight className="h-4 w-4 text-[#bee9e8]" />
          </button>
        </div>
      </div>
    </div>
  );
}

