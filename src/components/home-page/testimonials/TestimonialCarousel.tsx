"use client";

import React, { useState } from "react";
import { TESTIMONIALS_DATA } from "../data/mock-data";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

export function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? TESTIMONIALS_DATA.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev === TESTIMONIALS_DATA.length - 1 ? 0 : prev + 1
    );
  };

  const item = TESTIMONIALS_DATA[currentIndex];

  return (
    <div className="relative max-w-4xl mx-auto">
      {/* Testimonial Card */}
      <div className="bg-white rounded-3xl border border-[#cae9ff] p-8 sm:p-12 shadow-sm relative overflow-hidden">
        {/* Quote mark watermark */}
        <Quote className="absolute top-6 right-8 h-20 w-20 text-[#cae9ff]/30 -z-0 pointer-events-none" />

        <div className="relative z-10 space-y-6">
          {/* Star Rating & Service Tag */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex gap-1 text-[#5fa8d3]">
              {[...Array(item.rating)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-[#5fa8d3] text-[#5fa8d3]" />
              ))}
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#1b4965] bg-[#cae9ff] px-3.5 py-1 rounded-full border border-[#bee9e8] font-mono">
              {item.service}
            </span>
          </div>

          {/* Feedback Quote */}
          <blockquote className="text-lg sm:text-xl lg:text-2xl font-medium text-[#1b4965] leading-relaxed">
            &ldquo;{item.feedback}&rdquo;
          </blockquote>

          {/* Author Details */}
          <div className="flex items-center justify-between pt-6 border-t border-[#cae9ff]/60">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-full bg-[#1b4965] text-[#bee9e8] flex items-center justify-center font-bold text-sm shadow-xs font-mono">
                {item.avatarText}
              </div>
              <div>
                <h4 className="text-sm sm:text-base font-bold text-[#1b4965]">
                  {item.name}
                </h4>
                <p className="text-xs text-slate-500">
                  {item.role} • <strong className="text-[#1b4965]">{item.company}</strong>
                </p>
              </div>
            </div>

            {/* Navigation buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={prevSlide}
                className="w-10 h-10 rounded-full bg-white hover:bg-[#cae9ff]/30 text-[#1b4965] border border-[#cae9ff] flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={nextSlide}
                className="w-10 h-10 rounded-full bg-white hover:bg-[#cae9ff]/30 text-[#1b4965] border border-[#cae9ff] flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Next testimonial"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Pagination Dots */}
      <div className="flex items-center justify-center gap-2 mt-6">
        {TESTIMONIALS_DATA.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`h-2.5 rounded-full transition-all cursor-pointer ${
              currentIndex === idx
                ? "w-8 bg-[#1b4965]"
                : "w-2.5 bg-[#cae9ff] hover:bg-[#5fa8d3]"
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

