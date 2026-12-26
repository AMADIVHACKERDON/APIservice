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
      <h4 className="text-xs font-bold uppercase tracking-wider text-[#171717]">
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
            className="flex-1 bg-white text-[#171717] placeholder:text-slate-400 text-xs px-4 py-2.5 rounded-full border border-[#e4e4e7] focus:outline-none focus:border-[#52525b] focus:ring-1 focus:ring-[#52525b]"
          />
          <button
            type="submit"
            className="px-5 py-2.5 bg-[#171717] hover:bg-[#0a0a0a] active:bg-[#000000] text-[#d4d4d8] rounded-full text-xs font-bold transition-colors flex items-center justify-center shrink-0 cursor-pointer shadow-xs"
            aria-label="Subscribe to newsletter"
          >
            <Send className="h-3.5 w-3.5" />
          </button>
        </form>
      ) : (
        <div className="p-3 bg-[#e4e4e7]/60 border border-[#d4d4d8] rounded-full flex items-center gap-2 text-xs text-[#171717] px-4">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#71717a]" />
          <span>Subscribed! Check your inbox for confirmation.</span>
        </div>
      )}
    </div>
  );
}
