"use client";

import React from "react";
import {
  Globe,
  ShieldCheck,
  Wifi,
  Bot,
  BarChart3,
  Sparkles,
  Layers,
  LayoutGrid,
} from "lucide-react";

export type CategoryFilterType =
  | "All"
  | "Web Development"
  | "Cybersecurity"
  | "IoT"
  | "Robotics"
  | "ML"
  | "AI"
  | "Hardware";

interface CategoryFilterProps {
  selectedCategory: CategoryFilterType;
  onSelectCategory: (category: CategoryFilterType) => void;
  counts: Record<CategoryFilterType, number>;
}

interface CategoryMeta {
  type: CategoryFilterType;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  region?: string;
}

const CATEGORIES: CategoryMeta[] = [
  { type: "All", label: "All 7 Fields", icon: LayoutGrid },
  { type: "Web Development", label: "Web Development", icon: Globe, region: "South America" },
  { type: "Cybersecurity", label: "Cybersecurity", icon: ShieldCheck, region: "Australia" },
  { type: "IoT", label: "IoT", icon: Wifi, region: "Asia" },
  { type: "Robotics", label: "Robotics", icon: Bot, region: "Africa" },
  { type: "ML", label: "ML", icon: BarChart3, region: "Antarctica" },
  { type: "AI", label: "AI", icon: Sparkles, region: "Europe" },
  { type: "Hardware", label: "Embedded Hardware", icon: Layers, region: "North America" },
];

export function CategoryFilter({
  selectedCategory,
  onSelectCategory,
  counts,
}: CategoryFilterProps) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
      {CATEGORIES.map(({ type, label, icon: Icon, region }) => {
        const isActive = selectedCategory === type;
        const count = counts[type] || 0;

        return (
          <button
            key={type}
            onClick={() => onSelectCategory(type)}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all flex items-center gap-2 cursor-pointer ${
              isActive
                ? "bg-blue-600 text-white shadow-sm shadow-blue-500/25"
                : "bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200/80"
            }`}
          >
            <Icon
              className={`h-4 w-4 ${
                isActive ? "text-white" : "text-slate-400 group-hover:text-slate-600"
              }`}
            />
            <span>{label}</span>
            {region && (
              <span
                className={`text-[9px] font-semibold px-1.5 py-0.5 rounded ${
                  isActive
                    ? "bg-blue-700/80 text-blue-100"
                    : "bg-slate-100 text-slate-500"
                }`}
              >
                {region}
              </span>
            )}
            <span
              className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                isActive
                  ? "bg-blue-700 text-blue-100"
                  : "bg-slate-100 text-slate-500"
              }`}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
