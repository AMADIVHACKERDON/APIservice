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
      <section className="py-20 md:py-24 bg-white border-t border-slate-200/80">
        <div className="container-custom">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-50/80 via-white to-sky-50/70 text-slate-900 p-8 sm:p-14 lg:p-20 shadow-md border border-blue-100">
            {/* Subtle background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-blue-200/30 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
              {/* Badge */}
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-100 text-blue-700 border border-blue-200 text-xs font-semibold">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Ready to Execute</span>
              </div>

              {/* Headline */}
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
                Let&apos;s Build the Right Solution for Your Business.
              </h2>

              {/* Supporting copy */}
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
                Whether you need a dedicated development team, an architecture audit, or an automated workflow pipeline, we are ready to turn your project brief into production code.
              </p>

              {/* Benefits list */}
              <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 pt-2 text-xs text-slate-600">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-blue-600" />
                  No commitment required to scope
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-blue-600" />
                  Direct senior engineer consultation
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-blue-600" />
                  Transparent milestone pricing
                </span>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <button
                  onClick={onOpenProjectModal}
                  className="w-full sm:w-auto px-7 py-3.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold text-sm rounded-xl shadow-sm shadow-blue-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  onClick={() => setConsultModalOpen(true)}
                  className="w-full sm:w-auto px-7 py-3.5 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-sm rounded-xl border border-slate-300 shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Calendar className="h-4 w-4 text-slate-500" />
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

