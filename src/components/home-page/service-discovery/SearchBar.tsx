"use client";

import React from "react";
import { Search, X, Sparkles } from "lucide-react";

interface SearchBarProps {
  query: string;
  onQueryChange: (query: string) => void;
  onSelectSuggestion: (suggestion: string) => void;
}

const POPULAR_SUGGESTIONS = [
  "Next.js & Web",
  "AI & ML",
  "UI/UX Design",
  "Cloud & DevOps",
  "Cybersecurity",
  "E-commerce",
  "Automation",
];

export function SearchBar({
  query,
  onQueryChange,
  onSelectSuggestion,
}: SearchBarProps) {
  return (
    <div className="w-full space-y-3">
      {/* Search Input Box */}
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-[#52525b] transition-colors">
          <Search className="h-5 w-5" />
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="What do you need help with? (e.g., Web App, AI integration, Cloud DevOps, UI/UX...)"
          className="w-full pl-13 pr-12 py-3.5 bg-white text-[#171717] placeholder:text-slate-400 text-sm sm:text-base rounded-full border border-[#e4e4e7] shadow-xs focus:outline-none focus:border-[#52525b] focus:ring-4 focus:ring-[#52525b]/10 transition-all font-medium"
        />
        {query && (
          <button
            onClick={() => onQueryChange("")}
            className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-[#171717] transition-colors cursor-pointer"
            aria-label="Clear search query"
          >
            <div className="bg-[#e4e4e7]/50 hover:bg-[#e4e4e7] rounded-full p-1.5 transition-colors text-[#171717]">
              <X className="h-4 w-4" />
            </div>
          </button>
        )}
      </div>

      {/* Popular suggestions */}
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="text-slate-400 font-medium flex items-center gap-1 font-mono">
          <Sparkles className="h-3.5 w-3.5 text-[#52525b]" />
          Popular searches:
        </span>
        {POPULAR_SUGGESTIONS.map((tag) => (
          <button
            key={tag}
            onClick={() => onSelectSuggestion(tag)}
            className="px-3 py-1 bg-white hover:bg-[#e4e4e7]/30 text-[#171717] border border-[#e4e4e7] rounded-full transition-colors cursor-pointer text-xs font-medium"
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
}

