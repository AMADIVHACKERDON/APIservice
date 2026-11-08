"use client";

import React, { useState, useMemo } from "react";
import { ACTIVE_PROJECTS, ProjectItem, CoreFieldCategory } from "../data/mock-data";
import { ProjectCard } from "./ProjectCard";
import { ProjectDetailModal } from "./ProjectDetailModal";
import {
  Sparkles,
  LayoutGrid,
  Globe,
  ShieldCheck,
  Wifi,
  Bot,
  BarChart3,
  Layers,
  PlusCircle,
} from "lucide-react";

interface ProjectsShowcaseSectionProps {
  onStartSimilarProject: () => void;
  selectedProjectId?: string | null;
}

type ProjectFilter = "All" | CoreFieldCategory;

const FILTERS: { type: ProjectFilter; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { type: "All", label: "All Projects", icon: LayoutGrid },
  { type: "Web Development", label: "Web Dev", icon: Globe },
  { type: "Cybersecurity", label: "Security", icon: ShieldCheck },
  { type: "IoT", label: "IoT", icon: Wifi },
  { type: "Robotics", label: "Robotics", icon: Bot },
  { type: "ML", label: "ML", icon: BarChart3 },
  { type: "AI", label: "AI", icon: Sparkles },
  { type: "Hardware", label: "Hardware", icon: Layers },
];

export function ProjectsShowcaseSection({
  onStartSimilarProject,
}: ProjectsShowcaseSectionProps) {
  const [selectedFilter, setSelectedFilter] = useState<ProjectFilter>("All");
  const [activeModalProject, setActiveModalProject] = useState<ProjectItem | null>(null);

  // Compute filter counts
  const counts = useMemo(() => {
    const map: Record<ProjectFilter, number> = {
      All: ACTIVE_PROJECTS.length,
      "Web Development": 0,
      Cybersecurity: 0,
      IoT: 0,
      Robotics: 0,
      ML: 0,
      AI: 0,
      Hardware: 0,
    };

    ACTIVE_PROJECTS.forEach((p) => {
      if (map[p.fieldCategory] !== undefined) {
        map[p.fieldCategory]++;
      }
    });

    return map;
  }, []);

  // Filter projects
  const filteredProjects = useMemo(() => {
    if (selectedFilter === "All") return ACTIVE_PROJECTS;
    return ACTIVE_PROJECTS.filter((p) => p.fieldCategory === selectedFilter);
  }, [selectedFilter]);

  const handleNavigateToTwin = (twinProjectId: string) => {
    const twin = ACTIVE_PROJECTS.find((p) => p.id === twinProjectId);
    if (twin) {
      setActiveModalProject(twin);
    }
  };

  return (
    <section id="projects" className="py-20 md:py-24 bg-white border-t border-[#cae9ff]">
      <div className="container-custom space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#cae9ff] text-[#1b4965] border border-[#bee9e8] text-xs font-bold">
              <Sparkles className="h-3.5 w-3.5 text-[#5fa8d3]" />
              <span>NextTechGen Foundation Lab</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[#1b4965]">
              Active Projects &amp; Hosted Systems
            </h2>
            <p className="text-base text-slate-600">
              Explore the real applications, telemetry brokers, robotic simulators, and hardware testbeds built and hosted directly on the frontend by our engineering foundation.
            </p>
          </div>

          <button
            onClick={onStartSimilarProject}
            className="self-start md:self-auto px-6 py-3 bg-[#1b4965] hover:bg-[#102d3e] text-white text-xs font-bold rounded-full shadow-md shadow-[#1b4965]/20 transition-all flex items-center gap-2 cursor-pointer"
          >
            <PlusCircle className="h-4 w-4 text-[#bee9e8]" />
            <span>Commission a Solution</span>
          </button>
        </div>

        {/* Filter Navigation Bar (Rounded-full Pills) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {FILTERS.map(({ type, label, icon: Icon }) => {
            const isActive = selectedFilter === type;
            const count = counts[type] || 0;

            return (
              <button
                key={type}
                onClick={() => setSelectedFilter(type)}
                className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-all flex items-center gap-2 cursor-pointer ${
                  isActive
                    ? "bg-[#1b4965] text-white shadow-md shadow-[#1b4965]/20"
                    : "bg-white text-[#1b4965] hover:bg-[#cae9ff]/30 border border-[#cae9ff] hover:border-[#62b6cb]"
                }`}
              >
                <Icon
                  className={`h-4 w-4 ${
                    isActive ? "text-[#bee9e8]" : "text-[#5fa8d3]"
                  }`}
                />
                <span>{label}</span>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    isActive
                      ? "bg-[#5fa8d3] text-[#1b4965]"
                      : "bg-[#cae9ff]/50 text-[#1b4965]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpenDetails={(p) => setActiveModalProject(p)}
              onNavigateToTwin={handleNavigateToTwin}
            />
          ))}
        </div>
      </div>

      {/* Interactive Project Detail Modal */}
      <ProjectDetailModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
}
