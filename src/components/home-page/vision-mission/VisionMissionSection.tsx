"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Compass,
  Layers,
  Globe,
  Users,
  Target,
  Sparkles,
  ArrowRight,
  UserCheck,
  Calendar,
  CheckCircle2,
  Cpu,
  ShieldCheck,
  Wifi,
  Bot,
  BarChart3,
  Flame,
} from "lucide-react";
import { FOUNDATION_IDENTITY } from "@/components/home-page/data/mock-data";

interface VisionMissionSectionProps {
  onOpenProjectModal: () => void;
  onOpenConsultationModal: () => void;
}

export function VisionMissionSection({
  onOpenProjectModal,
  onOpenConsultationModal,
}: VisionMissionSectionProps) {
  const { vision, mission, founder } = FOUNDATION_IDENTITY;

  const continentBridges = [
    { continent: "South America", field: "Web Development", icon: Globe, highlight: "Fintech & SaaS Platforms" },
    { continent: "Australia", field: "Cybersecurity", icon: ShieldCheck, highlight: "Zero-Trust & ACSC Essential 8" },
    { continent: "Asia", field: "IoT", icon: Wifi, highlight: "Smart Factory & MQTT Telemetry" },
    { continent: "Africa", field: "Robotics", icon: Bot, highlight: "ROS 2 Autonomous Rovers" },
    { continent: "Antarctica", field: "Machine Learning", icon: BarChart3, highlight: "Sub-Zero Time-Series Telemetry" },
    { continent: "Europe", field: "Artificial Intelligence", icon: Sparkles, highlight: "EU AI Act Guardrails & Multi-Agent" },
    { continent: "North America", field: "Embedded Hardware", icon: Layers, highlight: "Silicon PCB & Microcontrollers" },
  ];

  return (
    <section id="vision-mission" className="container-custom space-y-16">
      {/* 1. Section Eyebrow & Title */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#e4e4e7] text-[#171717] border border-[#d4d4d8] text-xs font-bold font-mono uppercase tracking-wider">
          <Compass className="h-3.5 w-3.5 text-[#52525b]" />
          <span>Foundation Purpose &amp; Strategic Compass</span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#171717] leading-[1.08]">
          Vision, Mission &amp; Global Reach
        </h2>
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
          The NextTechGen Foundation is built on an uncompromising mandate: uniting disjointed technology ecosystems across seven continents into one cohesive, accessible foundation.
        </p>
      </div>

      {/* 2. THE VISION OF THE NEXTTECHGEN FOUNDATION (Hero Banner Card) */}
      <div className="relative rounded-3xl bg-gradient-to-br from-[#171717] via-[#0a0a0a] to-[#000000] text-white p-8 sm:p-12 lg:p-14 overflow-hidden shadow-xl shadow-[#171717]/15 border border-[#71717a]/30">
        {/* Ambient atmospheric lighting */}
        <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#52525b]/25 via-[#71717a]/10 to-transparent rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#e4e4e7]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl space-y-8">
          {/* Header Row */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#52525b]/20 border border-[#d4d4d8]/30 text-[#d4d4d8] text-xs font-mono font-bold tracking-widest uppercase">
              <Target className="h-3.5 w-3.5 text-[#52525b]" />
              <span>{vision.title}</span>
            </div>
            <span className="text-xs font-mono text-[#e4e4e7]/70 tracking-wider">
              EST. GLOBAL DIRECTIVE
            </span>
          </div>

          {/* Vision Statement Quote */}
          <div className="space-y-4">
            <blockquote className="text-2xl sm:text-3xl lg:text-4xl font-black leading-tight text-white tracking-tight">
              &ldquo;{vision.statement}&rdquo;
            </blockquote>
          </div>

          {/* Key Strategic Impact Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-4 border-t border-[#71717a]/20">
            {vision.keyThemes.map((theme, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2.5 p-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm"
              >
                <div className="w-2 h-2 rounded-full bg-[#52525b] shrink-0" />
                <span className="text-xs font-semibold text-[#e4e4e7]">{theme}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. THE 3 MISSION PILLARS */}
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#71717a]">
              Executing The Mandate
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-[#171717] tracking-tight">
              {mission.title}
            </h3>
            <p className="text-sm text-slate-600 max-w-xl">
              Our mission is structured around three core operational commitments that guide every project, partnership, and engineer we develop.
            </p>
          </div>
        </div>

        {/* 3 Mission Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {mission.pillars.map((pillar) => {
            const isFirst = pillar.id === "foundational-integration";
            const isSecond = pillar.id === "continental-network";

            const IconComponent = isFirst ? Layers : isSecond ? Globe : Users;

            return (
              <div
                key={pillar.id}
                className="bg-white rounded-3xl border border-[#e4e4e7] hover:border-[#71717a] p-7 sm:p-8 flex flex-col justify-between space-y-6 shadow-xs hover:shadow-xl hover:shadow-[#171717]/8 transition-all duration-300 relative group overflow-hidden"
              >
                {/* Subtle hover gradient wash */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#e4e4e7]/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                <div className="relative z-10 space-y-5">
                  {/* Top Bar: Number & Icon */}
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-[#52525b] bg-[#e4e4e7]/60 px-3 py-1 rounded-full border border-[#d4d4d8]">
                      PILLAR {pillar.number}
                    </span>
                    <div className="w-12 h-12 rounded-2xl bg-[#e4e4e7]/50 border border-[#d4d4d8] text-[#171717] flex items-center justify-center group-hover:scale-105 group-hover:bg-[#171717] group-hover:text-white transition-all shadow-2xs">
                      <IconComponent className="h-6 w-6" />
                    </div>
                  </div>

                  {/* Title */}
                  <h4 className="text-xl font-bold text-[#171717] leading-snug group-hover:text-[#52525b] transition-colors">
                    {pillar.title}
                  </h4>

                  {/* Exact Mission Quote */}
                  <div className="p-4 rounded-2xl bg-[#e4e4e7]/20 border border-[#d4d4d8]/80 space-y-1.5">
                    <span className="text-[10px] font-mono uppercase tracking-wider font-bold text-[#71717a] block">
                      Core Mission Directive
                    </span>
                    <p className="text-xs sm:text-sm font-semibold text-[#171717] italic leading-relaxed">
                      &ldquo;{pillar.statement}&rdquo;
                    </p>
                  </div>

                  {/* Context & Explanation */}
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    {pillar.description}
                  </p>
                </div>

                {/* Footer Check Indicator */}
                <div className="relative z-10 pt-4 border-t border-[#e4e4e7]/70 flex items-center justify-between text-xs font-bold text-[#171717]">
                  <span className="inline-flex items-center gap-1.5 text-[#71717a]">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#5fa8d3]" />
                    <span>Active Foundation Standard</span>
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">Verified</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. FOUNDER LEADERSHIP & CONTINENTAL NETWORK SPOTLIGHT */}
      <div className="bg-white rounded-3xl border border-[#e4e4e7] p-8 sm:p-12 shadow-xs grid lg:grid-cols-12 gap-10 items-center">
        {/* Left Column: Origin Story & Leadership */}
        <div className="lg:col-span-7 space-y-5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#d4d4d8]/50 text-[#171717] border border-[#d4d4d8] text-xs font-bold">
            <Cpu className="h-3.5 w-3.5 text-[#52525b]" />
            <span>Architectural Leadership &amp; Origins</span>
          </div>

          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#171717] tracking-tight leading-tight">
            Bridging Software to Silicon Worldwide
          </h3>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {founder.bio}
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Our mission translates directly into how we operate across seven continents: bringing top-tier design and engineering skills to bridge each discipline, building high-capacity human capital, and giving businesses sovereign control over their technical destiny.
          </p>

          {/* Quick Stats Banner */}
          <div className="grid grid-cols-3 gap-3 pt-2">
            <div className="p-3.5 rounded-2xl bg-[#e4e4e7]/30 border border-[#d4d4d8]">
              <span className="text-xl sm:text-2xl font-black text-[#171717] block leading-none">
                7
              </span>
              <span className="text-[11px] font-semibold text-slate-600 mt-1 block">
                Disciplines Integrated
              </span>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#e4e4e7]/30 border border-[#d4d4d8]">
              <span className="text-xl sm:text-2xl font-black text-[#171717] block leading-none">
                7
              </span>
              <span className="text-[11px] font-semibold text-slate-600 mt-1 block">
                Continents Reached
              </span>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#e4e4e7]/30 border border-[#d4d4d8]">
              <span className="text-xl sm:text-2xl font-black text-[#171717] block leading-none">
                100%
              </span>
              <span className="text-[11px] font-semibold text-slate-600 mt-1 block">
                In-House Engineers
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={() => onOpenProjectModal()}
              className="px-6 py-3 bg-[#171717] hover:bg-[#0a0a0a] active:bg-[#000000] text-white text-xs font-bold rounded-full shadow-md shadow-[#171717]/20 transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>Collaborate With Us</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#d4d4d8]" />
            </button>
            <button
              onClick={onOpenConsultationModal}
              className="px-6 py-3 bg-white hover:bg-[#e4e4e7]/30 text-[#171717] border border-[#d4d4d8] text-xs font-bold rounded-full transition-all flex items-center gap-2 cursor-pointer"
            >
              <Calendar className="h-3.5 w-3.5 text-[#52525b]" />
              <span>Book Technical Consultation</span>
            </button>
          </div>
        </div>

        {/* Right Column: Founder Portrait Card */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div
            tabIndex={0}
            className="group relative w-full max-w-xs sm:max-w-sm aspect-[4/5] rounded-3xl overflow-hidden border border-[#e4e4e7] shadow-md bg-slate-100 focus:outline-none focus:ring-2 focus:ring-[#52525b] cursor-pointer"
          >
            {/* Profile Image */}
            <Image
              src={founder.image}
              alt={`${founder.name} - ${founder.role}`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
              className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
              priority
            />

            {/* Hover Dark Overlay with Details */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/95 via-[#171717]/80 to-[#171717]/40 opacity-0 group-hover:opacity-100 group-focus:opacity-100 transition-all duration-300 p-6 flex flex-col justify-end text-center items-center backdrop-blur-[2px]">
              <div className="transform translate-y-3 group-hover:translate-y-0 group-focus:translate-y-0 transition-transform duration-300 ease-out space-y-3 w-full">
                <div>
                  <h4 className="text-lg font-bold text-white tracking-tight">{founder.name}</h4>
                  <p className="text-xs text-[#d4d4d8] font-semibold mt-0.5">{founder.role}</p>
                  <span className="inline-flex items-center gap-1 text-[10px] text-[#d4d4d8] bg-[#0a0a0a]/80 px-2.5 py-0.5 rounded-full border border-[#71717a]/40 mt-2">
                    <UserCheck className="h-3 w-3" />
                    NextTechGen Foundation
                  </span>
                </div>

                <p className="text-xs text-[#e4e4e7] italic leading-relaxed pt-2 border-t border-[#71717a]/30">
                  &ldquo;{founder.quote}&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 5. SEVEN CONTINENTS CROSS-CONTINENTAL BRIDGES (Visual Fulfillment of Mission Pillar #2) */}
      <div className="p-8 sm:p-10 rounded-3xl bg-[#e4e4e7]/20 border border-[#e4e4e7] space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[10px] font-mono uppercase font-bold tracking-widest text-[#71717a]">
              Fulfilling Mission Pillar #2
            </span>
            <h4 className="text-xl sm:text-2xl font-black text-[#171717] tracking-tight">
              Cross-Continental Engineering Hubs
            </h4>
            <p className="text-xs sm:text-sm text-slate-600">
              Each technology field is strategically anchored to meet regional industry priorities across seven continents.
            </p>
          </div>
          <Link
            href="/fields"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#171717] hover:text-[#52525b] transition-colors"
          >
            <span>Explore 7 Disciplines Catalog</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-3">
          {continentBridges.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white p-4 rounded-2xl border border-[#d4d4d8] space-y-2 flex flex-col justify-between hover:border-[#71717a] transition-colors"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold text-[#52525b]">
                      0{idx + 1}
                    </span>
                    <Icon className="h-4 w-4 text-[#171717]" />
                  </div>
                  <h5 className="text-xs font-bold text-[#171717] leading-tight">
                    {item.continent}
                  </h5>
                  <p className="text-[11px] font-semibold text-[#71717a] leading-tight">
                    {item.field}
                  </p>
                </div>
                <p className="text-[10px] text-slate-500 leading-tight pt-1 border-t border-[#e4e4e7]/50">
                  {item.highlight}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
