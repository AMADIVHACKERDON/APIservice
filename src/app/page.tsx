"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useModals } from "@/context/ModalContext";
import { HeroSection } from "@/components/home-page/hero/HeroSection";
import { CORE_FIELDS, ACTIVE_PROJECTS, ProjectItem } from "@/components/home-page/data/mock-data";
import { ProjectCard } from "@/components/home-page/projects/ProjectCard";
import { ProjectDetailModal } from "@/components/home-page/projects/ProjectDetailModal";
import { FeaturedCaseStudiesSection } from "@/components/home-page/case-studies/FeaturedCaseStudiesSection";
import { WhyChooseUsSection } from "@/components/home-page/why-choose-us/WhyChooseUsSection";
import { TestimonialsSection } from "@/components/home-page/testimonials/TestimonialsSection";
import { ConsultationCtaSection } from "@/components/home-page/consultation-cta/ConsultationCtaSection";
import { IconHelper } from "@/components/home-page/ui/IconHelper";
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

  // Curated, high-impact technical highlight tags for each discipline (replaces the cramped, truncated boxes)
  const disciplineHighlights: Record<string, { badge: string; tags: string[]; summary: string }> = {
    "web-development": {
      badge: "Cloud SaaS & Platforms",
      tags: ["Next.js 15", "High-Throughput APIs", "Offline-First Mobile"],
      summary: "Modern reactive web applications, mission-critical SaaS architectures, and high-concurrency API integrations.",
    },
    "cybersecurity": {
      badge: "Zero-Trust & Compliance",
      tags: ["mTLS 1.3", "Zero-Trust IAM", "SOC 2 & Essential Eight"],
      summary: "Cryptographic defense in depth, automated penetration audits, and hardware-enforced token authentication.",
    },
    "iot": {
      badge: "Industrial Telemetry & Edge",
      tags: ["MQTT 5.0 Broker", "Sub-second Telemetry", "Edge Gateways"],
      summary: "Real-time telemetry pipelines linking thousands of remote sensor nodes with sub-second cloud ingestion.",
    },
    "robotics": {
      badge: "Autonomous Field Systems",
      tags: ["ROS 2 Navigation", "Autonomous SLAM", "Web Tele-operation"],
      summary: "Rugged autonomous mobility, obstacle avoidance algorithms, and real-time browser tele-operation consoles.",
    },
    "ml": {
      badge: "Predictive Analytics",
      tags: ["Time-Series Telemetry", "Acoustic Anomaly", "Predictive Wear"],
      summary: "High-frequency telemetry feature engineering, edge sensor inferencing, and predictive maintenance models.",
    },
    "ai": {
      badge: "Autonomous Agents & RAG",
      tags: ["EU AI Act Guardrails", "Cooperating Agents", "Deterministic RAG"],
      summary: "Enterprise generative agent swarms, verifiable knowledge retrieval pipelines, and sovereign privacy standards.",
    },
    "hardware": {
      badge: "Silicon PCB & Firmware",
      tags: ["ESP32-S3 Dual-Core", "Multi-Layer PCB", "Root-of-Trust"],
      summary: "Bare-metal FreeRTOS firmware, custom PCB fabrication, and tamper-resistant cryptographic security silicon.",
    },
  };

  return (
    <div className="space-y-16 md:space-y-24 bg-white text-[#1b4965]">
      {/* 1. Hero Section */}
      <HeroSection
        onOpenProjectModal={() => openProjectModal(null)}
        onOpenConsultationModal={openConsultationModal}
        onOpenSolutionFinder={openSolutionFinder}
      />

      {/* 2. Services / Disciplines Section (Enhanced representation of Image 1) */}
      <section className="container-custom space-y-12">
        {/* Section Header: 2 Columns */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#cae9ff] text-[#1b4965] border border-[#bee9e8] text-xs font-bold font-mono uppercase tracking-wider">
            <span>✦</span>
            <span>SERVICES &amp; DISCIPLINES</span>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#1b4965] leading-[1.08]">
                Seven core disciplines.
                <br />
                One dedicated foundation team.
              </h2>
            </div>
            <div className="lg:col-span-5 space-y-4">
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
                From scalable cloud SaaS platforms to low-latency MQTT telemetry brokers and bare-metal microcontroller silicon, our in-house engineering team handles the whole stack. When you collaborate with us, you work directly with the architects writing the code and testing the hardware.
              </p>
              <div>
                <Link
                  href="/fields"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1b4965] hover:text-[#5fa8d3] transition-colors group"
                >
                  <span>Explore full 7 disciplines catalog</span>
                  <ArrowRight className="h-4 w-4 text-[#5fa8d3] group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* 7 Disciplines Cards Grid - Represented with spacious, high-tech cards & clean technical tags */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {CORE_FIELDS.map((field, idx) => {
            const numStr = String(idx + 1).padStart(2, "0");
            const highlights = disciplineHighlights[field.id] || {
              badge: field.category,
              tags: ["Production Architecture", "Verified Standards"],
              summary: field.tagline,
            };

            return (
              <Link
                key={field.id}
                href={`/fields?category=${encodeURIComponent(field.category)}`}
                className="bg-white rounded-3xl border border-[#cae9ff] hover:border-[#62b6cb] p-6 sm:p-7 flex flex-col justify-between space-y-6 hover:shadow-xl hover:shadow-[#1b4965]/8 transition-all duration-300 group relative overflow-hidden"
              >
                {/* Subtle hover gradient wash */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#cae9ff]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                <div className="relative z-10 space-y-5">
                  {/* Top Row: Number & Strategic Badge */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono font-bold text-[#5fa8d3] bg-[#cae9ff]/60 px-2.5 py-1 rounded-full border border-[#bee9e8]">
                      {numStr}
                    </span>
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#bee9e8]/60 text-[#1b4965] border border-[#bee9e8]">
                      {highlights.badge}
                    </span>
                  </div>

                  {/* Icon & Title */}
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-[#cae9ff]/60 border border-[#bee9e8] text-[#1b4965] flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:bg-[#1b4965] group-hover:text-white transition-all shadow-2xs">
                      <IconHelper name={field.iconName} className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-[#1b4965] group-hover:text-[#5fa8d3] transition-colors leading-tight">
                        {field.name}
                      </h3>
                      <span className="text-[11px] font-semibold text-[#62b6cb]">
                        {field.subDisciplines.length} Modules Available
                      </span>
                    </div>
                  </div>

                  {/* Clean, Readable Summary (No ugly truncated gray box) */}
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    {highlights.summary}
                  </p>

                  {/* 3 Technical Capability Chips */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {highlights.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[11px] font-semibold bg-[#cae9ff]/40 text-[#1b4965] border border-[#bee9e8]/80 px-2.5 py-1 rounded-lg"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Action */}
                <div className="relative z-10 pt-4 border-t border-[#cae9ff]/70 flex items-center justify-between text-xs font-bold text-[#1b4965] group-hover:text-[#5fa8d3] transition-colors">
                  <span>Explore Capabilities</span>
                  <ChevronRight className="h-4 w-4 text-[#5fa8d3] group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}

          {/* 8th Card: Multi-Discipline Project (Rich Deep Navy Card matching new palette) */}
          <div className="bg-[#1b4965] rounded-3xl border border-[#62b6cb]/50 p-6 sm:p-7 flex flex-col justify-between space-y-6 shadow-md shadow-[#1b4965]/15 text-white relative overflow-hidden">
            {/* Subtle glow circle */}
            <div className="absolute top-0 right-0 w-36 h-36 bg-[#62b6cb]/20 rounded-full blur-2xl pointer-events-none" />

            <div className="relative z-10 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#5fa8d3] text-[#1b4965] flex items-center justify-center shadow-xs">
                <Sparkles className="h-6 w-6 text-[#1b4965]" />
              </div>
              <div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#bee9e8] font-bold block mb-1">
                  Custom Architecture
                </span>
                <h3 className="text-xl font-black text-white leading-tight">
                  Multi-Discipline Project?
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#cae9ff] leading-relaxed">
                Need Web Platforms + Connected IoT + Bare-Metal Silicon + Autonomous AI combined into one unified system? We architect cross-field roadmaps tailored to your brief.
              </p>
            </div>

            <button
              onClick={() => openProjectModal(null)}
              className="relative z-10 py-3.5 px-5 bg-[#5fa8d3] hover:bg-[#62b6cb] active:bg-[#bee9e8] text-[#1b4965] text-xs font-black rounded-full transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-black/10"
            >
              <span>Start Multi-Discipline Brief</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 3. The Web Development -> IoT Strategic Bridge Spotlight */}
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

      {/* 4. Active Hosted Projects Preview (Top 3) */}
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

      {/* 5. Featured Case Studies */}
      <FeaturedCaseStudiesSection
        onStartSimilarProject={() => openProjectModal(null)}
      />

      {/* 6. Why Choose Us Trust Pillars */}
      <WhyChooseUsSection />

      {/* 7. Client & Partner Testimonials */}
      <TestimonialsSection />

      {/* 8. Closing Consultation CTA */}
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
