"use client";

import React from "react";
import { InsightsSection } from "@/components/home-page/insights/InsightsSection";
import { BookOpen, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function InsightsPage() {
  return (
    <div className="py-12 md:py-16 space-y-8 bg-white text-[#1b4965]">
      <div className="container-custom">
        {/* Page Hero Header */}
        <div className="max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#cae9ff] text-[#1b4965] border border-[#bee9e8] text-xs font-bold font-mono">
            <BookOpen className="h-3.5 w-3.5 text-[#5fa8d3]" />
            <span>Research &amp; Engineering Publications</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#1b4965] leading-tight">
            Engineering Insights &amp;{" "}
            <span className="text-[#5fa8d3]">Technical Briefs</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            Read architectural breakdowns, benchmark studies, and security whitepapers written by the engineers and architects of The NextTechGen Foundation.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/evolution"
              className="inline-flex items-center gap-2 text-xs font-bold text-[#1b4965] hover:text-[#5fa8d3] bg-[#cae9ff]/50 px-5 py-2.5 rounded-full border border-[#bee9e8] transition-colors"
            >
              <span>Featured: Bridging Web to IoT</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#5fa8d3]" />
            </Link>
            <Link
              href="/fields"
              className="inline-flex items-center gap-2 text-xs font-bold text-[#1b4965] hover:text-[#5fa8d3] bg-white px-5 py-2.5 rounded-full border border-[#cae9ff] hover:border-[#62b6cb] transition-colors"
            >
              <span>Explore 7 Core Disciplines</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#5fa8d3]" />
            </Link>
          </div>
        </div>
      </div>

      {/* Insights Section */}
      <InsightsSection />
    </div>
  );
}
