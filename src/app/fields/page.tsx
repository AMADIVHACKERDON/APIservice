"use client";

import React, { Suspense } from "react";
import { ServiceDiscoverySection } from "@/components/home-page/service-discovery/ServiceDiscoverySection";
import { useModals } from "@/context/ModalContext";
import { Layers, ArrowRight } from "lucide-react";
import Link from "next/link";

function FieldsContent() {
  const { openProjectModal } = useModals();

  return (
    <div className="py-12 md:py-16 bg-white text-[#171717]">
      <div className="container-custom space-y-10">
        {/* Page Hero Header */}
        <div className="max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#e4e4e7] text-[#171717] border border-[#d4d4d8] text-xs font-bold font-mono">
            <Layers className="h-3.5 w-3.5 text-[#52525b]" />
            <span>Structured Technology Catalog</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#171717] leading-tight">
            The 7 Core Disciplines of{" "}
            <span className="text-[#52525b]">The NextTechGen Foundation</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            Instead of fragmented vendor sprawl, all technical specializations at our foundation are classified into 7 core fields — providing a clear path from software engineering to connected IoT, robotics, and hardware.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/evolution"
              className="inline-flex items-center gap-2 text-xs font-bold text-[#171717] hover:text-[#52525b] bg-[#e4e4e7]/50 px-5 py-2.5 rounded-full border border-[#d4d4d8] transition-colors"
            >
              <span>See the Web → IoT Bridge</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#52525b]" />
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-xs font-bold text-[#171717] hover:text-[#52525b] bg-white px-5 py-2.5 rounded-full border border-[#e4e4e7] hover:border-[#71717a] transition-colors"
            >
              <span>Explore Hosted Projects</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#52525b]" />
            </Link>
          </div>
        </div>

        {/* The Interactive 7-Field Explorer */}
        <ServiceDiscoverySection
          onGetStarted={(service) => openProjectModal(service)}
          onOpenCustomRequest={() => openProjectModal(null)}
        />
      </div>
    </div>
  );
}

export default function FieldsPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-[#171717] font-mono text-xs">Loading 7 Fields Catalog...</div>}>
      <FieldsContent />
    </Suspense>
  );
}
