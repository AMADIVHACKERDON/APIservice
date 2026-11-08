"use client";

import React, { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
  };

  return (
    <div className="space-y-3">
      <h4 className="text-xs font-bold uppercase tracking-wider text-[#1b4965]">
        Engineering &amp; Product Dispatch
      </h4>
      <p className="text-xs text-slate-500 leading-relaxed">
        Curated monthly briefings on architectural decisions, telemetry benchmarks, and silicon hardware.
      </p>

      {!subscribed ? (
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="email"
            required
            placeholder="Enter work email..."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 bg-white text-[#1b4965] placeholder:text-slate-400 text-xs px-4 py-2.5 rounded-full border border-[#cae9ff] focus:outline-none focus:border-[#5fa8d3] focus:ring-1 focus:ring-[#5fa8d3]"
          />
          <button
            type="submit"
            className="px-5 py-2.5 bg-[#1b4965] hover:bg-[#102d3e] active:bg-[#0c2331] text-[#bee9e8] rounded-full text-xs font-bold transition-colors flex items-center justify-center shrink-0 cursor-pointer shadow-xs"
            aria-label="Subscribe to newsletter"
          >
            <Send className="h-3.5 w-3.5" />
          </button>
        </form>
      ) : (
        <div className="p-3 bg-[#cae9ff]/60 border border-[#bee9e8] rounded-full flex items-center gap-2 text-xs text-[#1b4965] px-4">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#62b6cb]" />
          <span>Subscribed! Check your inbox for confirmation.</span>
        </div>
      )}
    </div>
  );
}
