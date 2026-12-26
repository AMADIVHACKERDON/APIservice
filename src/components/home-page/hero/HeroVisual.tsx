"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Globe,
  Wifi,
  Bot,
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
      <div className="absolute -top-12 -right-12 w-96 h-96 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#e4e4e7]/60 via-[#d4d4d8]/25 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />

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
              <stop offset="0%" stopColor="#71717a" stopOpacity="0.9" />
              <stop offset="60%" stopColor="#52525b" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#171717" stopOpacity="0.15" />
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
                stroke={isMajor ? "#71717a" : "#e4e4e7"}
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
            stroke="#d4d4d8"
            strokeWidth="1"
            strokeDasharray="4 4"
            strokeOpacity="0.9"
          />

          {/* 3. Compass Coordinate Labels (000, 090, 180, 270) */}
          <text
            x="270"
            y="78"
            textAnchor="middle"
            className="text-[9px] font-mono fill-[#71717a] font-semibold tracking-widest"
          >
            000
          </text>
          <text
            x="465"
            y="273"
            textAnchor="middle"
            className="text-[9px] font-mono fill-[#71717a] font-semibold tracking-widest"
          >
            090
          </text>
          <text
            x="270"
            y="472"
            textAnchor="middle"
            className="text-[9px] font-mono fill-[#71717a] font-semibold tracking-widest"
          >
            180
          </text>
          <text
            x="75"
            y="273"
            textAnchor="middle"
            className="text-[9px] font-mono fill-[#71717a] font-semibold tracking-widest"
          >
            270
          </text>

          {/* 4. Mid Guide Ring */}
          <circle
            cx="270"
            cy="270"
            r="150"
            stroke="#e4e4e7"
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
            stroke="#d4d4d8"
            strokeWidth="1"
            strokeDasharray="2 3"
          />

          {/* 7. Diagonal Connector Lines to 4 Quadrants */}
          <line
            x1="270"
            y1="270"
            x2="150"
            y2="150"
            stroke={activeQuadrant === 1 ? "#52525b" : "#e4e4e7"}
            strokeWidth={activeQuadrant === 1 ? "1.75" : "1"}
            strokeDasharray="3 3"
            className="transition-colors duration-200"
          />
          <line
            x1="270"
            y1="270"
            x2="390"
            y2="150"
            stroke={activeQuadrant === 2 ? "#52525b" : "#e4e4e7"}
            strokeWidth={activeQuadrant === 2 ? "1.75" : "1"}
            strokeDasharray="3 3"
            className="transition-colors duration-200"
          />
          <line
            x1="270"
            y1="270"
            x2="150"
            y2="390"
            stroke={activeQuadrant === 3 ? "#52525b" : "#e4e4e7"}
            strokeWidth={activeQuadrant === 3 ? "1.75" : "1"}
            strokeDasharray="3 3"
            className="transition-colors duration-200"
          />
          <line
            x1="270"
            y1="270"
            x2="390"
            y2="390"
            stroke={activeQuadrant === 4 ? "#52525b" : "#e4e4e7"}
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
              stroke={activeQuadrant === 1 ? "#52525b" : "#71717a"}
              strokeWidth="2"
            />
            <circle cx="0" cy="0" r="2.5" fill="#171717" />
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
              stroke={activeQuadrant === 2 ? "#52525b" : "#71717a"}
              strokeWidth="2"
            />
            <circle cx="0" cy="0" r="2.5" fill="#171717" />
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
              stroke={activeQuadrant === 3 ? "#52525b" : "#71717a"}
              strokeWidth="2"
            />
            <circle cx="0" cy="0" r="2.5" fill="#171717" />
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
              stroke={activeQuadrant === 4 ? "#52525b" : "#71717a"}
              strokeWidth="2"
            />
            <circle cx="0" cy="0" r="2.5" fill="#171717" />
          </g>
        </svg>

        {/* Center Circular Hub / Logo Plaque */}
        <div className="relative z-20 w-36 h-36 rounded-full bg-white shadow-xl shadow-[#171717]/10 border border-[#d4d4d8] flex flex-col items-center justify-center p-3 text-center group cursor-pointer hover:scale-105 transition-all">
          {/* Inner ring */}
          <div className="absolute inset-1.5 rounded-full border border-[#e4e4e7] pointer-events-none" />

          {/* Brand Logo */}
          <Image
            src="/NEXTTECHGEN logo design transparent_092205.png"
            alt="The NextTechGen Foundation"
            width={712}
            height={247}
            priority
            className="w-28 h-auto object-contain group-hover:scale-105 transition-transform"
          />

          {/* Active status pulse */}
          <div className="absolute -bottom-2 px-2 py-0.5 rounded-full bg-[#171717] text-[9px] font-mono font-medium text-[#d4d4d8] border border-[#3f3f46] flex items-center gap-1 shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#5fa8d3] animate-pulse" />
            <span>ONLINE</span>
          </div>
        </div>

        {/* 4 Floating Cards Orbiting the Center */}
        
        {/* Card 01: Top-Left (Web Software) */}
        <div
          onMouseEnter={() => setActiveQuadrant(1)}
          onMouseLeave={() => setActiveQuadrant(null)}
          className={`absolute top-0 left-0 z-30 transition-all duration-200 ${
            activeQuadrant === 1 ? "scale-105 shadow-lg border-[#52525b]" : "shadow-sm hover:shadow-md"
          }`}
        >
          <Link
            href="/fields?category=Web%20Development"
            className="block w-48 sm:w-52 bg-white rounded-xl border border-[#e4e4e7] hover:border-[#71717a] p-3.5 transition-colors"
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-bold font-mono text-[#52525b]">01</span>
              <span className="text-[10px] font-semibold text-[#71717a] uppercase tracking-wider">
                Field
              </span>
            </div>
            <h4 className="text-sm font-bold text-[#171717] tracking-tight leading-snug">
              Web Software
            </h4>
            <div className="flex items-center gap-1.5 mt-1 text-[11px] text-slate-600">
              <span className="w-2 h-2 rounded-full bg-[#71717a] shrink-0" />
              <span className="font-medium truncate">24/7 SLA Monitoring</span>
            </div>
          </Link>
        </div>

        {/* Card 02: Top-Right (Connected IoT) */}
        <div
          onMouseEnter={() => setActiveQuadrant(2)}
          onMouseLeave={() => setActiveQuadrant(null)}
          className={`absolute top-0 right-0 z-30 transition-all duration-200 ${
            activeQuadrant === 2 ? "scale-105 shadow-lg border-[#52525b]" : "shadow-sm hover:shadow-md"
          }`}
        >
          <Link
            href="/fields?category=IoT"
            className="block w-48 sm:w-52 bg-white rounded-xl border border-[#e4e4e7] hover:border-[#71717a] p-3.5 transition-colors"
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-bold font-mono text-[#5fa8d3]">02</span>
              <span className="text-[10px] font-semibold text-[#71717a] uppercase tracking-wider">
                Field
              </span>
            </div>
            <h4 className="text-sm font-bold text-[#171717] tracking-tight leading-snug">
              Connected IoT
            </h4>
            <div className="flex items-center gap-1.5 mt-1 text-[11px] text-slate-600">
              <RefreshCw className="h-3 w-3 text-[#71717a] shrink-0" />
              <span className="font-medium truncate">Modernize &amp; integrate</span>
            </div>
          </Link>
        </div>

        {/* Card 03: Bottom-Left (Custom Software / Autonomous AI) */}
        <div
          onMouseEnter={() => setActiveQuadrant(3)}
          onMouseLeave={() => setActiveQuadrant(null)}
          className={`absolute bottom-0 left-0 z-30 transition-all duration-200 ${
            activeQuadrant === 3 ? "scale-105 shadow-lg border-[#52525b]" : "shadow-sm hover:shadow-md"
          }`}
        >
          <Link
            href="/fields?category=AI"
            className="block w-48 sm:w-52 bg-white rounded-xl border border-[#e4e4e7] hover:border-[#71717a] p-3.5 transition-colors"
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-bold font-mono text-[#52525b]">03</span>
              <span className="text-[10px] font-semibold text-[#71717a] uppercase tracking-wider">
                Field
              </span>
            </div>
            <h4 className="text-sm font-bold text-[#171717] tracking-tight leading-snug">
              Custom Software
            </h4>
            <div className="flex items-center gap-1.5 mt-1 text-[11px] text-slate-600">
              <Code2 className="h-3 w-3 text-[#52525b] shrink-0" />
              <span className="font-medium truncate">Built for your exact needs</span>
            </div>
          </Link>
        </div>

        {/* Card 04: Bottom-Right (Hardware Silicon) */}
        <div
          onMouseEnter={() => setActiveQuadrant(4)}
          onMouseLeave={() => setActiveQuadrant(null)}
          className={`absolute bottom-0 right-0 z-30 transition-all duration-200 ${
            activeQuadrant === 4 ? "scale-105 shadow-lg border-[#52525b]" : "shadow-sm hover:shadow-md"
          }`}
        >
          <Link
            href="/fields?category=Hardware"
            className="block w-48 sm:w-52 bg-white rounded-xl border border-[#e4e4e7] hover:border-[#71717a] p-3.5 transition-colors"
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-bold font-mono text-[#52525b]">04</span>
              <span className="text-[10px] font-semibold text-[#71717a] uppercase tracking-wider">
                Field
              </span>
            </div>
            <h4 className="text-sm font-bold text-[#171717] tracking-tight leading-snug">
              Hardware Systems
            </h4>
            <div className="flex items-center gap-1.5 mt-1 text-[11px] text-slate-600">
              <ShieldCheck className="h-3 w-3 text-[#52525b] shrink-0" />
              <span className="font-medium truncate">Zero-Trust · Root-of-Trust</span>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
