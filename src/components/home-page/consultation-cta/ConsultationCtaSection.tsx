"use client";

import React, { useState } from "react";
import { BookConsultationModal } from "./BookConsultationModal";
import { ArrowRight, Calendar, Sparkles, CheckCircle2 } from "lucide-react";

interface ConsultationCtaSectionProps {
  onOpenProjectModal: () => void;
}

export function ConsultationCtaSection({
  onOpenProjectModal,
}: ConsultationCtaSectionProps) {
  const [consultModalOpen, setConsultModalOpen] = useState(false);

  return (
    <>
      <section className="py-20 md:py-24 bg-white border-t border-[#cae9ff]">
        <div className="container-custom">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#cae9ff]/50 via-white to-[#bee9e8]/30 text-[#1b4965] p-8 sm:p-14 lg:p-20 shadow-md shadow-[#1b4965]/5 border border-[#cae9ff]">
            {/* Subtle background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#bee9e8]/40 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
              {/* Badge */}
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#cae9ff] text-[#1b4965] border border-[#bee9e8] text-xs font-bold">
                <Sparkles className="h-3.5 w-3.5 text-[#5fa8d3]" />
                <span>Ready to Execute</span>
              </div>

              {/* Headline */}
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#1b4965] leading-tight">
                Let&apos;s Build the Right Solution for Your Business.
              </h2>

              {/* Supporting copy */}
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
                Whether you need a dedicated development team, an architecture audit, or an automated workflow pipeline, we are ready to turn your project brief into production code.
              </p>

              {/* Benefits list */}
              <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 pt-2 text-xs font-medium text-slate-600">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#5fa8d3]" />
                  No commitment required to scope
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#5fa8d3]" />
                  Direct senior engineer consultation
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#5fa8d3]" />
                  Transparent milestone pricing
                </span>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <button
                  onClick={onOpenProjectModal}
                  className="w-full sm:w-auto px-8 py-3.5 bg-[#1b4965] hover:bg-[#102d3e] active:bg-[#0c2331] text-white font-semibold text-sm rounded-full shadow-md shadow-[#1b4965]/20 hover:shadow-lg hover:shadow-[#1b4965]/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="h-4 w-4 text-[#bee9e8]" />
                </button>

                <button
                  onClick={() => setConsultModalOpen(true)}
                  className="w-full sm:w-auto px-8 py-3.5 bg-white hover:bg-[#cae9ff]/30 text-[#1b4965] font-semibold text-sm rounded-full border border-[#bee9e8] hover:border-[#62b6cb] shadow-2xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Calendar className="h-4 w-4 text-[#5fa8d3]" />
                  <span>Book a Consultation</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Modal */}
      <BookConsultationModal
        isOpen={consultModalOpen}
        onClose={() => setConsultModalOpen(false)}
      />
    </>
  );
}
