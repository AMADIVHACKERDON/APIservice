"use client";

import React, { useState } from "react";
import { INSIGHTS_DATA, InsightItem } from "../data/mock-data";
import { InsightCard } from "./InsightCard";
import { BookOpen, X, Calendar, Clock, User, ArrowRight } from "lucide-react";

export function InsightsSection() {
  const [activeArticle, setActiveArticle] = useState<InsightItem | null>(null);

  return (
    <>
      <section id="insights" className="py-20 md:py-24 bg-[#cae9ff]/15 border-t border-[#cae9ff]">
        <div className="container-custom space-y-12">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-4 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#cae9ff] text-[#1b4965] border border-[#bee9e8] text-xs font-bold font-mono">
                <BookOpen className="h-3.5 w-3.5 text-[#5fa8d3]" />
                <span>Knowledge Base &amp; Insights</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[#1b4965]">
                Engineering Insights &amp; Architecture Guides
              </h2>
              <p className="text-base text-slate-600">
                Practical perspectives on artificial intelligence, cloud architectures, and modern product engineering.
              </p>
            </div>
          </div>

          {/* Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INSIGHTS_DATA.map((article) => (
              <InsightCard
                key={article.id}
                insight={article}
                onReadArticle={(item) => setActiveArticle(item)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Article Viewer Modal */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div
            className="fixed inset-0 bg-[#1b4965]/60 backdrop-blur-xs transition-opacity"
            onClick={() => setActiveArticle(null)}
          />
          <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-[#cae9ff] overflow-hidden z-10 max-h-[88vh] flex flex-col">
            <div className="p-6 bg-[#cae9ff]/20 border-b border-[#cae9ff] flex items-start justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#62b6cb]">
                  {activeArticle.category}
                </span>
                <h3 className="text-xl font-bold tracking-tight text-[#1b4965] mt-1">
                  {activeArticle.title}
                </h3>
              </div>
              <button
                onClick={() => setActiveArticle(null)}
                className="p-1.5 text-slate-400 hover:text-[#1b4965] hover:bg-white rounded-lg transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
              <div className="flex items-center gap-4 text-xs text-slate-400 pb-3 border-b border-[#cae9ff]/50">
                <span className="flex items-center gap-1">
                  <User className="h-3.5 w-3.5 text-[#5fa8d3]" />
                  {activeArticle.author.name} ({activeArticle.author.role})
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" />
                  {activeArticle.published_at}
                </span>
                <span className="flex items-center gap-1 font-mono">
                  <Clock className="h-3.5 w-3.5" />
                  {activeArticle.read_time}
                </span>
              </div>

              <div className="p-4 bg-[#cae9ff]/20 border-l-4 border-[#5fa8d3] rounded-r-xl italic text-slate-700">
                &quot;{activeArticle.excerpt}&quot;
              </div>

              <p>
                In production environments across The NextTechGen Foundation, we constantly balance developer velocity with reliability, auditability, and edge latency constraints.
              </p>
              <p>
                Whether designing high-volume event ingestion pipelines or building sub-second MQTT brokers for remote field rovers, deterministic engineering standards ensure that systems remain maintainable over decades rather than months.
              </p>

              <div className="pt-2 flex flex-wrap gap-1.5">
                {activeArticle.tags.map((t, idx) => (
                  <span
                    key={idx}
                    className="text-[11px] font-semibold bg-[#cae9ff]/40 text-[#1b4965] border border-[#bee9e8] px-2.5 py-0.5 rounded-full"
                  >
                    #{t}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-4 bg-slate-50 border-t border-[#cae9ff] flex items-center justify-end">
              <button
                onClick={() => setActiveArticle(null)}
                className="px-5 py-2 bg-[#1b4965] hover:bg-[#102d3e] text-white text-xs font-bold rounded-full transition-colors cursor-pointer"
              >
                Close Article
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
