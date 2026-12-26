"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Cpu,
  Menu,
  ArrowRight,
  ChevronDown,
  Globe,
  ShieldCheck,
  Wifi,
  Bot,
  BarChart3,
  Layers,
  Sparkles,
} from "lucide-react";
import { MobileNavDrawer } from "./MobileNavDrawer";
import { CORE_FIELDS } from "../data/mock-data";

interface HeaderProps {
  onOpenProjectModal: () => void;
  onOpenConsultationModal: () => void;
  onOpenSolutionFinder: () => void;
}

export function Header({
  onOpenProjectModal,
  onOpenConsultationModal,
  onOpenSolutionFinder,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);

  const servicesRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (servicesRef.current && !servicesRef.current.contains(event.target as Node)) {
        setServicesDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close dropdown on route change
  useEffect(() => {
    setServicesDropdownOpen(false);
  }, [pathname]);

  const getFieldIcon = (iconName: string) => {
    switch (iconName) {
      case "Globe":
        return Globe;
      case "ShieldCheck":
        return ShieldCheck;
      case "Wifi":
        return Wifi;
      case "Bot":
        return Bot;
      case "BarChart3":
        return BarChart3;
      case "Sparkles":
        return Sparkles;
      case "Layers":
        return Layers;
      default:
        return Cpu;
    }
  };

  const isServicesActive = pathname === "/fields" || pathname.startsWith("/fields");
  const isWorkActive = pathname === "/projects";
  const isCaseStudiesActive = pathname === "/case-studies";
  const isHowItWorksActive = pathname === "/how-it-works";
  const isAboutActive = pathname === "/" || pathname === "/about";
  const isContactActive = pathname === "/contact";

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-[#e4e4e7] bg-white/95 backdrop-blur-md transition-all">
        <div className="container-custom">
          <div className="flex items-center justify-between h-20">
            
            {/* 1. Brand Logo */}
            <Link href="/" className="flex items-center group shrink-0">
              <Image
                src="/NEXTTECHGEN logo design transparent_092205.png"
                alt="The NextTechGen Foundation"
                width={712}
                height={247}
                priority
                className="h-11 w-auto object-contain group-hover:scale-[1.02] transition-transform"
              />
            </Link>

            {/* 2. Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
              {/* About (Company Landing) */}
              <Link
                href="/"
                className={`text-sm font-semibold transition-colors ${
                  isAboutActive
                    ? "text-[#171717] font-bold"
                    : "text-slate-600 hover:text-[#52525b]"
                }`}
              >
                About
              </Link>

              {/* Services Dropdown */}
              <div className="relative" ref={servicesRef}>
                <button
                  type="button"
                  onClick={() => setServicesDropdownOpen((prev) => !prev)}
                  className={`text-sm font-semibold transition-colors flex items-center gap-1.5 cursor-pointer ${
                    isServicesActive
                      ? "text-[#171717] font-bold"
                      : "text-slate-600 hover:text-[#52525b]"
                  }`}
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      servicesDropdownOpen ? "rotate-180 text-[#52525b]" : "text-slate-400"
                    }`}
                  />
                </button>

                {servicesDropdownOpen && (
                  <div className="absolute top-full left-0 mt-3 w-84 bg-white rounded-2xl shadow-2xl border border-[#e4e4e7] p-2.5 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                    <div className="px-3 py-2 border-b border-[#e4e4e7] mb-1 flex items-center justify-between">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-[#71717a]">
                        The 7 Core Disciplines
                      </span>
                      <Link
                        href="/fields"
                        className="text-[11px] font-bold text-[#1b4965] hover:text-[#5fa8d3] hover:underline"
                        onClick={() => setServicesDropdownOpen(false)}
                      >
                        All Services →
                      </Link>
                    </div>

                    <div className="space-y-0.5">
                      {CORE_FIELDS.map((f) => {
                        const Icon = getFieldIcon(f.iconName);
                        return (
                          <Link
                            key={f.id}
                            href={`/fields?category=${encodeURIComponent(f.category)}`}
                            onClick={() => setServicesDropdownOpen(false)}
                            className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-[#e4e4e7]/30 transition-colors group"
                          >
                            <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 bg-[#e4e4e7] text-[#171717] border border-[#d4d4d8]">
                              <Icon className="h-3.5 w-3.5" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-1">
                                <span className="text-xs font-bold text-[#171717] group-hover:text-[#52525b] transition-colors truncate">
                                  {f.name}
                                </span>
                              </div>
                              <span className="text-[10px] text-slate-500 block truncate">
                                {f.tagline}
                              </span>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Our Work */}
              <Link
                href="/projects"
                className={`text-sm font-semibold transition-colors ${
                  isWorkActive
                    ? "text-[#171717] font-bold"
                    : "text-slate-600 hover:text-[#52525b]"
                }`}
              >
                Our Work
              </Link>

              {/* Case Studies */}
              <Link
                href="/case-studies"
                className={`text-sm font-semibold transition-colors ${
                  isCaseStudiesActive
                    ? "text-[#171717] font-bold"
                    : "text-slate-600 hover:text-[#52525b]"
                }`}
              >
                Case Studies
              </Link>

              {/* How It Works */}
              <Link
                href="/how-it-works"
                className={`text-sm font-semibold transition-colors ${
                  isHowItWorksActive
                    ? "text-[#171717] font-bold"
                    : "text-slate-600 hover:text-[#52525b]"
                }`}
              >
                How It Works
              </Link>

              {/* Contact */}
              <Link
                href="/contact"
                className={`text-sm font-semibold transition-colors ${
                  isContactActive
                    ? "text-[#171717] font-bold"
                    : "text-slate-600 hover:text-[#52525b]"
                }`}
              >
                Contact
              </Link>
            </nav>

            {/* 3. Right Action Buttons */}
            <div className="hidden lg:flex items-center gap-3 shrink-0">
              {/* Primary CTA Button: Get an estimate -> */}
              <button
                type="button"
                onClick={onOpenConsultationModal}
                className="px-6 py-2.5 rounded-full bg-[#171717] hover:bg-[#0a0a0a] active:bg-[#000000] text-white text-xs font-semibold shadow-md shadow-[#171717]/20 hover:shadow-lg hover:shadow-[#171717]/30 transition-all flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <span>Get an estimate</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#5fa8d3]" />
              </button>
            </div>

            {/* 4. Mobile Menu Trigger */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                type="button"
                onClick={onOpenConsultationModal}
                className="px-4 py-2 bg-[#171717] text-white text-xs font-bold rounded-full shadow-xs whitespace-nowrap"
              >
                Estimate
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="p-2 text-slate-700 hover:text-[#171717] hover:bg-[#e4e4e7]/30 rounded-lg transition-colors cursor-pointer"
                aria-label="Open mobile navigation menu"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <MobileNavDrawer
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onOpenProjectModal={onOpenProjectModal}
        onOpenConsultationModal={onOpenConsultationModal}
        onOpenSolutionFinder={onOpenSolutionFinder}
      />
    </>
  );
}
