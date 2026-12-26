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
      <section className="py-20 md:py-24 bg-white border-t border-[#e4e4e7]">
        <div className="container-custom">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#e4e4e7]/50 via-white to-[#d4d4d8]/30 text-[#171717] p-8 sm:p-14 lg:p-20 shadow-md shadow-[#171717]/5 border border-[#e4e4e7]">
            {/* Subtle background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#d4d4d8]/40 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
              {/* Badge */}
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#e4e4e7] text-[#171717] border border-[#d4d4d8] text-xs font-bold">
                <Sparkles className="h-3.5 w-3.5 text-[#5fa8d3]" />
                <span>Ready to Execute</span>
              </div>

              {/* Headline */}
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#171717] leading-tight">
                Let&apos;s Build the Right Solution for Your Business.
              </h2>

              {/* Supporting copy */}
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
                Whether you need a dedicated development team, an architecture audit, or an automated workflow pipeline, we are ready to turn your project brief into production code.
              </p>

              {/* Benefits list */}
              <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 pt-2 text-xs font-medium text-slate-600">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#52525b]" />
                  No commitment required to scope
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#52525b]" />
                  Direct senior engineer consultation
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#52525b]" />
                  Transparent milestone pricing
                </span>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <button
                  onClick={onOpenProjectModal}
                  className="w-full sm:w-auto px-8 py-3.5 bg-[#171717] hover:bg-[#0a0a0a] active:bg-[#000000] text-white font-semibold text-sm rounded-full shadow-md shadow-[#171717]/20 hover:shadow-lg hover:shadow-[#171717]/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="h-4 w-4 text-[#d4d4d8]" />
                </button>

                <button
                  onClick={() => setConsultModalOpen(true)}
                  className="w-full sm:w-auto px-8 py-3.5 bg-white hover:bg-[#e4e4e7]/30 text-[#171717] font-semibold text-sm rounded-full border border-[#d4d4d8] hover:border-[#71717a] shadow-2xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Calendar className="h-4 w-4 text-[#52525b]" />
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
