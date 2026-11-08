"use client";

import React from "react";
import { ServiceItem } from "../data/mock-data";
import { IconHelper } from "../ui/IconHelper";
import { ArrowRight, CheckCircle2, Clock } from "lucide-react";

interface FeaturedServiceCardProps {
  service: ServiceItem;
  onGetStarted: (service: ServiceItem) => void;
  onLearnMore: (service: ServiceItem) => void;
}

export function FeaturedServiceCard({
  service,
  onGetStarted,
  onLearnMore,
}: FeaturedServiceCardProps) {
  return (
    <div className="bg-white rounded-3xl border border-[#cae9ff] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:border-[#5fa8d3]">
      {/* Visual Top Header */}
      <div className="p-7 sm:p-8 bg-gradient-to-br from-[#cae9ff]/40 via-white to-[#bee9e8]/30 border-b border-[#cae9ff] text-slate-900 relative">
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-2xl bg-[#1b4965] text-[#bee9e8] flex items-center justify-center shadow-sm">
            <IconHelper name={service.iconName} className="h-6 w-6" />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#1b4965] bg-[#cae9ff] px-2.5 py-1 rounded-full border border-[#bee9e8] font-mono">
            {service.category} Flagship
          </span>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1b4965] mb-2 group-hover:text-[#5fa8d3] transition-colors">
          {service.title}
        </h3>

        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
          {service.short_description}
        </p>

        {/* Tech Stack badges */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {service.tech_stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="text-[10px] font-semibold bg-white text-[#1b4965] border border-[#cae9ff] px-2.5 py-0.5 rounded-full font-mono"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Deliverables & Benefits Body */}
      <div className="p-7 sm:p-8 space-y-6 flex-1 flex flex-col justify-between bg-white">
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#62b6cb] mb-3 font-mono">
            Core Engineering Deliverables
          </h4>
          <div className="space-y-2.5">
            {service.deliverables.map((item, idx) => (
              <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 font-medium">
                <CheckCircle2 className="h-4 w-4 text-[#5fa8d3] shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Meta & Actions */}
        <div className="pt-6 border-t border-[#cae9ff]/60 space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-500 font-mono">
            <span className="flex items-center gap-1 font-medium">
              <Clock className="h-3.5 w-3.5 text-[#5fa8d3]" />
              Est. turnaround: {service.turnaround_estimate}
            </span>
            <span className="font-bold text-[#1b4965] bg-[#cae9ff]/20 px-2.5 py-1 rounded-full border border-[#cae9ff]">
              {service.starting_price_hint}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => onLearnMore(service)}
              className="w-full py-2.5 px-3 bg-white hover:bg-[#cae9ff]/30 text-[#1b4965] text-xs font-bold rounded-full border border-[#cae9ff] transition-colors text-center cursor-pointer"
            >
              Detailed Specs
            </button>
            <button
              onClick={() => onGetStarted(service)}
              className="w-full py-2.5 px-3 bg-[#1b4965] hover:bg-[#102d3e] text-white text-xs font-bold rounded-full transition-colors flex items-center justify-center gap-1.5 shadow-sm shadow-[#1b4965]/20 cursor-pointer"
            >
              <span>Get Started</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#bee9e8]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

