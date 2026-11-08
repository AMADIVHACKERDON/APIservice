"use client";

import React from "react";
import { InsightItem } from "../data/mock-data";
import { ArrowRight, Calendar, Clock } from "lucide-react";

interface InsightCardProps {
  insight: InsightItem;
  onReadArticle: (item: InsightItem) => void;
}

export function InsightCard({ insight, onReadArticle }: InsightCardProps) {
  return (
    <div className="bg-white rounded-3xl border border-[#cae9ff] hover:border-[#62b6cb] p-6 sm:p-7 flex flex-col justify-between card-hover shadow-xs group">
      <div>
        {/* Category & Read Time */}
        <div className="flex items-center justify-between text-xs mb-3.5">
          <span className="font-bold uppercase tracking-wider text-[#1b4965] bg-[#cae9ff]/70 px-2.5 py-0.5 rounded-full border border-[#bee9e8]">
            {insight.category}
          </span>
          <span className="flex items-center gap-1 text-slate-400 font-medium font-mono text-[11px]">
            <Clock className="h-3 w-3" />
            {insight.read_time}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-lg sm:text-xl font-bold text-[#1b4965] mb-2.5 tracking-tight leading-snug group-hover:text-[#5fa8d3] transition-colors">
          {insight.title}
        </h3>

        {/* Excerpt */}
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5 line-clamp-3">
          {insight.excerpt}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {insight.tags.map((t, idx) => (
            <span
              key={idx}
              className="text-[11px] font-semibold bg-[#cae9ff]/30 text-[#1b4965] border border-[#bee9e8]/50 px-2.5 py-0.5 rounded-md"
            >
              #{t}
            </span>
          ))}
        </div>
      </div>

      {/* Author & Footer Action */}
      <div className="pt-4 border-t border-[#cae9ff]/60 flex items-center justify-between">
        <div className="text-xs">
          <p className="font-bold text-[#1b4965]">{insight.author.name}</p>
          <div className="flex items-center gap-1.5 text-slate-400 text-[11px]">
            <Calendar className="h-3 w-3" />
            <span>{insight.published_at}</span>
          </div>
        </div>

        <button
          onClick={() => onReadArticle(insight)}
          className="text-xs font-bold text-[#1b4965] hover:text-[#5fa8d3] flex items-center gap-1 cursor-pointer"
        >
          <span>Read Brief</span>
          <ArrowRight className="h-3.5 w-3.5 text-[#5fa8d3] group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
}
