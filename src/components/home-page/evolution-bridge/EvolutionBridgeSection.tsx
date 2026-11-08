"use client";

import React, { useState } from "react";
import {
  Globe,
  Wifi,
  Cpu,
  Layers,
  ArrowRight,
  ShieldCheck,
  Zap,
  Terminal,
  Activity,
  CheckCircle2,
} from "lucide-react";

interface EvolutionBridgeSectionProps {
  onSelectProject?: (projectId: string) => void;
}

interface EvolutionStage {
  step: string;
  id: string;
  title: string;
  subtitle: string;
  field: "Web Development" | "IoT" | "Hardware" | "Cybersecurity";
  icon: React.ComponentType<{ className?: string }>;
  accentColor: string;
  description: string;
  keyTechnologies: string[];
  codeSnippet: {
    language: string;
    filename: string;
    code: string;
  };
  connectedProjectId: string;
  connectedProjectTitle: string;
}

const STAGES: EvolutionStage[] = [
  {
    step: "01",
    id: "web-portal",
    title: "Web SaaS & Control Portal",
    subtitle: "Software Control Plane",
    field: "Web Development",
    icon: Globe,
    accentColor: "from-[#1b4965] to-[#5fa8d3]",
    description:
      "Modern full-stack web applications and responsive customer portals built with Next.js 16 and React 19. This is where operators view telematics, calibrate parameters, and issue operational commands.",
    keyTechnologies: ["Next.js 16", "React 19", "WebSockets", "Tailwind CSS", "TypeScript"],
    codeSnippet: {
      language: "typescript",
      filename: "useDeviceTelemetry.ts",
      code: `// NextTechGen Web Frontend Telemetry Hook
export function useDeviceTelemetry(deviceId: string) {
  const [telemetry, setTelemetry] = useState<SensorData | null>(null);
  
  useEffect(() => {
    const ws = new WebSocket(\`wss://api.nexttechgen.org/stream/\${deviceId}\`);
    ws.onmessage = (event) => setTelemetry(JSON.parse(event.data));
    return () => ws.close();
  }, [deviceId]);

  return telemetry;
}`,
    },
    connectedProjectId: "proj-fleet-dashboard",
    connectedProjectTitle: "NextTechGen Fleet Telematics Portal",
  },
  {
    step: "02",
    id: "mqtt-broker",
    title: "MQTT 5.0 Telemetry Broker",
    subtitle: "Real-time Edge Ingestion",
    field: "IoT",
    icon: Wifi,
    accentColor: "from-[#5fa8d3] to-[#62b6cb]",
    description:
      "Sub-second event pipeline routing high-frequency sensor readings, telemetry batches, and remote actuation packets across distributed broker clusters.",
    keyTechnologies: ["MQTT 5.0", "EMQX Cluster", "Kafka", "Protocol Buffers", "Go Broker"],
    codeSnippet: {
      language: "go",
      filename: "telemetry_broker.go",
      code: `// NextTechGen High-Throughput Broker Ingester
func HandlePacket(client mqtt.Client, msg mqtt.Message) {
    var payload SensorPayload
    proto.Unmarshal(msg.Payload(), &payload)
    
    // Low-latency fanout to Kafka stream
    telemetryStream.Publish("fleet/sensors", payload)
    metrics.IncrementThroughput(1)
}`,
    },
    connectedProjectId: "proj-iot-broker",
    connectedProjectTitle: "ApexFlow IoT Telemetry Broker",
  },
  {
    step: "03",
    id: "mtls-security",
    title: "Zero-Trust mTLS Security Layer",
    subtitle: "Hardware Cryptographic Authentication",
    field: "Cybersecurity",
    icon: ShieldCheck,
    accentColor: "from-[#62b6cb] to-[#1b4965]",
    description:
      "Mutual TLS handshakes and hardware-backed cryptographic certificates (ATECC608A) ensuring that every physical sensor node is cryptographically verified before touching the network.",
    keyTechnologies: ["mTLS 1.3", "X.509 Certificates", "Hardware Secure Element", "AES-256-GCM"],
    codeSnippet: {
      language: "c",
      filename: "crypto_handshake.c",
      code: `// NextTechGen Hardware Security Handshake
int verify_device_certificate(uint8_t *cert_der, size_t cert_len) {
    mbedtls_x509_crt cert;
    mbedtls_x509_crt_init(&cert);
    
    int ret = mbedtls_x509_crt_parse_der(&cert, cert_der, cert_len);
    if (ret == 0) {
        return authenticate_root_of_trust(&cert);
    }
    return -1; // Untrusted Node Rejected
}`,
    },
    connectedProjectId: "proj-sentinel-security",
    connectedProjectTitle: "SentinelShield Compliance Monitor",
  },
  {
    step: "04",
    id: "hardware-node",
    title: "Physical IoT Node & Firmware",
    subtitle: "Silicon & Embedded Sensors",
    field: "Hardware",
    icon: Cpu,
    accentColor: "from-[#1b4965] to-[#62b6cb]",
    description:
      "Custom 4-layer PCB circuits powered by ESP32-S3 and ARM Cortex microcontrollers, sampling precision vibration, temperature, and motion sensors in IP67 rugged field enclosures.",
    keyTechnologies: ["ESP32-S3", "FreeRTOS", "Embedded C++", "KiCad 8", "I2C / SPI"],
    codeSnippet: {
      language: "cpp",
      filename: "sensornode_main.cpp",
      code: `// NextTechGen ESP32-S3 Firmware Loop
void app_main(void) {
  i2c_sensor_init();
  wifi_connect_secure_mtls();
  
  while(1) {
    SensorPayload data = read_i2c_telemetry();
    publish_mqtt_telemetry("telemetry/node-01", data);
    // Deep sleep for battery preservation
    esp_deep_sleep(10000000); // 10 seconds
  }
}`,
    },
    connectedProjectId: "proj-sensornode-pcb",
    connectedProjectTitle: "Modular SensorNode V2 PCB",
  },
];

