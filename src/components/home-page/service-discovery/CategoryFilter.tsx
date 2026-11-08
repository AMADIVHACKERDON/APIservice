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
  code?: string;
}

const CATEGORIES: CategoryMeta[] = [
  { type: "All", label: "All 7 Fields", icon: LayoutGrid, code: "00" },
  { type: "Web Development", label: "Web Development", icon: Globe, code: "01" },
  { type: "Cybersecurity", label: "Cybersecurity", icon: ShieldCheck, code: "02" },
  { type: "IoT", label: "IoT", icon: Wifi, code: "03" },
  { type: "Robotics", label: "Robotics", icon: Bot, code: "04" },
  { type: "ML", label: "ML", icon: BarChart3, code: "05" },
  { type: "AI", label: "AI", icon: Sparkles, code: "06" },
  { type: "Hardware", label: "Embedded Hardware", icon: Layers, code: "07" },
];

export function CategoryFilter({
  selectedCategory,
  onSelectCategory,
  counts,
}: CategoryFilterProps) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
      {CATEGORIES.map(({ type, label, icon: Icon, code }) => {
        const isActive = selectedCategory === type;
        const count = counts[type] || 0;

        return (
          <button
            key={type}
            onClick={() => onSelectCategory(type)}
            className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-all flex items-center gap-2 cursor-pointer ${
              isActive
                ? "bg-[#1b4965] text-white shadow-md shadow-[#1b4965]/20"
                : "bg-white text-[#1b4965] hover:bg-[#cae9ff]/30 border border-[#cae9ff] hover:border-[#62b6cb]"
            }`}
          >
            <Icon
              className={`h-4 w-4 ${
                isActive ? "text-[#bee9e8]" : "text-[#5fa8d3]"
              }`}
            />
            <span>{label}</span>
            {code && (
              <span
                className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded-full ${
                  isActive
                    ? "bg-[#102d3e] text-[#bee9e8]"
                    : "bg-[#cae9ff]/60 text-[#1b4965]"
                }`}
              >
                {code}
              </span>
            )}
            <span
              className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                isActive
                  ? "bg-[#5fa8d3] text-[#1b4965]"
                  : "bg-[#cae9ff]/40 text-[#1b4965]"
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
