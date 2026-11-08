"use client";

import React from "react";
import Link from "next/link";
import { Cpu, Mail, Phone, MapPin } from "lucide-react";
import { NewsletterForm } from "./NewsletterForm";

interface FooterProps {
  onOpenProjectModal: () => void;
  onOpenConsultationModal: () => void;
}

export function Footer({ onOpenProjectModal, onOpenConsultationModal }: FooterProps) {
  return (
    <footer className="bg-white text-slate-700 border-t border-[#cae9ff]">
      <div className="container-custom pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-[#cae9ff]">
          {/* Col 1: Brand & Bio (4 cols) */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="flex items-center gap-3 group inline-flex">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-[#1b4965] to-[#5fa8d3] flex items-center justify-center text-white shadow-sm shadow-[#1b4965]/20 group-hover:scale-105 transition-transform">
                <Cpu className="h-5 w-5 text-[#bee9e8]" />
              </div>
              <div>
                <span className="font-extrabold text-xl tracking-tight text-[#1b4965] block group-hover:text-[#5fa8d3] transition-colors">
                  The NextTechGen Foundation
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#62b6cb]">
                  7 Core Technology Disciplines
                </span>
              </div>
            </Link>

            <p className="text-xs text-slate-500 leading-relaxed max-w-sm">
              Advancing technological frontiers from high-performance web applications and cybersecurity to connected IoT, robotics, ML, AI, and custom hardware engineering.
            </p>

            <div className="space-y-2 text-xs text-slate-600">
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#5fa8d3] shrink-0" />
                <span>foundation@nexttechgen.org</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#5fa8d3] shrink-0" />
                <span>+1 (800) 555-0199 (Mon - Fri, 9am - 6pm UTC)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-[#5fa8d3] shrink-0" />
                <span>Global Engineering Hubs &amp; Hardware Prototyping Labs</span>
              </div>
            </div>
          </div>

          {/* Col 2: The 7 Core Fields (2 cols) */}
          <div className="lg:col-span-2 space-y-3.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#1b4965]">
              7 Core Fields
            </h4>
            <ul className="space-y-2 text-xs text-slate-600">
              <li>
                <Link
                  href="/fields?category=Web%20Development"
                  className="hover:text-[#5fa8d3] transition-colors text-left flex items-center justify-between gap-1"
                >
                  <span>Web Development</span>
                  <span className="text-[10px] text-[#62b6cb]">Field 01</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/fields?category=Cybersecurity"
                  className="hover:text-[#5fa8d3] transition-colors text-left flex items-center justify-between gap-1"
                >
                  <span>Cybersecurity</span>
                  <span className="text-[10px] text-[#62b6cb]">Field 02</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/fields?category=IoT"
                  className="hover:text-[#5fa8d3] transition-colors text-left flex items-center justify-between gap-1"
                >
                  <span>IoT Telemetry</span>
                  <span className="text-[10px] text-[#62b6cb]">Field 03</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/fields?category=Robotics"
                  className="hover:text-[#5fa8d3] transition-colors text-left flex items-center justify-between gap-1"
                >
                  <span>Robotics</span>
                  <span className="text-[10px] text-[#62b6cb]">Field 04</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/fields?category=ML"
                  className="hover:text-[#5fa8d3] transition-colors text-left flex items-center justify-between gap-1"
                >
                  <span>Machine Learning</span>
                  <span className="text-[10px] text-[#62b6cb]">Field 05</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/fields?category=AI"
                  className="hover:text-[#5fa8d3] transition-colors text-left flex items-center justify-between gap-1"
                >
                  <span>Artificial Intelligence</span>
                  <span className="text-[10px] text-[#62b6cb]">Field 06</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/fields?category=Hardware"
                  className="hover:text-[#5fa8d3] transition-colors text-left flex items-center justify-between gap-1"
                >
                  <span>Embedded Hardware</span>
                  <span className="text-[10px] text-[#62b6cb]">Field 07</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Quick Navigation (3 cols) */}
          <div className="lg:col-span-3 space-y-3.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#1b4965]">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs text-slate-600">
              <li>
                <Link href="/" className="hover:text-[#5fa8d3] transition-colors">
                  Home Overview
                </Link>
              </li>
              <li>
                <Link href="/evolution" className="hover:text-[#5fa8d3] transition-colors">
                  Web → IoT Strategic Pipeline
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-[#5fa8d3] transition-colors">
                  Interactive Hosted Projects
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#5fa8d3] transition-colors">
                  About the Foundation
                </Link>
              </li>
              <li>
                <Link href="/case-studies" className="hover:text-[#5fa8d3] transition-colors">
                  Enterprise Case Studies
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="hover:text-[#5fa8d3] transition-colors">
                  How It Works &amp; Methodology
                </Link>
              </li>
              <li>
                <Link href="/insights" className="hover:text-[#5fa8d3] transition-colors">
                  Engineering Insights &amp; Research
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#5fa8d3] transition-colors">
                  Contact &amp; Proposal Briefs
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Newsletter & Community (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <NewsletterForm />
          </div>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} The NextTechGen Foundation. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/about" className="hover:text-[#1b4965] transition-colors">
              About Foundation
            </Link>
            <Link href="/contact" className="hover:text-[#1b4965] transition-colors">
              Contact &amp; Inquiries
            </Link>
            <a href="#" className="hover:text-[#1b4965] transition-colors">
              Zero-Trust Security
            </a>
            <a href="#" className="hover:text-[#1b4965] transition-colors">
              Open Science Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
