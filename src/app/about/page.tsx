"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Cpu, Globe, ShieldCheck, Wifi, Bot, BarChart3, Layers, Sparkles, ArrowRight, UserCheck, Calendar } from "lucide-react";
import { WhyChooseUsSection } from "@/components/home-page/why-choose-us/WhyChooseUsSection";
import { useModals } from "@/context/ModalContext";

export default function AboutPage() {
  const { openProjectModal, openConsultationModal } = useModals();

  return (
    <div className="py-12 md:py-16 space-y-16">
      <div className="container-custom">
        {/* Page Hero Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100/70 text-blue-700 text-xs font-semibold">
            <Cpu className="h-3.5 w-3.5" />
            <span>Mission & Foundation</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            About <span className="text-blue-600">The NextTechGen Foundation</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            The NextTechGen Foundation is an engineering organization dedicated to unifying technology across 7 core disciplines: Web Development, Cybersecurity, IoT, Robotics, ML, AI, and Hardware.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={() => openProjectModal(null)}
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-md shadow-blue-500/20 transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>Collaborate With Us</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={openConsultationModal}
              className="px-5 py-2.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 text-xs font-semibold rounded-xl transition-all flex items-center gap-2 cursor-pointer"
            >
              <Calendar className="h-3.5 w-3.5 text-slate-500" />
              <span>Book Technical Consultation</span>
            </button>
          </div>
        </div>
      </div>

      {/* Leadership & Vision */}
      <div className="container-custom">
        <div className="bg-white rounded-2xl border border-slate-200/90 p-8 sm:p-10 shadow-xs grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
              Our Origin & Vision
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Bridging the Divide Between Software and Silicon
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              For decades, software engineers and hardware developers worked in completely different rooms, using incompatible tools and speaking different languages. The NextTechGen Foundation was created to bridge this divide.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Under the technical leadership of <strong>Victory Amadi</strong>, our foundation has established an integrated architecture where responsive web applications directly serve as the command-and-control planes for real-time IoT sensors, autonomous robotics, and custom circuit boards.
            </p>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div
              tabIndex={0}
              className="group relative w-full max-w-xs sm:max-w-sm aspect-[4/5] rounded-2xl overflow-hidden border border-slate-200/90 shadow-md bg-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600 cursor-pointer"
            >
              {/* Profile Image */}
              <Image
                src="/ceo.jpeg"
                alt="Victory Amadi - Founder & Lead Systems Architect"
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                priority
              />

              {/* Hover Dark Overlay with Details */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/80 to-slate-950/40 opacity-0 group-hover:opacity-100 group-focus:opacity-100 transition-all duration-300 p-6 flex flex-col justify-end text-center items-center backdrop-blur-[2px]">
                <div className="transform translate-y-3 group-hover:translate-y-0 group-focus:translate-y-0 transition-transform duration-300 ease-out space-y-3 w-full">
                                   <div>
                    <h3 className="text-lg font-bold text-white tracking-tight">Victory Amadi</h3>
                    <p className="text-xs text-blue-400 font-semibold mt-0.5">Founder &amp; Lead Systems Architect</p>
                    <span className="inline-flex items-center gap-1 text-[10px] text-emerald-300 bg-emerald-950/80 px-2.5 py-0.5 rounded-full border border-emerald-500/30 mt-2">
                      <UserCheck className="h-3 w-3" />
                      NextTechGen Foundation
                    </span>
                  </div>

                  <p className="text-xs text-slate-200 italic leading-relaxed pt-2 border-t border-slate-800/80">
                    &quot;We are taking the best of modern web development and carrying it directly into the physical world of IoT and autonomous robotics.&quot;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* The 7 Core Fields Grid */}
      <div className="container-custom space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
            The 7 Pillars
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Our 7 Core Technology Fields
          </h2>
          <p className="text-sm text-slate-600">
            Everything we build is structured under these seven cohesive disciplines.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 bg-white rounded-xl border border-slate-200 space-y-2">
            <div className="flex items-center justify-between">
              <Globe className="h-5 w-5 text-blue-600" />
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                South America
              </span>
            </div>
            <h4 className="text-sm font-bold text-slate-900">1. Web Development</h4>
            <p className="text-xs text-slate-500">SaaS platforms, fintech web infrastructure, and multilingual commerce portals.</p>
          </div>
          <div className="p-5 bg-white rounded-xl border border-slate-200 space-y-2">
            <div className="flex items-center justify-between">
              <ShieldCheck className="h-5 w-5 text-emerald-600" />
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                Australia
              </span>
            </div>
            <h4 className="text-sm font-bold text-slate-900">2. Cybersecurity</h4>
            <p className="text-xs text-slate-500">ACSC Essential Eight compliance, zero-trust perimeter defense, and 24/7 surveillance.</p>
          </div>
          <div className="p-5 bg-white rounded-xl border border-slate-200 space-y-2">
            <div className="flex items-center justify-between">
              <Wifi className="h-5 w-5 text-cyan-600" />
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-50 text-cyan-700 border border-cyan-200">
                Asia
              </span>
            </div>
            <h4 className="text-sm font-bold text-slate-900">3. IoT</h4>
            <p className="text-xs text-slate-500">Smart factory corridors, port telematics, and sub-second MQTT sensor streams.</p>
          </div>
          <div className="p-5 bg-white rounded-xl border border-slate-200 space-y-2">
            <div className="flex items-center justify-between">
              <Bot className="h-5 w-5 text-amber-600" />
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                Africa
              </span>
            </div>
            <h4 className="text-sm font-bold text-slate-900">4. Robotics</h4>
            <p className="text-xs text-slate-500">Precision agricultural rovers, ROS 2 autonomous navigation, and off-grid tele-operation.</p>
          </div>
          <div className="p-5 bg-white rounded-xl border border-slate-200 space-y-2">
            <div className="flex items-center justify-between">
              <BarChart3 className="h-5 w-5 text-violet-600" />
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-violet-50 text-violet-700 border border-violet-200">
                Antarctica
              </span>
            </div>
            <h4 className="text-sm font-bold text-slate-900">5. Machine Learning</h4>
            <p className="text-xs text-slate-500">Extreme-environment time-series modeling, ice-shelf anomaly detection, and telemetry.</p>
          </div>
          <div className="p-5 bg-white rounded-xl border border-slate-200 space-y-2">
            <div className="flex items-center justify-between">
              <Sparkles className="h-5 w-5 text-purple-600" />
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200">
                Europe
              </span>
            </div>
            <h4 className="text-sm font-bold text-slate-900">6. Artificial Intelligence</h4>
            <p className="text-xs text-slate-500">EU AI Act-compliant enterprise LLMs, multi-agent teams, and explainable neural vision.</p>
          </div>
          <div className="p-5 bg-white rounded-xl border border-slate-200 space-y-2">
            <div className="flex items-center justify-between">
              <Layers className="h-5 w-5 text-orange-600" />
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-orange-50 text-orange-700 border border-orange-200">
                North America
              </span>
            </div>
            <h4 className="text-sm font-bold text-slate-900">7. Embedded Hardware</h4>
            <p className="text-xs text-slate-500">Aerospace PCB design, bare-metal FreeRTOS silicon, and mission-critical enclosures.</p>
          </div>
          <div className="p-5 bg-blue-50 border border-blue-200 rounded-xl space-y-2 flex flex-col justify-between">
            <div>
              <h4 className="text-sm font-bold text-blue-900">Explore the Catalog</h4>
              <p className="text-xs text-blue-700 mt-1">See all deliverables & sub-disciplines.</p>
            </div>
            <Link href="/fields" className="text-xs font-bold text-blue-600 hover:text-blue-800 underline flex items-center gap-1">
              Browse Fields →
            </Link>
          </div>
        </div>
      </div>

      {/* Why Choose Us Pillars */}
      <WhyChooseUsSection />
    </div>
  );
}
