"use client";

import React from "react";
import { ServiceItem } from "../data/mock-data";
import { IconHelper } from "../ui/IconHelper";
import { ArrowRight, CheckCircle2, Clock, Sparkles } from "lucide-react";

interface ServiceCardProps {
  service: ServiceItem;
  onLearnMore: (service: ServiceItem) => void;
  onGetStarted: (service: ServiceItem) => void;
}

export function ServiceCard({
  service,
  onLearnMore,
  onGetStarted,
}: ServiceCardProps) {
  return (
    <div className="group bg-white rounded-3xl border border-[#cae9ff] p-6 flex flex-col justify-between card-hover relative overflow-hidden shadow-xs hover:border-[#5fa8d3] transition-all">
      {/* Top indicator: popular badge if applicable */}
      {service.popular && (
        <div className="absolute top-4 right-4 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#1b4965] bg-[#cae9ff] border border-[#bee9e8] px-2.5 py-0.5 rounded-full font-mono">
          <Sparkles className="h-2.5 w-2.5 text-[#5fa8d3]" />
          Popular
        </div>
      )}

      <div>
        {/* Header: Icon & Category */}
        <div className="flex items-center gap-3.5 mb-4">
          <div className="h-12 w-12 rounded-2xl bg-[#cae9ff]/30 text-[#1b4965] flex items-center justify-center group-hover:bg-[#1b4965] group-hover:text-[#bee9e8] transition-colors duration-200 shadow-xs border border-[#cae9ff]">
            <IconHelper name={service.iconName} className="h-6 w-6" />
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#62b6cb] block font-mono">
              {service.category}
            </span>
            <h3 className="text-lg font-bold text-[#1b4965] group-hover:text-[#5fa8d3] transition-colors leading-snug">
              {service.title}
            </h3>
          </div>
        </div>

        {/* Short description */}
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5 line-clamp-2">
          {service.short_description}
        </p>

        {/* Deliverables snippet */}
        <div className="mb-5 space-y-1.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#1b4965] font-mono">
            Key Deliverables
          </p>
          {service.deliverables.slice(0, 3).map((item, idx) => (
            <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#5fa8d3] shrink-0 mt-0.5" />
              <span className="line-clamp-1">{item}</span>
            </div>
          ))}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {service.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-medium bg-[#cae9ff]/20 text-[#1b4965] px-2.5 py-0.5 rounded-full border border-[#cae9ff]/60 font-mono"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Footer / Actions */}
      <div className="pt-4 border-t border-[#cae9ff]/60 space-y-3">
        {/* Turnaround & Quote Hint */}
        <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono">
          <span className="flex items-center gap-1 font-medium">
            <Clock className="h-3 w-3 text-[#5fa8d3]" />
            {service.turnaround_estimate}
          </span>
          <span className="font-bold text-[#1b4965] bg-[#cae9ff]/20 px-2.5 py-0.5 rounded-full border border-[#cae9ff]">
            {service.starting_price_hint}
          </span>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            onClick={() => onLearnMore(service)}
            className="w-full py-2 px-3 bg-white hover:bg-[#cae9ff]/30 text-[#1b4965] font-bold text-xs rounded-full border border-[#cae9ff] transition-colors text-center cursor-pointer"
          >
            Learn More
          </button>
          <button
            onClick={() => onGetStarted(service)}
            className="w-full py-2 px-3 bg-[#1b4965] hover:bg-[#102d3e] text-white font-bold text-xs rounded-full shadow-sm shadow-[#1b4965]/20 transition-colors flex items-center justify-center gap-1 cursor-pointer"
          >
            <span>Get Started</span>
            <ArrowRight className="h-3 w-3 text-[#bee9e8]" />
          </button>
        </div>
      </div>
    </div>
  );
}

