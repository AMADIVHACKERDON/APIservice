"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Globe,
  ShieldCheck,
  Wifi,
  Bot,
  BarChart3,
  Sparkles,
  Layers,
  ArrowRight,
  CheckCircle2,
  Terminal,
  Activity,
  Sliders,
  Cpu,
  RefreshCw,
  Zap,
  Lock,
  Play,
  Pause,
  AlertTriangle,
  Compass,
  Check,
  Calendar,
} from "lucide-react";
import { CORE_FIELDS, CoreFieldId, ServiceItem } from "@/components/home-page/data/mock-data";

interface SevenFieldsCustomerExperienceProps {
  onOpenProjectModal: (service?: ServiceItem | null) => void;
  onOpenConsultationModal: () => void;
}

export function SevenFieldsCustomerExperience({
  onOpenProjectModal,
  onOpenConsultationModal,
}: SevenFieldsCustomerExperienceProps) {
  const [activeFieldId, setActiveFieldId] = useState<CoreFieldId>("web-development");

  // Web Dev Experience States
  const [webPreset, setWebPreset] = useState<"saas" | "fintech" | "mobile">("saas");
  const [offlineSync, setOfflineSync] = useState(true);
  const [highThroughput, setHighThroughput] = useState(false);
  const [biometricAuth, setBiometricAuth] = useState(true);

  // Cybersecurity Experience States
  const [auditRunning, setAuditRunning] = useState(false);
  const [auditComplete, setAuditComplete] = useState(false);
  const [mtlsVerified, setMtlsVerified] = useState(true);

  // IoT Experience States
  const [iotStreaming, setIotStreaming] = useState(true);
  const [iotFreq, setIotFreq] = useState<10 | 50 | 100>(50);
  const [iotAnomalyTriggered, setIotAnomalyTriggered] = useState(false);
  const [iotPackets, setIotPackets] = useState<
    { id: string; time: string; temp: number; vib: number; latency: number }[]
  >([]);

  // Robotics Experience States
  const [roverState, setRoverState] = useState<"holding" | "forward" | "left" | "right">("holding");
  const [obstacleDistance, setObstacleDistance] = useState(3.4);
  const [slamRerouteActive, setSlamRerouteActive] = useState(false);

  // ML Experience States
  const [mlThreshold, setMlThreshold] = useState(82);
  const [mlShockActive, setMlShockActive] = useState(false);
  const [mlResult, setMlResult] = useState<{
    anomalyScore: number;
    status: "Normal Pattern" | "Micro-Fracture Detected";
    leadTime: string;
  }>({
    anomalyScore: 12.4,
    status: "Normal Pattern",
    leadTime: "No degradation projected",
  });

  // AI Experience States
  const [aiScenario, setAiScenario] = useState<"compliance" | "logistics" | "copilot">("compliance");
  const [agentStep, setAgentStep] = useState<1 | 2 | 3>(3);
  const [aiSimulating, setAiSimulating] = useState(false);

  // Hardware Experience States
  const [pcbLayer, setPcbLayer] = useState<1 | 2 | 3 | 4>(1);
  const [hardwareTesting, setHardwareTesting] = useState(false);
  const [hardwareTestResults, setHardwareTestResults] = useState({
    vRail: "3.30V (Nominal)",
    clockJitter: "11.2 ps",
    cryptoElement: "ATECC608A Root-of-Trust Verified",
  });

  // Telemetry stream generator for IoT
  useEffect(() => {
    if (!iotStreaming) return;
    const interval = setInterval(() => {
      const now = new Date();
      const timeStr = now.toTimeString().split(" ")[0] + "." + String(now.getMilliseconds()).padStart(3, "0");
      const baseTemp = iotAnomalyTriggered ? 52.4 : 38.6;
      const baseVib = iotAnomalyTriggered ? 0.384 : 0.042;
      const jitter = (Math.random() - 0.5) * 0.4;
      const vibJitter = (Math.random() - 0.5) * 0.01;

      setIotPackets((prev) => [
        {
          id: Math.random().toString(36).substring(2, 7).toUpperCase(),
          time: timeStr,
          temp: parseFloat((baseTemp + jitter).toFixed(1)),
          vib: parseFloat((baseVib + vibJitter).toFixed(3)),
          latency: Math.floor(16 + Math.random() * 8),
        },
        ...prev.slice(0, 4),
      ]);
    }, 1000 / (iotFreq === 10 ? 1 : iotFreq === 50 ? 2 : 4));

    return () => clearInterval(interval);
  }, [iotStreaming, iotFreq, iotAnomalyTriggered]);

  const activeField = CORE_FIELDS.find((f) => f.id === activeFieldId) || CORE_FIELDS[0];

  const handleAuditScan = () => {
    setAuditRunning(true);
    setAuditComplete(false);
    setTimeout(() => {
      setAuditRunning(false);
      setAuditComplete(true);
    }, 1200);
  };

  const handleSimulateAiAgents = () => {
    setAiSimulating(true);
    setAgentStep(1);
    setTimeout(() => setAgentStep(2), 500);
    setTimeout(() => {
      setAgentStep(3);
      setAiSimulating(false);
    }, 1100);
  };

  const handleMlShock = () => {
    setMlShockActive(true);
    setMlResult({
      anomalyScore: 94.7,
      status: "Micro-Fracture Detected",
      leadTime: "18-21 days before bearing seizure",
    });
    setTimeout(() => {
      setMlShockActive(false);
    }, 4000);
  };

  const handleHardwareTest = () => {
    setHardwareTesting(true);
    setTimeout(() => {
      setHardwareTesting(false);
      setHardwareTestResults({
        vRail: "3.31V (Optimal)",
        clockJitter: "9.8 ps (High-Precision)",
        cryptoElement: "Hardware Root-of-Trust Certified",
      });
    }, 900);
  };

  return (
    <section id="customer-experience" className="container-custom space-y-12">
      {/* 1. Header with Badge & Title */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#e4e4e7] text-[#171717] border border-[#d4d4d8] text-xs font-bold font-mono uppercase tracking-wider">
          <span>✦</span>
          <span>INTERACTIVE CUSTOMER EXPERIENCE</span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#171717] leading-[1.08]">
          Experience Each of Our 7 Technology Fields
        </h2>
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
          Interact with live architecture simulations, toggle critical engineering parameters, and preview what you receive when collaborating with our in-house foundation team.
        </p>
      </div>

      {/* 2. Horizontal Field Switcher Tabs (01 to 07 with icons & continent tags) */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
        {CORE_FIELDS.map((field, idx) => {
          const isActive = field.id === activeFieldId;
          const numStr = String(idx + 1).padStart(2, "0");

          return (
            <button
              key={field.id}
              onClick={() => setActiveFieldId(field.id)}
              className={`shrink-0 flex items-center gap-3 px-4 sm:px-5 py-3 rounded-2xl border text-xs font-bold transition-all cursor-pointer ${
                isActive
                  ? "bg-[#171717] text-white border-[#171717] shadow-md shadow-[#171717]/20"
                  : "bg-white text-slate-600 border-[#e4e4e7] hover:border-[#71717a] hover:bg-[#e4e4e7]/20"
              }`}
            >
              <span
                className={`text-[10px] font-mono px-1.5 py-0.5 rounded-md ${
                  isActive ? "bg-white/20 text-[#d4d4d8]" : "bg-[#e4e4e7]/60 text-[#171717]"
                }`}
              >
                {numStr}
              </span>
              <span className="whitespace-nowrap">{field.name}</span>
              <span
                className={`text-[10px] hidden md:inline px-2 py-0.5 rounded-full ${
                  isActive ? "bg-[#52525b]/30 text-[#d4d4d8]" : "bg-[#d4d4d8]/40 text-[#71717a]"
                }`}
              >
                {field.targetMarket.region}
              </span>
            </button>
          );
        })}
      </div>

      {/* 3. Main Interactive Experience Card: Two-Column Layout */}
      <div className="bg-white rounded-3xl border border-[#e4e4e7] p-6 sm:p-8 lg:p-10 shadow-sm relative overflow-hidden">
        {/* Subtle background ambient wash */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#e4e4e7]/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Field Overview & Customer Solution Scope */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-[#52525b] bg-[#e4e4e7]/60 px-2.5 py-1 rounded-full border border-[#d4d4d8]">
                  DISCIPLINE {String(CORE_FIELDS.findIndex((f) => f.id === activeFieldId) + 1).padStart(2, "0")}
                </span>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#d4d4d8]/60 text-[#171717] border border-[#d4d4d8]">
                  Hub: {activeField.targetMarket.region}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black text-[#171717] tracking-tight leading-tight">
                {activeField.name}
              </h3>
              <p className="text-sm font-semibold text-[#71717a]">
                {activeField.tagline}
              </p>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              {activeField.description}
            </p>

            {/* Bridge to IoT / Physical hardware context */}
            <div className="p-4 rounded-2xl bg-[#e4e4e7]/20 border border-[#d4d4d8] space-y-1">
              <span className="text-[10px] font-mono uppercase font-bold text-[#171717] flex items-center gap-1.5">
                <Zap className="h-3 w-3 text-[#52525b]" />
                <span>Foundational Cross-Field Integration</span>
              </span>
              <p className="text-xs text-slate-600 leading-relaxed">
                {activeField.bridgeToIoT}
              </p>
            </div>

            {/* Key Deliverables & Commercial Specs */}
            <div className="space-y-2 pt-2">
              <span className="text-[11px] font-mono uppercase font-bold text-[#71717a] tracking-wider block">
                Standard Customer Deliverables
              </span>
              <div className="space-y-1.5 text-xs text-slate-700">
                {activeField.subDisciplines[0]?.deliverables.slice(0, 3).map((item, dIdx) => (
                  <div key={dIdx} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#52525b] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Direct Customer Action CTAs */}
            <div className="flex flex-wrap gap-3 pt-4 border-t border-[#e4e4e7]">
              <button
                type="button"
                onClick={() => onOpenProjectModal(activeField.subDisciplines[0] || null)}
                className="px-6 py-3 bg-[#171717] hover:bg-[#0a0a0a] text-white text-xs font-bold rounded-full shadow-md shadow-[#171717]/20 transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>Start {activeField.shortTitle} Project Brief</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#d4d4d8]" />
              </button>
              <button
                type="button"
                onClick={onOpenConsultationModal}
                className="px-5 py-3 bg-white hover:bg-[#e4e4e7]/30 text-[#171717] border border-[#d4d4d8] text-xs font-bold rounded-full transition-all flex items-center gap-2 cursor-pointer"
              >
                <Calendar className="h-3.5 w-3.5 text-[#52525b]" />
                <span>Book Consultation</span>
              </button>
            </div>
          </div>

          {/* Right Column: Tailored Interactive Customer Simulator for each of the 7 Fields */}
          <div className="lg:col-span-7 bg-slate-900 rounded-3xl p-6 sm:p-7 text-white border border-slate-800 shadow-xl space-y-6">
            
            {/* Top Bar of the Interactive Console */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">
                  Live Interactive Customer Console
                </span>
              </div>
              <span className="text-[11px] font-mono text-cyan-400 bg-cyan-950/80 px-2.5 py-0.5 rounded-md border border-cyan-800/50">
                {activeField.shortTitle}.v4.runtime
              </span>
            </div>

            {/* 1. WEB DEVELOPMENT SIMULATOR */}
            {activeFieldId === "web-development" && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-bold text-slate-300">Architecture Configuration:</span>
                  <div className="flex gap-1.5 p-1 bg-slate-800/80 rounded-xl border border-slate-700">
                    <button
                      onClick={() => setWebPreset("saas")}
                      className={`px-3 py-1 text-[11px] font-bold rounded-lg transition-colors cursor-pointer ${
                        webPreset === "saas" ? "bg-[#52525b] text-slate-900" : "text-slate-400 hover:text-white"
                      }`}
                    >
                      B2B SaaS Portal
                    </button>
                    <button
                      onClick={() => setWebPreset("fintech")}
                      className={`px-3 py-1 text-[11px] font-bold rounded-lg transition-colors cursor-pointer ${
                        webPreset === "fintech" ? "bg-[#52525b] text-slate-900" : "text-slate-400 hover:text-white"
                      }`}
                    >
                      Fintech Checkout
                    </button>
                    <button
                      onClick={() => setWebPreset("mobile")}
                      className={`px-3 py-1 text-[11px] font-bold rounded-lg transition-colors cursor-pointer ${
                        webPreset === "mobile" ? "bg-[#52525b] text-slate-900" : "text-slate-400 hover:text-white"
                      }`}
                    >
                      Mobile Control Plane
                    </button>
                  </div>
                </div>

                {/* Interactive Toggles */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <button
                    onClick={() => setOfflineSync(!offlineSync)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      offlineSync
                        ? "bg-emerald-950/40 border-emerald-500/50 text-emerald-200"
                        : "bg-slate-800/50 border-slate-700 text-slate-400"
                    }`}
                  >
                    <div className="text-[10px] font-mono uppercase text-slate-400">PWA Sync</div>
                    <div className="text-xs font-bold mt-1">Offline Cache: {offlineSync ? "Enabled" : "Disabled"}</div>
                  </button>

                  <button
                    onClick={() => setHighThroughput(!highThroughput)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      highThroughput
                        ? "bg-cyan-950/40 border-cyan-500/50 text-cyan-200"
                        : "bg-slate-800/50 border-slate-700 text-slate-400"
                    }`}
                  >
                    <div className="text-[10px] font-mono uppercase text-slate-400">API Gateway</div>
                    <div className="text-xs font-bold mt-1">{highThroughput ? "14,800 req/s" : "1,200 req/s"}</div>
                  </button>

                  <button
                    onClick={() => setBiometricAuth(!biometricAuth)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      biometricAuth
                        ? "bg-purple-950/40 border-purple-500/50 text-purple-200"
                        : "bg-slate-800/50 border-slate-700 text-slate-400"
                    }`}
                  >
                    <div className="text-[10px] font-mono uppercase text-slate-400">Security</div>
                    <div className="text-xs font-bold mt-1">Passkey WebAuthn</div>
                  </button>
                </div>

                {/* Live Core Web Vitals Benchmark */}
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                    <span>Performance Benchmark (Lighthouse / Core Web Vitals)</span>
                    <span className="text-emerald-400 font-bold">100 / 100</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="p-2 bg-slate-900 rounded-lg">
                      <div className="text-[10px] text-slate-400">LCP</div>
                      <div className="text-sm font-bold text-emerald-400">0.72s</div>
                    </div>
                    <div className="p-2 bg-slate-900 rounded-lg">
                      <div className="text-[10px] text-slate-400">FID</div>
                      <div className="text-sm font-bold text-emerald-400">1.4ms</div>
                    </div>
                    <div className="p-2 bg-slate-900 rounded-lg">
                      <div className="text-[10px] text-slate-400">TTFB (Edge)</div>
                      <div className="text-sm font-bold text-cyan-400">{highThroughput ? "18ms" : "42ms"}</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 2. CYBERSECURITY SIMULATOR */}
            {activeFieldId === "cybersecurity" && (
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-white">ACSC Essential Eight Compliance Audit</h4>
                    <p className="text-xs text-slate-400">Australian sovereign security posture simulation</p>
                  </div>
                  <button
                    onClick={handleAuditScan}
                    disabled={auditRunning}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    <RefreshCw className={`h-3.5 w-3.5 ${auditRunning ? "animate-spin" : ""}`} />
                    <span>{auditRunning ? "Auditing Perimeter..." : "Run Posture Scan"}</span>
                  </button>
                </div>

                {/* Audit Checklist Items */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-mono">
                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between">
                    <span className="text-slate-300">Application Whitelisting</span>
                    <span className="text-emerald-400 font-bold flex items-center gap-1">
                      <Check className="h-3 w-3" /> ML-3 Certified
                    </span>
                  </div>
                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between">
                    <span className="text-slate-300">mTLS 1.3 Handshake</span>
                    <span className="text-emerald-400 font-bold flex items-center gap-1">
                      <Check className="h-3 w-3" /> X.509 Hardware
                    </span>
                  </div>
                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between">
                    <span className="text-slate-300">Patch OS &amp; Micro-Code</span>
                    <span className="text-emerald-400 font-bold flex items-center gap-1">
                      <Check className="h-3 w-3" /> Zero Day Shield
                    </span>
                  </div>
                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between">
                    <span className="text-slate-300">Multi-Factor Biometrics</span>
                    <span className="text-emerald-400 font-bold flex items-center gap-1">
                      <Check className="h-3 w-3" /> FIDO2 Enforced
                    </span>
                  </div>
                </div>

                {/* Simulated Cryptographic Token Visualizer */}
                <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800 font-mono text-[11px] space-y-1.5">
                  <div className="flex items-center justify-between text-slate-400">
                    <span>Cryptographic Session Handshake</span>
                    <span className="text-cyan-400">AES-256-GCM</span>
                  </div>
                  <p className="text-emerald-400 truncate">
                    HASH: 9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08
                  </p>
                </div>
              </div>
            )}

            {/* 3. IOT SIMULATOR */}
            {activeFieldId === "iot" && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIotStreaming(!iotStreaming)}
                      className={`p-2 rounded-lg border text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
                        iotStreaming
                          ? "bg-emerald-950/60 border-emerald-500/50 text-emerald-300"
                          : "bg-slate-800 border-slate-700 text-slate-400"
                      }`}
                    >
                      {iotStreaming ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                      <span>{iotStreaming ? "Stream Active" : "Stream Paused"}</span>
                    </button>
                    <span className="text-xs text-slate-400">MQTT 5.0 Broker Ingestion</span>
                  </div>

                  <div className="flex items-center gap-1 bg-slate-800/80 p-1 rounded-lg text-[10px] font-mono">
                    <span className="text-slate-400 px-1">RATE:</span>
                    {([10, 50, 100] as const).map((freq) => (
                      <button
                        key={freq}
                        onClick={() => setIotFreq(freq)}
                        className={`px-2 py-0.5 rounded cursor-pointer ${
                          iotFreq === freq ? "bg-cyan-500 text-slate-900 font-bold" : "text-slate-400"
                        }`}
                      >
                        {freq}Hz
                      </button>
                    ))}
                  </div>
                </div>

                {/* Anomaly Trigger Button */}
                <div className="flex items-center justify-between p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-xs text-slate-300">Simulate Industrial Factory Anomaly:</span>
                  <button
                    onClick={() => {
                      setIotAnomalyTriggered(!iotAnomalyTriggered);
                      setTimeout(() => setIotAnomalyTriggered(false), 3000);
                    }}
                    className={`px-3 py-1 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                      iotAnomalyTriggered
                        ? "bg-red-500 text-white"
                        : "bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30"
                    }`}
                  >
                    {iotAnomalyTriggered ? "Anomaly Injected!" : "Inject Vibration Spike"}
                  </button>
                </div>

                {/* Real-time MQTT Packet Stream Log */}
                <div className="bg-black/90 p-3 rounded-xl border border-slate-800 font-mono text-[11px] space-y-1.5 h-36 overflow-hidden">
                  <div className="text-slate-500 text-[10px] border-b border-slate-800 pb-1">
                    TOPIC: sensors/asia/shanghai-port-04 (Sub-second telemetry frames)
                  </div>
                  {iotPackets.map((pkt) => (
                    <div
                      key={pkt.id}
                      className={`flex items-center justify-between transition-opacity ${
                        iotAnomalyTriggered ? "text-red-400 font-bold" : "text-emerald-400"
                      }`}
                    >
                      <span>[{pkt.time}] NODE-{pkt.id}</span>
                      <span>TEMP: {pkt.temp}°C</span>
                      <span>VIB: {pkt.vib}g</span>
                      <span className="text-cyan-400">{pkt.latency}ms</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4. ROBOTICS SIMULATOR */}
            {activeFieldId === "robotics" && (
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-white">ROS 2 Autonomous Tele-Operation Console</h4>
                    <p className="text-xs text-slate-400">TerraRover agricultural field robotics</p>
                  </div>
                  <span className="text-xs font-mono text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded-md border border-emerald-800">
                    SLAM: Locked (±0.02m)
                  </span>
                </div>

                {/* Drive Controls & Simulated Waypoint Actions */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                  <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 flex flex-col items-center space-y-2">
                    <span className="text-[10px] font-mono uppercase text-slate-400">Drive Control</span>
                    <div className="grid grid-cols-3 gap-1.5 w-32">
                      <div />
                      <button
                        onClick={() => setRoverState("forward")}
                        className="p-2 bg-slate-800 hover:bg-[#52525b] hover:text-slate-900 rounded-lg text-xs font-bold text-center cursor-pointer"
                      >
                        ▲
                      </button>
                      <div />
                      <button
                        onClick={() => setRoverState("left")}
                        className="p-2 bg-slate-800 hover:bg-[#52525b] hover:text-slate-900 rounded-lg text-xs font-bold text-center cursor-pointer"
                      >
                        ◀
                      </button>
                      <button
                        onClick={() => setRoverState("holding")}
                        className="p-2 bg-red-950 text-red-400 hover:bg-red-800 hover:text-white rounded-lg text-xs font-bold text-center cursor-pointer"
                      >
                        ■
                      </button>
                      <button
                        onClick={() => setRoverState("right")}
                        className="p-2 bg-slate-800 hover:bg-[#52525b] hover:text-slate-900 rounded-lg text-xs font-bold text-center cursor-pointer"
                      >
                        ▶
                      </button>
                    </div>
                    <span className="text-[10px] font-mono text-cyan-400">Status: {roverState.toUpperCase()}</span>
                  </div>

                  {/* Obstacle Distance & SLAM Status */}
                  <div className="space-y-3 p-4 bg-slate-950 rounded-2xl border border-slate-800 text-xs font-mono">
                    <div className="flex justify-between">
                      <span className="text-slate-400">LiDAR Proximity:</span>
                      <span className="text-amber-400 font-bold">{obstacleDistance.toFixed(1)} meters</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Solar Array:</span>
                      <span className="text-emerald-400 font-bold">94W Charging</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Satellite Latency:</span>
                      <span className="text-cyan-400 font-bold">28ms</span>
                    </div>
                    <button
                      onClick={() => {
                        setSlamRerouteActive(true);
                        setObstacleDistance(5.2);
                        setTimeout(() => setSlamRerouteActive(false), 2500);
                      }}
                      className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-lg cursor-pointer"
                    >
                      {slamRerouteActive ? "Autonomous Reroute Active!" : "Test SLAM Obstacle Avoidance"}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* 5. MACHINE LEARNING SIMULATOR */}
            {activeFieldId === "ml" && (
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-white">Sub-Zero Acoustic Telemetry Predictor</h4>
                    <p className="text-xs text-slate-400">Antarctic climate research &amp; anomaly forecasting</p>
                  </div>
                  <button
                    onClick={handleMlShock}
                    className="px-3.5 py-1.5 bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold rounded-xl transition-colors cursor-pointer"
                  >
                    Inject Fracture Signal
                  </button>
                </div>

                {/* Simulated Signal Visualizer */}
                <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-3 font-mono">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>Acoustic Frequency Spectrum</span>
                    <span className="text-violet-400">Edge ONNX Inferencing (&lt;4ms)</span>
                  </div>
                  <div className="h-16 flex items-end justify-between gap-1 px-2 py-1 bg-black/60 rounded-lg">
                    {Array.from({ length: 24 }).map((_, i) => {
                      const h = mlShockActive
                        ? Math.sin(i * 0.8) * 40 + 40
                        : Math.sin(i * 0.4) * 20 + 25;
                      return (
                        <div
                          key={i}
                          style={{ height: `${h}%` }}
                          className={`w-full rounded-t transition-all duration-200 ${
                            mlShockActive ? "bg-red-500" : "bg-violet-500"
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>

                {/* Sensitivity Slider & Inferencing Outcome */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Detection Sensitivity:</span>
                      <span className="text-violet-300 font-bold">{mlThreshold}%</span>
                    </div>
                    <input
                      type="range"
                      min={60}
                      max={98}
                      value={mlThreshold}
                      onChange={(e) => setMlThreshold(Number(e.target.value))}
                      className="w-full accent-violet-500 cursor-pointer"
                    />
                  </div>

                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                    <span className="text-slate-400">Model Decision:</span>
                    <div className={`font-bold ${mlShockActive ? "text-red-400" : "text-emerald-400"}`}>
                      {mlResult.status} ({mlResult.anomalyScore}%)
                    </div>
                    <span className="text-[10px] text-slate-400 block">{mlResult.leadTime}</span>
                  </div>
                </div>
              </div>
            )}

            {/* 6. ARTIFICIAL INTELLIGENCE SIMULATOR */}
            {activeFieldId === "ai" && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h4 className="text-sm font-bold text-white">EU AI Act-Compliant Multi-Agent Swarm</h4>
                    <p className="text-xs text-slate-400">Cooperating enterprise agents with deterministic RAG</p>
                  </div>
                  <button
                    onClick={handleSimulateAiAgents}
                    disabled={aiSimulating}
                    className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Run Agent Swarm</span>
                  </button>
                </div>

                {/* 3 Cooperating Agent Stages */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-mono">
                  <div
                    className={`p-3 rounded-xl border transition-all ${
                      agentStep >= 1
                        ? "bg-purple-950/40 border-purple-500/60 text-purple-200"
                        : "bg-slate-950 border-slate-800 text-slate-500"
                    }`}
                  >
                    <div className="text-[10px] uppercase font-bold">Agent 1: Orchestrator</div>
                    <div className="text-xs font-bold mt-1">Decompose Brief</div>
                  </div>

                  <div
                    className={`p-3 rounded-xl border transition-all ${
                      agentStep >= 2
                        ? "bg-purple-950/40 border-purple-500/60 text-purple-200"
                        : "bg-slate-950 border-slate-800 text-slate-500"
                    }`}
                  >
                    <div className="text-[10px] uppercase font-bold">Agent 2: Specialist</div>
                    <div className="text-xs font-bold mt-1">Deterministic RAG</div>
                  </div>

                  <div
                    className={`p-3 rounded-xl border transition-all ${
                      agentStep >= 3
                        ? "bg-emerald-950/40 border-emerald-500/60 text-emerald-200"
                        : "bg-slate-950 border-slate-800 text-slate-500"
                    }`}
                  >
                    <div className="text-[10px] uppercase font-bold">Agent 3: Sovereign Guardrail</div>
                    <div className="text-xs font-bold mt-1">EU AI Act Cert</div>
                  </div>
                </div>

                {/* Output Compliance Verification Box */}
                <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs space-y-1.5">
                  <div className="flex items-center justify-between text-slate-400">
                    <span>Sovereignty Audit</span>
                    <span className="text-emerald-400 font-bold">0.0% Hallucination Rate</span>
                  </div>
                  <p className="text-slate-300 text-[11px] leading-relaxed">
                    All prompts and retrieved vectors are governed under zero-retention on public cloud servers, with verifiable cryptographic proof of citation.
                  </p>
                </div>
              </div>
            )}

            {/* 7. HARDWARE SIMULATOR */}
            {activeFieldId === "hardware" && (
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-white">4-Layer PCB Silicon &amp; Microcontroller Inspector</h4>
                    <p className="text-xs text-slate-400">ESP32-S3 bare-metal FreeRTOS architecture</p>
                  </div>
                  <button
                    onClick={handleHardwareTest}
                    disabled={hardwareTesting}
                    className="px-4 py-2 bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    <Cpu className="h-3.5 w-3.5" />
                    <span>{hardwareTesting ? "Testing Silicon..." : "Run Hardware Self-Test"}</span>
                  </button>
                </div>

                {/* PCB Layer Selector Tabs */}
                <div className="flex items-center gap-2 p-1 bg-slate-950 rounded-xl border border-slate-800 text-xs font-mono">
                  <span className="text-slate-400 px-2">PCB LAYER:</span>
                  {([1, 2, 3, 4] as const).map((layer) => (
                    <button
                      key={layer}
                      onClick={() => setPcbLayer(layer)}
                      className={`px-3 py-1 rounded-lg cursor-pointer transition-colors ${
                        pcbLayer === layer ? "bg-orange-500 text-slate-900 font-bold" : "text-slate-400"
                      }`}
                    >
                      Layer {layer}
                    </button>
                  ))}
                </div>

                {/* Silicon Diagnostics Metrics */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-mono">
                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                    <span className="text-[10px] text-slate-400">Power Rail Voltage</span>
                    <div className="text-sm font-bold text-emerald-400">{hardwareTestResults.vRail}</div>
                  </div>
                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                    <span className="text-[10px] text-slate-400">Clock Signal Jitter</span>
                    <div className="text-sm font-bold text-cyan-400">{hardwareTestResults.clockJitter}</div>
                  </div>
                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                    <span className="text-[10px] text-slate-400">Security Element</span>
                    <div className="text-sm font-bold text-purple-400 truncate">ATECC608A</div>
                  </div>
                </div>

                {/* Hardware Spec Summary */}
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-[11px] font-mono text-slate-400 flex items-center justify-between">
                  <span>Microcontroller: ESP32-S3 Dual-Core Xtensa LX7 @ 240MHz</span>
                  <span className="text-orange-400">IP67 Enclosure</span>
                </div>
              </div>
            )}

            {/* Bottom Status Ribbon */}
            <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-slate-400">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                <span>Production Architecture Verified</span>
              </span>
              <span className="text-slate-500">
                NextTechGen Foundation • Engineering Standards
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
