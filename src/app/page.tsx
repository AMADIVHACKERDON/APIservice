"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useModals } from "@/context/ModalContext";
import { HeroSection } from "@/components/home-page/hero/HeroSection";
import { VisionMissionSection } from "@/components/home-page/vision-mission/VisionMissionSection";
import { SevenFieldsCustomerExperience } from "@/components/home-page/customer-experience/SevenFieldsCustomerExperience";
import { ACTIVE_PROJECTS, ProjectItem, ServiceItem } from "@/components/home-page/data/mock-data";
import { ProjectCard } from "@/components/home-page/projects/ProjectCard";
import { ProjectDetailModal } from "@/components/home-page/projects/ProjectDetailModal";
import { FeaturedCaseStudiesSection } from "@/components/home-page/case-studies/FeaturedCaseStudiesSection";
import { WhyChooseUsSection } from "@/components/home-page/why-choose-us/WhyChooseUsSection";
import { TestimonialsSection } from "@/components/home-page/testimonials/TestimonialsSection";
import { ConsultationCtaSection } from "@/components/home-page/consultation-cta/ConsultationCtaSection";
import {
  ArrowRight,
  Zap,
  Sparkles,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";

export default function HomePage() {
  const { openProjectModal, openConsultationModal, openSolutionFinder } = useModals();
  const [activeModalProject, setActiveModalProject] = useState<ProjectItem | null>(null);

  // Take top 3 projects for the home page showcase
  const previewProjects = ACTIVE_PROJECTS.slice(0, 3);

  return (
    <div className="space-y-16 md:space-y-24 bg-white text-[#1b4965]">
      {/* 1. About Company Foundation Hero */}
      <HeroSection
        onOpenProjectModal={() => openProjectModal(null)}
        onOpenConsultationModal={openConsultationModal}
        onOpenSolutionFinder={openSolutionFinder}
      />

      {/* 2. Placed at the Right Space: Foundation Vision, 3 Mission Pillars & Continental Reach */}
      <VisionMissionSection
        onOpenProjectModal={() => openProjectModal(null)}
        onOpenConsultationModal={openConsultationModal}
      />

      {/* 3. Interactive Customer Experience With Each of the Seven Fields */}
      <SevenFieldsCustomerExperience
        onOpenProjectModal={(service) => openProjectModal(service || null)}
        onOpenConsultationModal={openConsultationModal}
      />

      {/* 4. Strategic Engineering Bridge: Web Platforms -> IoT & Hardware Silicon */}
      <section className="container-custom">
        <div className="p-8 sm:p-12 rounded-3xl bg-white text-[#1b4965] border border-[#cae9ff] shadow-sm relative overflow-hidden">
          {/* Ambient background glows */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#cae9ff]/30 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#bee9e8]/30 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#cae9ff] border border-[#bee9e8] text-[#1b4965] text-xs font-bold">
                <Zap className="h-3.5 w-3.5 text-[#5fa8d3]" />
                <span>Strategic Engineering Transition</span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-[#1b4965] leading-tight">
                From Web Platforms to Connected IoT &amp; Hardware
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl font-normal">
                Discover our interactive 4-stage pipeline demonstrating how modern Next.js web applications evolve into sub-second MQTT telemetry brokers, zero-trust hardware security, and physical sensor silicon.
              </p>

              <div className="flex flex-wrap gap-3.5 pt-2">
                <Link
                  href="/evolution"
                  className="px-6 py-3 bg-[#1b4965] hover:bg-[#102d3e] active:bg-[#0c2331] text-white text-xs font-bold rounded-full transition-colors flex items-center gap-2 shadow-sm shadow-[#1b4965]/20"
                >
                  <span>Experience the Web → IoT Bridge</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#bee9e8]" />
                </Link>
                <Link
                  href="/projects"
                  className="px-6 py-3 bg-white hover:bg-[#cae9ff]/30 text-[#1b4965] border border-[#bee9e8] text-xs font-bold rounded-full transition-colors flex items-center gap-2"
                >
                  <span>Launch Live System Demos</span>
                </Link>
              </div>
            </div>

            {/* Visual Steps Mini-Widget */}
            <div className="lg:col-span-4 bg-[#cae9ff]/20 p-5 rounded-2xl border border-[#cae9ff] space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between text-slate-500 pb-2 border-b border-[#cae9ff]">
                <span className="text-[10px] uppercase font-bold text-[#1b4965]">Pipeline Flow</span>
                <span className="text-[11px] font-semibold text-[#62b6cb]">4 Stages</span>
              </div>
              <div className="space-y-2.5 text-[11px]">
                <div className="flex items-center gap-2.5 text-[#1b4965] bg-white p-2.5 rounded-xl border border-[#cae9ff]">
                  <span className="w-5 h-5 rounded-full bg-[#cae9ff] text-[#1b4965] flex items-center justify-center text-[10px] font-bold">1</span>
                  <span className="font-sans font-medium">Next.js Web SaaS Control Plane</span>
                </div>
                <div className="flex items-center gap-2.5 text-[#1b4965] bg-white p-2.5 rounded-xl border border-[#cae9ff]">
                  <span className="w-5 h-5 rounded-full bg-[#bee9e8] text-[#1b4965] flex items-center justify-center text-[10px] font-bold">2</span>
                  <span className="font-sans font-medium">MQTT 5.0 Telemetry Broker</span>
                </div>
                <div className="flex items-center gap-2.5 text-[#1b4965] bg-white p-2.5 rounded-xl border border-[#cae9ff]">
                  <span className="w-5 h-5 rounded-full bg-[#62b6cb]/30 text-[#1b4965] flex items-center justify-center text-[10px] font-bold">3</span>
                  <span className="font-sans font-medium">mTLS Cryptographic Handshake</span>
                </div>
                <div className="flex items-center gap-2.5 text-[#1b4965] bg-white p-2.5 rounded-xl border border-[#cae9ff]">
                  <span className="w-5 h-5 rounded-full bg-[#5fa8d3]/30 text-[#1b4965] flex items-center justify-center text-[10px] font-bold">4</span>
                  <span className="font-sans font-medium">ESP32-S3 PCB Silicon &amp; Sensors</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Active Hosted Projects Preview (Top 3 Hosted Systems) */}
      <section className="container-custom space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#bee9e8]/50 text-[#1b4965] border border-[#bee9e8] text-xs font-bold">
              <Sparkles className="h-3.5 w-3.5 text-[#5fa8d3]" />
              <span>Tested &amp; Hosted on Frontend</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[#1b4965]">
              Active Projects &amp; Hosted Systems
            </h2>
            <p className="text-base text-slate-600">
              Launch interactive demos of real web portals, sensor brokers, and hardware testbeds engineered by our foundation.
            </p>
          </div>

          <Link
            href="/projects"
            className="self-start md:self-auto text-xs font-bold text-[#1b4965] hover:text-[#5fa8d3] flex items-center gap-1.5 group"
          >
            <span>Explore All {ACTIVE_PROJECTS.length} Hosted Projects</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#5fa8d3] group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* 3 Projects Preview Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {previewProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpenDetails={(p) => setActiveModalProject(p)}
            />
          ))}
        </div>
      </section>

      {/* 6. Featured Case Studies */}
      <FeaturedCaseStudiesSection
        onStartSimilarProject={() => openProjectModal(null)}
      />

      {/* 7. Why Choose Us Trust Pillars */}
      <WhyChooseUsSection />

      {/* 8. Client & Partner Testimonials */}
      <TestimonialsSection />

      {/* 9. Closing Consultation CTA */}
      <ConsultationCtaSection
        onOpenProjectModal={() => openProjectModal(null)}
      />

      {/* Interactive Project Detail Modal for the Home Page */}
      <ProjectDetailModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </div>
  );
}