export function EvolutionBridgeSection({ onSelectProject }: EvolutionBridgeSectionProps) {
  const [activeStageId, setActiveStageId] = useState<string>("web-portal");

  const activeStage = STAGES.find((s) => s.id === activeStageId) || STAGES[0];

  const handleJumpToProject = (projectId: string) => {
    if (onSelectProject) {
      onSelectProject(projectId);
    } else {
      const el = document.getElementById("projects");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section
      id="evolution-bridge"
      className="py-20 md:py-24 bg-white text-[#1b4965] relative overflow-hidden border-y border-[#cae9ff]"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#cae9ff]/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#bee9e8]/25 rounded-full blur-3xl pointer-events-none" />

      <div className="container-custom relative z-10 space-y-12">
        {/* Section Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#cae9ff] border border-[#bee9e8] text-[#1b4965] text-xs font-bold font-mono">
            <Zap className="h-3.5 w-3.5 text-[#5fa8d3]" />
            <span>Strategic Technology Transition</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-[#1b4965] leading-tight">
            How Web Development Evolves into{" "}
            <span className="text-[#5fa8d3]">
              Connected IoT &amp; Hardware
            </span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            At The NextTechGen Foundation, we don&apos;t just build isolated websites. Our web applications act as mission control centers, bridging directly into real-time telemetry pipelines, edge gateways, and physical sensor silicon.
          </p>
        </div>

        {/* 4-Stage Interactive Pipeline Navigation Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 p-1.5 bg-[#cae9ff]/20 rounded-3xl border border-[#cae9ff] shadow-sm">
          {STAGES.map((stage) => {
            const Icon = stage.icon;
            const isSelected = activeStage.id === stage.id;

            return (
              <button
                key={stage.id}
                onClick={() => setActiveStageId(stage.id)}
                className={`p-4 sm:p-5 rounded-2xl text-left transition-all flex flex-col justify-between gap-3 cursor-pointer group relative overflow-hidden ${
                  isSelected
                    ? "bg-white shadow-md shadow-[#1b4965]/10 border border-[#62b6cb]"
                    : "hover:bg-white/60 border border-transparent"
                }`}
              >
                {isSelected && (
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#1b4965] via-[#5fa8d3] to-[#62b6cb]" />
                )}
                <div className="flex items-center justify-between w-full">
                  <span
                    className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border ${
                      isSelected
                        ? "bg-[#cae9ff] text-[#1b4965] border-[#bee9e8]"
                        : "bg-slate-100 text-slate-600 border-slate-200"
                    }`}
                  >
                    Stage {stage.step}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 ${
                      isSelected ? "bg-[#1b4965] text-white" : "bg-[#cae9ff]/40 text-[#1b4965]"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                </div>

                <div>
                  <div className="text-xs sm:text-sm font-bold text-[#1b4965] group-hover:text-[#5fa8d3] transition-colors leading-snug">
                    {stage.title}
                  </div>
                  <div className="text-[11px] text-[#62b6cb] font-medium">{stage.subtitle}</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Detailed Stage Exploration Card */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Stage Deep-Dive & Project Connection (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-[#cae9ff] shadow-sm p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3.5">
                <div className="p-3.5 rounded-2xl bg-[#cae9ff]/50 text-[#1b4965] border border-[#bee9e8]">
                  <activeStage.icon className="h-7 w-7 text-[#1b4965]" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#62b6cb]">
                      Stage {activeStage.step} • {activeStage.field}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] text-[#1b4965] bg-[#bee9e8]/60 px-2.5 py-0.5 rounded-full border border-[#bee9e8] font-bold">
                      <CheckCircle2 className="h-2.5 w-2.5 text-[#62b6cb]" />
                      In Production
                    </span>
                  </div>
                  <h3 className="text-2xl font-black text-[#1b4965] tracking-tight">
                    {activeStage.title}
                  </h3>
                </div>
              </div>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                {activeStage.description}
              </p>

              {/* Technologies */}
              <div className="space-y-2 pt-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#1b4965]">
                  Core Technologies &amp; Standards
                </span>
                <div className="flex flex-wrap gap-2">
                  {activeStage.keyTechnologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full text-xs font-semibold bg-[#cae9ff]/40 text-[#1b4965] border border-[#bee9e8]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Connected Foundation Hosted Project Action Box */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#cae9ff]/20 border border-[#cae9ff] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-[#62b6cb]">
                  Corresponding Foundation Project:
                </span>
                <div className="text-sm font-bold text-[#1b4965] mt-0.5">
                  {activeStage.connectedProjectTitle}
                </div>
              </div>

              <button
                onClick={() => handleJumpToProject(activeStage.connectedProjectId)}
                className="px-6 py-2.5 bg-[#1b4965] hover:bg-[#102d3e] active:bg-[#0c2331] text-white text-xs font-bold rounded-full transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm shadow-[#1b4965]/20 shrink-0"
              >
                <span>Explore Project Demo</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#bee9e8]" />
              </button>
            </div>
          </div>

          {/* Right: Real-time Code & Protocol Visualizer (5 cols) */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-[#cae9ff] shadow-sm overflow-hidden flex flex-col">
            {/* Window header */}
            <div className="px-4 py-3 bg-[#cae9ff]/30 border-b border-[#cae9ff] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                </div>
                <span className="text-xs text-[#1b4965] font-mono ml-2 flex items-center gap-1.5 font-bold">
                  <Terminal className="h-3.5 w-3.5 text-[#5fa8d3]" />
                  {activeStage.codeSnippet.filename}
                </span>
              </div>
              <span className="text-[10px] font-mono text-[#1b4965] bg-white border border-[#cae9ff] px-2 py-0.5 rounded-full font-bold">
                {activeStage.codeSnippet.language}
              </span>
            </div>

            {/* Code Content */}
            <div className="p-5 font-mono text-xs text-[#1b4965] overflow-x-auto leading-relaxed flex-1 flex flex-col justify-center bg-[#cae9ff]/10">
              <pre>
                <code>{activeStage.codeSnippet.code}</code>
              </pre>
            </div>

            {/* Bottom status line */}
            <div className="px-4 py-2.5 bg-[#cae9ff]/30 border-t border-[#cae9ff] text-[11px] text-[#1b4965] flex items-center justify-between font-mono font-medium">
              <span className="flex items-center gap-1.5">
                <Activity className="h-3 w-3 text-[#62b6cb] animate-pulse" />
                Stream Status: Active (0% Packet Loss)
              </span>
              <span>NextTechGen / v2.4</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
