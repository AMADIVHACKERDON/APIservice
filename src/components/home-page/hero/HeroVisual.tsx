"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Globe,
  Wifi,
  Bot,
  Cpu,
  ShieldCheck,
  RefreshCw,
  Code2,
} from "lucide-react";

interface HeroVisualProps {
  onExploreService?: (slug: string) => void;
  onOpenProjectModal?: () => void;
}

export function HeroVisual({ onOpenProjectModal }: HeroVisualProps) {
  const [activeQuadrant, setActiveQuadrant] = useState<number | null>(null);

  return (
    <div className="relative w-full max-w-xl mx-auto lg:max-w-none select-none">
      {/* Soft Ambient Radial Glow with new palette: cae9ff & bee9e8 */}
      <div className="absolute -top-12 -right-12 w-96 h-96 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#cae9ff]/60 via-[#bee9e8]/25 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Main Container */}
      <div className="relative w-full aspect-square max-w-[540px] mx-auto flex items-center justify-center p-4">
        
        {/* SVG Circular Radar HUD System */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 540 540"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Custom Brand Arc Gradient */}
            <linearGradient id="brandArcGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#62b6cb" stopOpacity="0.9" />
              <stop offset="60%" stopColor="#5fa8d3" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#1b4965" stopOpacity="0.15" />
            </linearGradient>
          </defs>

          {/* 1. Outer Tick Marks Ring */}
          {Array.from({ length: 72 }).map((_, i) => {
            const angle = (i * 360) / 72;
            const isMajor = i % 9 === 0;
            const r1 = isMajor ? 190 : 194;
            const r2 = 200;
            const rad = (angle * Math.PI) / 180;
            const x1 = 270 + r1 * Math.cos(rad);
            const y1 = 270 + r1 * Math.sin(rad);
            const x2 = 270 + r2 * Math.cos(rad);
            const y2 = 270 + r2 * Math.sin(rad);
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={isMajor ? "#62b6cb" : "#cae9ff"}
                strokeWidth={isMajor ? "1.5" : "0.75"}
                strokeOpacity={isMajor ? "0.8" : "0.5"}
              />
            );
          })}

          {/* 2. Outer Dashed Ring */}
          <circle
            cx="270"
            cy="270"
            r="185"
            stroke="#bee9e8"
            strokeWidth="1"
            strokeDasharray="4 4"
            strokeOpacity="0.9"
          />

          {/* 3. Compass Coordinate Labels (000, 090, 180, 270) */}
          <text
            x="270"
            y="78"
            textAnchor="middle"
            className="text-[9px] font-mono fill-[#62b6cb] font-semibold tracking-widest"
          >
            000
          </text>
          <text
            x="465"
            y="273"
            textAnchor="middle"
            className="text-[9px] font-mono fill-[#62b6cb] font-semibold tracking-widest"
          >
            090
          </text>
          <text
            x="270"
            y="472"
            textAnchor="middle"
            className="text-[9px] font-mono fill-[#62b6cb] font-semibold tracking-widest"
          >
            180
          </text>
          <text
            x="75"
            y="273"
            textAnchor="middle"
            className="text-[9px] font-mono fill-[#62b6cb] font-semibold tracking-widest"
          >
            270
          </text>

          {/* 4. Mid Guide Ring */}
          <circle
            cx="270"
            cy="270"
            r="150"
            stroke="#cae9ff"
            strokeWidth="1.2"
          />

          {/* 5. Glowing Sweeping Arc in Top-Right Quadrant */}
          <path
            d="M 270 120 A 150 150 0 0 1 420 270"
            stroke="url(#brandArcGrad)"
            strokeWidth="16"
            strokeLinecap="round"
            className="opacity-80"
          />

          {/* 6. Subtle Inner Ring */}
          <circle
            cx="270"
            cy="270"
            r="115"
            stroke="#bee9e8"
            strokeWidth="1"
            strokeDasharray="2 3"
          />

          {/* 7. Diagonal Connector Lines to 4 Quadrants */}
          <line
            x1="270"
            y1="270"
            x2="150"
            y2="150"
            stroke={activeQuadrant === 1 ? "#5fa8d3" : "#cae9ff"}
            strokeWidth={activeQuadrant === 1 ? "1.75" : "1"}
            strokeDasharray="3 3"
            className="transition-colors duration-200"
          />
          <line
            x1="270"
            y1="270"
            x2="390"
            y2="150"
            stroke={activeQuadrant === 2 ? "#5fa8d3" : "#cae9ff"}
            strokeWidth={activeQuadrant === 2 ? "1.75" : "1"}
            strokeDasharray="3 3"
            className="transition-colors duration-200"
          />
          <line
            x1="270"
            y1="270"
            x2="150"
            y2="390"
            stroke={activeQuadrant === 3 ? "#5fa8d3" : "#cae9ff"}
            strokeWidth={activeQuadrant === 3 ? "1.75" : "1"}
            strokeDasharray="3 3"
            className="transition-colors duration-200"
          />
          <line
            x1="270"
            y1="270"
            x2="390"
            y2="390"
            stroke={activeQuadrant === 4 ? "#5fa8d3" : "#cae9ff"}
            strokeWidth={activeQuadrant === 4 ? "1.75" : "1"}
            strokeDasharray="3 3"
            className="transition-colors duration-200"
          />

          {/* 8. Glowing Diamond Nodes (◇) with new palette */}
          <g
            transform="translate(178, 178) rotate(45)"
            className={activeQuadrant === 1 ? "scale-125 origin-center" : ""}
          >
            <rect
              x="-6"
              y="-6"
              width="12"
              height="12"
              fill="white"
              stroke={activeQuadrant === 1 ? "#5fa8d3" : "#62b6cb"}
              strokeWidth="2"
            />
            <circle cx="0" cy="0" r="2.5" fill="#1b4965" />
          </g>

          <g
            transform="translate(362, 178) rotate(45)"
            className={activeQuadrant === 2 ? "scale-125 origin-center" : ""}
          >
            <rect
              x="-6"
              y="-6"
              width="12"
              height="12"
              fill="white"
              stroke={activeQuadrant === 2 ? "#5fa8d3" : "#62b6cb"}
              strokeWidth="2"
            />
            <circle cx="0" cy="0" r="2.5" fill="#1b4965" />
          </g>

          <g
            transform="translate(178, 362) rotate(45)"
            className={activeQuadrant === 3 ? "scale-125 origin-center" : ""}
          >
            <rect
              x="-6"
              y="-6"
              width="12"
              height="12"
              fill="white"
              stroke={activeQuadrant === 3 ? "#5fa8d3" : "#62b6cb"}
              strokeWidth="2"
            />
            <circle cx="0" cy="0" r="2.5" fill="#1b4965" />
          </g>

          <g
            transform="translate(362, 362) rotate(45)"
            className={activeQuadrant === 4 ? "scale-125 origin-center" : ""}
          >
            <rect
              x="-6"
              y="-6"
              width="12"
              height="12"
              fill="white"
              stroke={activeQuadrant === 4 ? "#5fa8d3" : "#62b6cb"}
              strokeWidth="2"
            />
            <circle cx="0" cy="0" r="2.5" fill="#1b4965" />
          </g>
        </svg>

        {/* Center Circular Hub / Logo Plaque */}
        <div className="relative z-20 w-36 h-36 rounded-full bg-white shadow-xl shadow-[#1b4965]/10 border border-[#bee9e8] flex flex-col items-center justify-center p-3 text-center group cursor-pointer hover:scale-105 transition-all">
          {/* Inner ring */}
          <div className="absolute inset-1.5 rounded-full border border-[#cae9ff] pointer-events-none" />

          {/* Logo Mark */}
          <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-[#1b4965] via-[#5fa8d3] to-[#62b6cb] p-0.5 shadow-md shadow-[#1b4965]/20 flex items-center justify-center mb-1 group-hover:rotate-6 transition-transform">
            <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center">
              <Cpu className="h-6 w-6 text-[#1b4965]" />
            </div>
          </div>

          {/* Brand Name */}
          <span className="font-extrabold text-[12px] tracking-tight text-[#1b4965] leading-none">
            NEXTTECHGEN
          </span>
          <span className="text-[8px] uppercase tracking-widest font-semibold text-[#62b6cb] mt-0.5">
            FOUNDATION
          </span>

          {/* Active status pulse */}
          <div className="absolute -bottom-2 px-2 py-0.5 rounded-full bg-[#1b4965] text-[9px] font-mono font-medium text-[#bee9e8] border border-[#225c7e] flex items-center gap-1 shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#62b6cb] animate-pulse" />
            <span>ONLINE</span>
          </div>
        </div>

        {/* 4 Floating Cards Orbiting the Center */}
        
        {/* Card 01: Top-Left (Web Software) */}
        <div
          onMouseEnter={() => setActiveQuadrant(1)}
          onMouseLeave={() => setActiveQuadrant(null)}
          className={`absolute top-0 left-0 z-30 transition-all duration-200 ${
            activeQuadrant === 1 ? "scale-105 shadow-lg border-[#5fa8d3]" : "shadow-sm hover:shadow-md"
          }`}
        >
          <Link
            href="/fields?category=Web%20Development"
            className="block w-48 sm:w-52 bg-white rounded-xl border border-[#cae9ff] hover:border-[#62b6cb] p-3.5 transition-colors"
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-bold font-mono text-[#5fa8d3]">01</span>
              <span className="text-[10px] font-semibold text-[#62b6cb] uppercase tracking-wider">
                Field
              </span>
            </div>
            <h4 className="text-sm font-bold text-[#1b4965] tracking-tight leading-snug">
              Web Software
            </h4>
            <div className="flex items-center gap-1.5 mt-1 text-[11px] text-slate-600">
              <span className="w-2 h-2 rounded-full bg-[#62b6cb] shrink-0" />
              <span className="font-medium truncate">24/7 SLA Monitoring</span>
            </div>
          </Link>
        </div>

        {/* Card 02: Top-Right (Connected IoT) */}
        <div
          onMouseEnter={() => setActiveQuadrant(2)}
          onMouseLeave={() => setActiveQuadrant(null)}
          className={`absolute top-0 right-0 z-30 transition-all duration-200 ${
            activeQuadrant === 2 ? "scale-105 shadow-lg border-[#5fa8d3]" : "shadow-sm hover:shadow-md"
          }`}
        >
          <Link
            href="/fields?category=IoT"
            className="block w-48 sm:w-52 bg-white rounded-xl border border-[#cae9ff] hover:border-[#62b6cb] p-3.5 transition-colors"
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-bold font-mono text-[#5fa8d3]">02</span>
              <span className="text-[10px] font-semibold text-[#62b6cb] uppercase tracking-wider">
                Field
              </span>
            </div>
            <h4 className="text-sm font-bold text-[#1b4965] tracking-tight leading-snug">
              Connected IoT
            </h4>
            <div className="flex items-center gap-1.5 mt-1 text-[11px] text-slate-600">
              <RefreshCw className="h-3 w-3 text-[#62b6cb] shrink-0" />
              <span className="font-medium truncate">Modernize &amp; integrate</span>
            </div>
          </Link>
        </div>

        {/* Card 03: Bottom-Left (Custom Software / Autonomous AI) */}
        <div
          onMouseEnter={() => setActiveQuadrant(3)}
          onMouseLeave={() => setActiveQuadrant(null)}
          className={`absolute bottom-0 left-0 z-30 transition-all duration-200 ${
            activeQuadrant === 3 ? "scale-105 shadow-lg border-[#5fa8d3]" : "shadow-sm hover:shadow-md"
          }`}
        >
          <Link
            href="/fields?category=AI"
            className="block w-48 sm:w-52 bg-white rounded-xl border border-[#cae9ff] hover:border-[#62b6cb] p-3.5 transition-colors"
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-bold font-mono text-[#5fa8d3]">03</span>
              <span className="text-[10px] font-semibold text-[#62b6cb] uppercase tracking-wider">
                Field
              </span>
            </div>
            <h4 className="text-sm font-bold text-[#1b4965] tracking-tight leading-snug">
              Custom Software
            </h4>
            <div className="flex items-center gap-1.5 mt-1 text-[11px] text-slate-600">
              <Code2 className="h-3 w-3 text-[#5fa8d3] shrink-0" />
              <span className="font-medium truncate">Built for your exact needs</span>
            </div>
          </Link>
        </div>

        {/* Card 04: Bottom-Right (Hardware Silicon) */}
        <div
          onMouseEnter={() => setActiveQuadrant(4)}
          onMouseLeave={() => setActiveQuadrant(null)}
          className={`absolute bottom-0 right-0 z-30 transition-all duration-200 ${
            activeQuadrant === 4 ? "scale-105 shadow-lg border-[#5fa8d3]" : "shadow-sm hover:shadow-md"
          }`}
        >
          <Link
            href="/fields?category=Hardware"
            className="block w-48 sm:w-52 bg-white rounded-xl border border-[#cae9ff] hover:border-[#62b6cb] p-3.5 transition-colors"
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-bold font-mono text-[#5fa8d3]">04</span>
              <span className="text-[10px] font-semibold text-[#62b6cb] uppercase tracking-wider">
                Field
              </span>
            </div>
            <h4 className="text-sm font-bold text-[#1b4965] tracking-tight leading-snug">
              Hardware Systems
            </h4>
            <div className="flex items-center gap-1.5 mt-1 text-[11px] text-slate-600">
              <ShieldCheck className="h-3 w-3 text-[#5fa8d3] shrink-0" />
              <span className="font-medium truncate">Zero-Trust · Root-of-Trust</span>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
