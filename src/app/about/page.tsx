"use client";

import React from "react";
import Link from "next/link";
import { Cpu, ArrowRight, Calendar } from "lucide-react";
import { VisionMissionSection } from "@/components/home-page/vision-mission/VisionMissionSection";
import { SevenFieldsCustomerExperience } from "@/components/home-page/customer-experience/SevenFieldsCustomerExperience";
import { WhyChooseUsSection } from "@/components/home-page/why-choose-us/WhyChooseUsSection";
import { useModals } from "@/context/ModalContext";

export default function AboutPage() {
  const { openProjectModal, openConsultationModal } = useModals();

  return (
    <div className="py-12 md:py-16 space-y-16 bg-white text-[#171717]">
      {/* Page Hero Header */}
      <div className="container-custom">
        <div className="max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#e4e4e7] text-[#171717] border border-[#d4d4d8] text-xs font-bold font-mono">
            <Cpu className="h-3.5 w-3.5 text-[#52525b]" />
            <span>About The NextTechGen Foundation</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#171717] leading-tight">
            Bridging Software, Silicon &amp;{" "}
            <span className="text-[#52525b]">Global Technology Fields</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            The NextTechGen Foundation is an engineering organization dedicated to unifying technology across seven core disciplines and seven continents. Explore our foundational vision, operational mission, and hands-on customer experience.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={() => openProjectModal(null)}
              className="px-7 py-3 bg-[#171717] hover:bg-[#0a0a0a] text-white text-xs font-bold rounded-full shadow-md shadow-[#171717]/20 transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>Collaborate With Us</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#d4d4d8]" />
            </button>
            <button
              onClick={openConsultationModal}
              className="px-7 py-3 bg-white hover:bg-[#e4e4e7]/30 text-[#171717] border border-[#d4d4d8] text-xs font-bold rounded-full transition-all flex items-center gap-2 cursor-pointer"
            >
              <Calendar className="h-3.5 w-3.5 text-[#52525b]" />
              <span>Book Technical Consultation</span>
            </button>
          </div>
        </div>
      </div>

      {/* Vision & Mission Section */}
      <VisionMissionSection
        onOpenProjectModal={() => openProjectModal(null)}
        onOpenConsultationModal={openConsultationModal}
      />

      {/* Interactive Customer Experience with Each of the 7 Fields */}
      <SevenFieldsCustomerExperience
        onOpenProjectModal={(service) => openProjectModal(service || null)}
        onOpenConsultationModal={openConsultationModal}
      />

      {/* Why Choose Us Pillars */}
      <WhyChooseUsSection />
    </div>
  );
}
