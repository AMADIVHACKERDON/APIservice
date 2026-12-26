import React from "react";
import { ShieldCheck, Users, Zap, CheckCircle2 } from "lucide-react";

export function TrustBadges() {
  return (
    <div className="pt-8 border-t border-[#e4e4e7]/60">
      <p className="text-xs font-bold uppercase tracking-wider text-[#71717a] mb-3.5 font-mono">
        Trusted Engineering & Professional Delivery
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="flex items-center gap-2 text-slate-700">
          <CheckCircle2 className="h-4 w-4 text-[#52525b] shrink-0" />
          <span className="text-xs font-semibold text-[#171717]">Vetted Senior Specialists</span>
        </div>
        <div className="flex items-center gap-2 text-slate-700">
          <ShieldCheck className="h-4 w-4 text-[#52525b] shrink-0" />
          <span className="text-xs font-semibold text-[#171717]">SOC 2 & Security Standards</span>
        </div>
        <div className="flex items-center gap-2 text-slate-700">
          <Zap className="h-4 w-4 text-[#52525b] shrink-0" />
          <span className="text-xs font-semibold text-[#171717]">Milestone-Based Delivery</span>
        </div>
        <div className="flex items-center gap-2 text-slate-700">
          <Users className="h-4 w-4 text-[#52525b] shrink-0" />
          <span className="text-xs font-semibold text-[#171717]">Dedicated Project Team</span>
        </div>
      </div>
    </div>
  );
}

