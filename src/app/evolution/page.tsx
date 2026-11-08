"use client";

import React from "react";
import Link from "next/link";
import { EvolutionBridgeSection } from "@/components/home-page/evolution-bridge/EvolutionBridgeSection";
import { useModals } from "@/context/ModalContext";
import { Zap, ArrowRight, Globe, ShieldCheck, Cpu } from "lucide-react";

export default function EvolutionPage() {
  const { openProjectModal } = useModals();

  return (
    <div className="py-12 md:py-16 space-y-16 bg-white text-[#1b4965]">
      {/* Intro Header */}
      <div className="container-custom">
        <div className="max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#cae9ff] text-[#1b4965] border border-[#bee9e8] text-xs font-bold font-mono">
            <Zap className="h-3.5 w-3.5 text-[#5fa8d3]" />
            <span>Strategic Engineering Road</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#1b4965] leading-tight">
            The Strategic Journey:{" "}
            <span className="text-[#5fa8d3]">
              Web Development into Connected IoT
            </span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            At The NextTechGen Foundation, we are pioneering the shift from pure web software into smart physical devices. Discover how our web applications act as mission control centers that directly command real-time sensors, robotic rovers, and custom hardware silicon.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={() => openProjectModal(null)}
              className="px-7 py-3 bg-[#1b4965] hover:bg-[#102d3e] text-white text-xs font-bold rounded-full shadow-md shadow-[#1b4965]/20 transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>Commission an IoT &amp; Web Solution</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#bee9e8]" />
            </button>
            <Link
              href="/projects"
              className="px-7 py-3 bg-white hover:bg-[#cae9ff]/30 text-[#1b4965] border border-[#bee9e8] text-xs font-bold rounded-full transition-all flex items-center gap-2"
            >
              <span>Test Live Hosted Systems</span>
            </Link>
          </div>
        </div>
      </div>

      {/* The Interactive 4-Stage Evolution Bridge */}
      <EvolutionBridgeSection />

      {/* Deep-Dive Architectural Explanations */}
      <div className="container-custom space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-[#62b6cb]">
            Why We Bridge Software &amp; Hardware
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-[#1b4965] tracking-tight">
            The Unified Engineering Paradigm
          </h2>
          <p className="text-sm text-slate-600">
            Most technology companies keep web development and hardware engineering in isolated silos. We merge them into one continuous pipeline.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-7 bg-white rounded-3xl border border-[#cae9ff] shadow-xs space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#cae9ff]/60 border border-[#bee9e8] text-[#1b4965] flex items-center justify-center font-bold">
              <Globe className="h-6 w-6 text-[#1b4965]" />
            </div>
            <h3 className="text-lg font-bold text-[#1b4965]">1. Web Control Plane</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Your operators don&apos;t look at serial monitors or raw terminal streams. They interact with intuitive Next.js 16 portals featuring role-based controls, heatmaps, and one-click remote commands.
            </p>
          </div>

          <div className="p-7 bg-white rounded-3xl border border-[#cae9ff] shadow-xs space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#cae9ff]/60 border border-[#bee9e8] text-[#1b4965] flex items-center justify-center font-bold">
              <ShieldCheck className="h-6 w-6 text-[#1b4965]" />
            </div>
            <h3 className="text-lg font-bold text-[#1b4965]">2. Ingestion &amp; Security</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              High-frequency MQTT 5.0 message brokers buffer telematics, while mutual TLS (mTLS) cryptographic certificates ensure physical devices can never be spoofed or compromised.
            </p>
          </div>

          <div className="p-7 bg-white rounded-3xl border border-[#cae9ff] shadow-xs space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#cae9ff]/60 border border-[#bee9e8] text-[#1b4965] flex items-center justify-center font-bold">
              <Cpu className="h-6 w-6 text-[#1b4965]" />
            </div>
            <h3 className="text-lg font-bold text-[#1b4965]">3. Embedded Silicon &amp; Actuation</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Custom ESP32-S3 and ARM Cortex PCBs sample environmental and vibration sensors at the edge, executing microsecond actuation routines and reporting metrics back to the web portal.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
