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
    <div className="bg-white rounded-3xl border border-[#cae9ff] hover:border-[#62b6cb] p-6 sm:p-7 flex flex-col justify-between card-hover shadow-xs">
      <div>
        <div className="w-12 h-12 rounded-2xl bg-[#cae9ff]/50 text-[#1b4965] border border-[#bee9e8] flex items-center justify-center mb-5 shadow-2xs">
          <IconHelper name={iconName} className="h-6 w-6 text-[#1b4965]" />
        </div>
        <h3 className="text-lg font-bold text-[#1b4965] mb-2 tracking-tight">
          {title}
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}
