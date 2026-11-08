"use client";

import React from "react";
import { IconHelper } from "../ui/IconHelper";

interface StepCardProps {
  step: string;
  title: string;
  description: string;
  highlight: string;
  iconName: string;
  isLast?: boolean;
}

export function StepCard({
  step,
  title,
  description,
  highlight,
  iconName,
}: StepCardProps) {
  return (
    <div className="relative bg-white rounded-3xl border border-[#cae9ff] hover:border-[#62b6cb] p-6 sm:p-7 flex flex-col justify-between card-hover shadow-xs">
      <div>
        {/* Step Number & Icon */}
        <div className="flex items-center justify-between mb-5">
          <span className="text-3xl font-extrabold text-[#5fa8d3] font-mono tracking-tighter">
            {step}
          </span>
          <div className="w-12 h-12 rounded-2xl bg-[#cae9ff]/50 border border-[#bee9e8] text-[#1b4965] flex items-center justify-center shadow-2xs">
            <IconHelper name={iconName} className="h-6 w-6 text-[#1b4965]" />
          </div>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-[#1b4965] mb-2 tracking-tight">
          {title}
        </h3>

        {/* Description */}
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          {description}
        </p>
      </div>

      {/* Highlight Pill */}
      <div className="mt-6 pt-4 border-t border-[#cae9ff]/60">
        <span className="inline-block text-[11px] font-bold text-[#1b4965] bg-[#cae9ff]/50 px-3 py-1 rounded-full border border-[#bee9e8]">
          {highlight}
        </span>
      </div>
    </div>
  );
}
