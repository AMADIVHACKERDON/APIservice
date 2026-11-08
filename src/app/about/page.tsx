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
    <div className="py-12 md:py-16 space-y-16 bg-white text-[#1b4965]">
      <div className="container-custom">
        {/* Page Hero Header */}
        <div className="max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#cae9ff] text-[#1b4965] border border-[#bee9e8] text-xs font-bold font-mono">
            <Cpu className="h-3.5 w-3.5 text-[#5fa8d3]" />
            <span>Mission &amp; Foundation</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#1b4965] leading-tight">
            About <span className="text-[#5fa8d3]">The NextTechGen Foundation</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            The NextTechGen Foundation is an engineering organization dedicated to unifying technology across 7 core disciplines: Web Development, Cybersecurity, IoT, Robotics, ML, AI, and Hardware.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={() => openProjectModal(null)}
              className="px-7 py-3 bg-[#1b4965] hover:bg-[#102d3e] text-white text-xs font-bold rounded-full shadow-md shadow-[#1b4965]/20 transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>Collaborate With Us</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#bee9e8]" />
            </button>
            <button
              onClick={openConsultationModal}
              className="px-7 py-3 bg-white hover:bg-[#cae9ff]/30 text-[#1b4965] border border-[#bee9e8] text-xs font-bold rounded-full transition-all flex items-center gap-2 cursor-pointer"
            >
              <Calendar className="h-3.5 w-3.5 text-[#5fa8d3]" />
              <span>Book Technical Consultation</span>
            </button>
          </div>
        </div>
      </div>

      {/* Leadership & Vision */}
      <div className="container-custom">
        <div className="bg-white rounded-3xl border border-[#cae9ff] p-8 sm:p-12 shadow-xs grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#62b6cb]">
              Our Origin &amp; Vision
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1b4965] tracking-tight">
              Bridging the Divide Between Software and Silicon
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              For decades, software engineers and hardware developers worked in completely different silos, using incompatible tools and speaking different languages. The NextTechGen Foundation was created to bridge this divide.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Under the technical leadership of <strong className="text-[#1b4965]">Victory Amadi</strong>, our foundation has established an integrated architecture where responsive web applications directly serve as the command-and-control planes for real-time IoT sensors, autonomous robotics, and custom circuit boards.
            </p>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div
              tabIndex={0}
              className="group relative w-full max-w-xs sm:max-w-sm aspect-[4/5] rounded-3xl overflow-hidden border border-[#cae9ff] shadow-md bg-slate-100 focus:outline-none focus:ring-2 focus:ring-[#5fa8d3] cursor-pointer"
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
              <div className="absolute inset-0 bg-gradient-to-t from-[#1b4965]/95 via-[#1b4965]/80 to-[#1b4965]/40 opacity-0 group-hover:opacity-100 group-focus:opacity-100 transition-all duration-300 p-6 flex flex-col justify-end text-center items-center backdrop-blur-[2px]">
                <div className="transform translate-y-3 group-hover:translate-y-0 group-focus:translate-y-0 transition-transform duration-300 ease-out space-y-3 w-full">
                  <div>
                    <h3 className="text-lg font-bold text-white tracking-tight">Victory Amadi</h3>
                    <p className="text-xs text-[#bee9e8] font-semibold mt-0.5">Founder &amp; Lead Systems Architect</p>
                    <span className="inline-flex items-center gap-1 text-[10px] text-[#bee9e8] bg-[#102d3e]/80 px-2.5 py-0.5 rounded-full border border-[#62b6cb]/40 mt-2">
                      <UserCheck className="h-3 w-3" />
                      NextTechGen Foundation
                    </span>
                  </div>

                  <p className="text-xs text-[#cae9ff] italic leading-relaxed pt-2 border-t border-[#62b6cb]/30">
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
          <span className="text-xs font-bold uppercase tracking-wider text-[#62b6cb]">
            The 7 Pillars
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-[#1b4965]">
            Our 7 Core Technology Fields
          </h2>
          <p className="text-sm text-slate-600">
            Everything we build is structured under these seven cohesive disciplines.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="p-6 bg-white rounded-3xl border border-[#cae9ff] hover:border-[#62b6cb] space-y-3 shadow-xs">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-[#cae9ff]/50 border border-[#bee9e8] text-[#1b4965] flex items-center justify-center">
                <Globe className="h-5 w-5" />
              </div>
              <span className="text-[10px] font-bold font-mono px-2 py-0.5 rounded-full bg-[#cae9ff]/60 text-[#1b4965] border border-[#bee9e8]">
                01
              </span>
            </div>
            <h4 className="text-base font-bold text-[#1b4965]">1. Web Development</h4>
            <p className="text-xs text-slate-600">High-performance SaaS platforms, reactive control planes, and high-concurrency API gateways.</p>
          </div>

          <div className="p-6 bg-white rounded-3xl border border-[#cae9ff] hover:border-[#62b6cb] space-y-3 shadow-xs">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-[#cae9ff]/50 border border-[#bee9e8] text-[#1b4965] flex items-center justify-center">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <span className="text-[10px] font-bold font-mono px-2 py-0.5 rounded-full bg-[#cae9ff]/60 text-[#1b4965] border border-[#bee9e8]">
                02
              </span>
            </div>
            <h4 className="text-base font-bold text-[#1b4965]">2. Cybersecurity</h4>
            <p className="text-xs text-slate-600">ACSC Essential Eight compliance, zero-trust perimeter defense, and mTLS cryptographic token validation.</p>
          </div>

          <div className="p-6 bg-white rounded-3xl border border-[#cae9ff] hover:border-[#62b6cb] space-y-3 shadow-xs">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-[#cae9ff]/50 border border-[#bee9e8] text-[#1b4965] flex items-center justify-center">
                <Wifi className="h-5 w-5" />
              </div>
              <span className="text-[10px] font-bold font-mono px-2 py-0.5 rounded-full bg-[#cae9ff]/60 text-[#1b4965] border border-[#bee9e8]">
                03
              </span>
            </div>
            <h4 className="text-base font-bold text-[#1b4965]">3. IoT</h4>
            <p className="text-xs text-slate-600">Smart factory automation corridors, port telematics, and sub-second MQTT telemetry streams.</p>
          </div>

          <div className="p-6 bg-white rounded-3xl border border-[#cae9ff] hover:border-[#62b6cb] space-y-3 shadow-xs">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-[#cae9ff]/50 border border-[#bee9e8] text-[#1b4965] flex items-center justify-center">
                <Bot className="h-5 w-5" />
              </div>
              <span className="text-[10px] font-bold font-mono px-2 py-0.5 rounded-full bg-[#cae9ff]/60 text-[#1b4965] border border-[#bee9e8]">
                04
              </span>
            </div>
            <h4 className="text-base font-bold text-[#1b4965]">4. Robotics</h4>
            <p className="text-xs text-slate-600">Precision field rovers, ROS 2 autonomous navigation, and off-grid browser tele-operation consoles.</p>
          </div>

          <div className="p-6 bg-white rounded-3xl border border-[#cae9ff] hover:border-[#62b6cb] space-y-3 shadow-xs">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-[#cae9ff]/50 border border-[#bee9e8] text-[#1b4965] flex items-center justify-center">
                <BarChart3 className="h-5 w-5" />
              </div>
              <span className="text-[10px] font-bold font-mono px-2 py-0.5 rounded-full bg-[#cae9ff]/60 text-[#1b4965] border border-[#bee9e8]">
                05
              </span>
            </div>
            <h4 className="text-base font-bold text-[#1b4965]">5. Machine Learning</h4>
            <p className="text-xs text-slate-600">Extreme-environment time-series modeling, acoustic anomaly detection, and predictive maintenance.</p>
          </div>

          <div className="p-6 bg-white rounded-3xl border border-[#cae9ff] hover:border-[#62b6cb] space-y-3 shadow-xs">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-[#cae9ff]/50 border border-[#bee9e8] text-[#1b4965] flex items-center justify-center">
                <Sparkles className="h-5 w-5" />
              </div>
              <span className="text-[10px] font-bold font-mono px-2 py-0.5 rounded-full bg-[#cae9ff]/60 text-[#1b4965] border border-[#bee9e8]">
                06
              </span>
            </div>
            <h4 className="text-base font-bold text-[#1b4965]">6. Artificial Intelligence</h4>
            <p className="text-xs text-slate-600">EU AI Act-compliant enterprise LLMs, multi-agent cooperating swarms, and deterministic RAG.</p>
          </div>

          <div className="p-6 bg-white rounded-3xl border border-[#cae9ff] hover:border-[#62b6cb] space-y-3 shadow-xs">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-[#cae9ff]/50 border border-[#bee9e8] text-[#1b4965] flex items-center justify-center">
                <Layers className="h-5 w-5" />
              </div>
              <span className="text-[10px] font-bold font-mono px-2 py-0.5 rounded-full bg-[#cae9ff]/60 text-[#1b4965] border border-[#bee9e8]">
                07
              </span>
            </div>
            <h4 className="text-base font-bold text-[#1b4965]">7. Embedded Hardware</h4>
            <p className="text-xs text-slate-600">ESP32-S3 microcontroller PCB design, bare-metal FreeRTOS silicon, and hardware root-of-trust.</p>
          </div>

          <div className="p-6 bg-[#1b4965] rounded-3xl border border-[#62b6cb]/50 text-white space-y-3 flex flex-col justify-between shadow-xs">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#bee9e8] font-bold">Comprehensive</span>
              <h4 className="text-base font-bold text-white mt-1">Explore Full Catalog</h4>
              <p className="text-xs text-[#cae9ff] mt-1">See all deliverables across the 7 fields.</p>
            </div>
            <Link
              href="/fields"
              className="py-2.5 px-4 bg-[#5fa8d3] hover:bg-[#62b6cb] text-[#1b4965] text-xs font-black rounded-full transition-colors flex items-center justify-center gap-1.5"
            >
              <span>Browse Fields</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Why Choose Us Pillars */}
      <WhyChooseUsSection />
    </div>
  );
}
