"use client";

import React, { useState } from "react";
import { X, Calendar, Clock, CheckCircle2, ArrowRight, User, Mail, MessageSquare } from "lucide-react";

interface BookConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TIME_SLOTS = [
  "09:00 AM",
  "10:30 AM",
  "01:00 PM",
  "02:30 PM",
  "04:00 PM",
];

const CONSULTATION_TYPES = [
  "Architecture & Tech Stack Review (30 min)",
  "New Project Scoping & Feasibility (45 min)",
  "AI & Machine Learning Strategy (30 min)",
  "Cloud Infrastructure & Security Audit (45 min)",
];

export function BookConsultationModal({
  isOpen,
  onClose,
}: BookConsultationModalProps) {
  const [selectedType, setSelectedType] = useState(CONSULTATION_TYPES[0]);
  const [selectedSlot, setSelectedSlot] = useState(TIME_SLOTS[1]);
  const [selectedDate, setSelectedDate] = useState("2026-10-20");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [bookingRef, setBookingRef] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;
    const randomRef = "BK-" + Math.floor(100000 + Math.random() * 900000);
    setBookingRef(randomRef);
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setName("");
    setEmail("");
    setCompany("");
    setNotes("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-[#cae9ff] overflow-hidden z-10 flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="p-6 bg-[#cae9ff]/30 border-b border-[#cae9ff] text-[#1b4965] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#1b4965] flex items-center justify-center text-[#bee9e8]">
              <Calendar className="h-5 w-5" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#5fa8d3] font-mono">
                1-on-1 Advisory
              </span>
              <h3 className="text-lg font-bold text-[#1b4965] tracking-tight">
                Book a Technical Consultation
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-[#1b4965] hover:bg-[#cae9ff]/50 rounded-full transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Consultation Type */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Consultation Focus
                </label>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="w-full p-2.5 text-xs sm:text-sm rounded-xl border border-[#cae9ff] bg-white font-medium text-[#1b4965] focus:outline-none focus:border-[#5fa8d3]"
                >
                  {CONSULTATION_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              {/* Date & Time Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#1b4965] uppercase tracking-wider mb-1.5 font-mono">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full p-2.5 text-xs sm:text-sm rounded-xl border border-[#cae9ff] text-[#1b4965] focus:outline-none focus:border-[#5fa8d3]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#1b4965] uppercase tracking-wider mb-1.5 font-mono">
                    Time Slot (UTC)
                  </label>
                  <select
                    value={selectedSlot}
                    onChange={(e) => setSelectedSlot(e.target.value)}
                    className="w-full p-2.5 text-xs sm:text-sm rounded-xl border border-[#cae9ff] bg-white text-[#1b4965] font-medium focus:outline-none focus:border-[#5fa8d3]"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Name & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Your Name *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      required
                      placeholder="Jane Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-xl border border-[#cae9ff] focus:outline-none focus:border-[#5fa8d3]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Work Email *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                    <input
                      type="email"
                      required
                      placeholder="jane@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-xl border border-[#cae9ff] focus:outline-none focus:border-[#5fa8d3]"
                    />
                  </div>
                </div>
              </div>

              {/* Company */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Company / Organization (Optional)
                </label>
                <input
                  type="text"
                  placeholder="Acme Corp"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full p-2.5 text-xs sm:text-sm rounded-xl border border-[#cae9ff] focus:outline-none focus:border-[#5fa8d3]"
                />
              </div>

              {/* Project Context */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  What would you like to discuss?
                </label>
                <textarea
                  rows={2}
                  placeholder="Share a brief summary of what you're building or looking to solve..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full p-2.5 text-xs sm:text-sm rounded-xl border border-[#cae9ff] focus:outline-none focus:border-[#5fa8d3]"
                />
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full py-3 bg-[#1b4965] hover:bg-[#102d3e] text-white font-bold text-xs sm:text-sm rounded-full shadow-md shadow-[#1b4965]/20 transition-all flex items-center justify-center gap-1.5 cursor-pointer mt-2"
              >
                <span>Confirm & Reserve Consultation</span>
                <ArrowRight className="h-4 w-4 text-[#bee9e8]" />
              </button>
            </form>
          ) : (
            /* Success confirmation screen */
            <div className="text-center py-6 space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#bee9e8]/50 text-[#1b4965] border border-[#bee9e8] flex items-center justify-center mx-auto">
                <CheckCircle2 className="h-8 w-8 text-[#5fa8d3]" />
              </div>
              <h4 className="text-xl font-bold text-[#1b4965]">
                Consultation Confirmed!
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed max-w-sm mx-auto">
                Your consultation has been reserved. A calendar invitation and Google Meet link have been sent to <strong>{email}</strong>.
              </p>

              <div className="p-4 rounded-2xl bg-[#cae9ff]/20 border border-[#cae9ff] text-left text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-500">Booking Reference:</span>
                  <span className="font-mono font-bold text-[#1b4965]">{bookingRef}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Topic:</span>
                  <span className="font-semibold text-[#1b4965]">{selectedType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Scheduled:</span>
                  <span className="font-semibold text-[#1b4965]">
                    {selectedDate} at {selectedSlot}
                  </span>
                </div>
              </div>

              <button
                onClick={handleReset}
                className="w-full py-2.5 bg-[#1b4965] hover:bg-[#102d3e] active:bg-[#0c2331] text-white font-bold text-xs rounded-full transition-all cursor-pointer shadow-md shadow-[#1b4965]/20"
              >
                Done
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

