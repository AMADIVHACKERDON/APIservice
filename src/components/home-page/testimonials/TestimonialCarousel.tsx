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
      <div className="bg-white rounded-3xl border border-[#e4e4e7] p-8 sm:p-12 shadow-sm relative overflow-hidden">
        {/* Quote mark watermark */}
        <Quote className="absolute top-6 right-8 h-20 w-20 text-[#e4e4e7]/30 -z-0 pointer-events-none" />

        <div className="relative z-10 space-y-6">
          {/* Star Rating & Service Tag */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex gap-1 text-[#52525b]">
              {[...Array(item.rating)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-[#52525b] text-[#52525b]" />
              ))}
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#171717] bg-[#e4e4e7] px-3.5 py-1 rounded-full border border-[#d4d4d8] font-mono">
              {item.service}
            </span>
          </div>

          {/* Feedback Quote */}
          <blockquote className="text-lg sm:text-xl lg:text-2xl font-medium text-[#171717] leading-relaxed">
            &ldquo;{item.feedback}&rdquo;
          </blockquote>

          {/* Author Details */}
          <div className="flex items-center justify-between pt-6 border-t border-[#e4e4e7]/60">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-full bg-[#171717] text-[#d4d4d8] flex items-center justify-center font-bold text-sm shadow-xs font-mono">
                {item.avatarText}
              </div>
              <div>
                <h4 className="text-sm sm:text-base font-bold text-[#171717]">
                  {item.name}
                </h4>
                <p className="text-xs text-slate-500">
                  {item.role} • <strong className="text-[#171717]">{item.company}</strong>
                </p>
              </div>
            </div>

            {/* Navigation buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={prevSlide}
                className="w-10 h-10 rounded-full bg-white hover:bg-[#e4e4e7]/30 text-[#171717] border border-[#e4e4e7] flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={nextSlide}
                className="w-10 h-10 rounded-full bg-white hover:bg-[#e4e4e7]/30 text-[#171717] border border-[#e4e4e7] flex items-center justify-center transition-colors cursor-pointer"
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
                ? "w-8 bg-[#171717]"
                : "w-2.5 bg-[#e4e4e7] hover:bg-[#52525b]"
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

