"use client";

import React from "react";
import { ProjectItem } from "../data/mock-data";
import {
  Play,
  ArrowRight,
  Activity,
  Layers,
  Sparkles,
  Link2,
} from "lucide-react";
import { IconHelper } from "../ui/IconHelper";

interface ProjectCardProps {
  project: ProjectItem;
  onOpenDetails: (project: ProjectItem) => void;
  onNavigateToTwin?: (twinProjectId: string) => void;
}

export function ProjectCard({
  project,
  onOpenDetails,
  onNavigateToTwin,
}: ProjectCardProps) {
  return (
    <div className="bg-white rounded-3xl border border-[#e4e4e7] hover:border-[#71717a] shadow-xs hover:shadow-xl hover:shadow-[#171717]/8 transition-all duration-300 flex flex-col justify-between overflow-hidden group">
      {/* Top Banner & Metadata */}
      <div className="p-6 sm:p-7 space-y-4">
        {/* Badges row */}
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold px-3 py-1 rounded-full border border-[#d4d4d8] bg-[#e4e4e7]/60 text-[#171717]">
            {project.fieldCategory}
          </span>

          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-[#d4d4d8]/50 text-[#171717] border border-[#d4d4d8]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#5fa8d3] animate-pulse" />
            <span>{project.status}</span>
          </span>
        </div>

        {/* Project Title & Subtitle */}
        <div className="space-y-1.5">
          <h3 className="text-xl font-bold text-[#171717] group-hover:text-[#52525b] transition-colors leading-snug">
            {project.title}
          </h3>
          <p className="text-xs font-semibold text-[#71717a]">{project.tagline}</p>
        </div>

        {/* Summary Description */}
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
          {project.summary}
        </p>

        {/* Live Metrics Grid */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          {project.metrics.slice(0, 2).map((m, idx) => (
            <div
              key={idx}
              className="p-2.5 rounded-xl bg-[#e4e4e7]/25 border border-[#e4e4e7] space-y-0.5"
            >
              <div className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                {m.label}
              </div>
              <div className="text-sm font-extrabold text-[#171717] font-mono">
                {m.value}
              </div>
            </div>
          ))}
        </div>

        {/* Tech Stack Chips */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.techStack.slice(0, 4).map((tech, idx) => (
            <span
              key={idx}
              className="text-[10px] font-semibold bg-[#e4e4e7]/40 text-[#171717] border border-[#d4d4d8]/80 px-2.5 py-0.5 rounded-lg"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 4 && (
            <span className="text-[10px] font-mono text-slate-400 self-center">
              +{project.techStack.length - 4} more
            </span>
          )}
        </div>
      </div>

      {/* Card Footer Actions */}
      <div className="px-6 pb-6 pt-2 space-y-3">
        {/* Connected Twin / Evolution Bridge Link */}
        {project.connectedTwin && (
          <div className="p-2.5 rounded-xl bg-[#e4e4e7]/30 border border-[#e4e4e7] text-xs flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 min-w-0">
              <Link2 className="h-3.5 w-3.5 text-[#52525b] shrink-0" />
              <span className="text-[11px] text-slate-700 truncate">
                Connects to: <strong className="text-[#171717] font-semibold">{project.connectedTwin.projectTitle}</strong>
              </span>
            </div>
            {onNavigateToTwin && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigateToTwin(project.connectedTwin!.projectId);
                }}
                className="text-[11px] font-bold text-[#171717] hover:text-[#52525b] hover:underline shrink-0 cursor-pointer flex items-center gap-0.5"
              >
                <span>Jump</span>
                <ArrowRight className="h-2.5 w-2.5 text-[#52525b]" />
              </button>
            )}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center gap-2 pt-2 border-t border-[#e4e4e7]/70">
          <button
            onClick={() => onOpenDetails(project)}
            className="flex-1 py-3 px-4 bg-[#171717] hover:bg-[#0a0a0a] active:bg-[#000000] text-white text-xs font-bold rounded-full transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm shadow-[#171717]/20"
          >
            <Play className="h-3 w-3 fill-current text-[#d4d4d8]" />
            <span>Launch Interactive Demo</span>
          </button>

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-full border border-[#d4d4d8] text-[#171717] hover:text-[#52525b] hover:bg-[#e4e4e7]/30 transition-colors shadow-2xs"
              title="View Repository"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
