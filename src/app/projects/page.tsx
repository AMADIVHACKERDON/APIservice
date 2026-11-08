"use client";

import React, { Suspense } from "react";
import { ProjectsShowcaseSection } from "@/components/home-page/projects/ProjectsShowcaseSection";
import { useModals } from "@/context/ModalContext";
import { Sparkles, ArrowRight } from "lucide-react";
import Link from "next/link";

function ProjectsContent() {
  const { openProjectModal } = useModals();

  return (
    <div className="py-12 md:py-16 space-y-8 bg-white text-[#1b4965]">
      <div className="container-custom">
        {/* Page Hero Header */}
        <div className="max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#cae9ff] text-[#1b4965] border border-[#bee9e8] text-xs font-bold font-mono">
            <Sparkles className="h-3.5 w-3.5 text-[#5fa8d3]" />
            <span>Frontend Hosted Systems</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#1b4965] leading-tight">
            Active Projects &amp;{" "}
            <span className="text-[#5fa8d3]">Hosted Sandboxes</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            Every technical discipline we practice is validated through live, running software and hardware prototypes hosted directly on the frontend. Click &quot;Launch Interactive Demo&quot; on any project to interact with live telemetry streams, robot controls, and security scanners.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={() => openProjectModal(null)}
              className="px-7 py-3 bg-[#1b4965] hover:bg-[#102d3e] text-white text-xs font-bold rounded-full shadow-md shadow-[#1b4965]/20 transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>Commission a Custom System</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#bee9e8]" />
            </button>
            <Link
              href="/evolution"
              className="px-7 py-3 bg-white hover:bg-[#cae9ff]/30 text-[#1b4965] border border-[#bee9e8] text-xs font-bold rounded-full transition-all flex items-center gap-2"
            >
              <span>View the Web → IoT Bridge</span>
            </Link>
          </div>
        </div>
      </div>

      {/* The Projects Showcase Grid & Interactive Sandbox Modals */}
      <ProjectsShowcaseSection
        onStartSimilarProject={() => openProjectModal(null)}
      />
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-[#1b4965] font-mono text-xs">Loading Hosted Projects...</div>}>
      <ProjectsContent />
    </Suspense>
  );
}
