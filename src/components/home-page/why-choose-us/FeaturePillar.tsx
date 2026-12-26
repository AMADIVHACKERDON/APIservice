"use client";

import React from "react";
import { IconHelper } from "../ui/IconHelper";

interface FeaturePillarProps {
  title: string;
  description: string;
  iconName: string;
}

export function FeaturePillar({
  title,
  description,
  iconName,
}: FeaturePillarProps) {
  return (
    <div className="bg-white rounded-3xl border border-[#e4e4e7] hover:border-[#71717a] p-6 sm:p-7 flex flex-col justify-between card-hover shadow-xs">
      <div>
        <div className="w-12 h-12 rounded-2xl bg-[#e4e4e7]/50 text-[#171717] border border-[#d4d4d8] flex items-center justify-center mb-5 shadow-2xs">
          <IconHelper name={iconName} className="h-6 w-6 text-[#171717]" />
        </div>
        <h3 className="text-lg font-bold text-[#171717] mb-2 tracking-tight">
          {title}
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}
