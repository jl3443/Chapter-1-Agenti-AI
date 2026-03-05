"use client";

import { useState } from "react";
import { FullLayout } from "@/components/ui/layouts";

const tabs = ["Platform", "Protocols", "Integration", "Security"];

function PlatformView() {
  return (
    <svg viewBox="0 0 680 350" className="w-full h-full">
      {/* Agent Platform box */}
      <rect x="180" y="20" width="320" height="70" rx="12" fill="#141417" stroke="#3b82f6" strokeWidth="2" />
      <text x="340" y="48" textAnchor="middle" fill="#3b82f6" fontSize="14" fontWeight="700" fontFamily="var(--font-mono)">Agent Platform</text>
      <text x="340" y="68" textAnchor="middle" fill="#5a5a65" fontSize="9" fontFamily="var(--font-mono)">Orchestration · Auth · Monitoring · Guardrails</text>

      {/* Protocol Layer */}
      <rect x="120" y="110" width="440" height="40" rx="8" fill="#141417" stroke="#a855f7" strokeWidth="1.5" strokeDasharray="6 3" />
      <text x="340" y="134" textAnchor="middle" fill="#a855f7" fontSize="10" fontWeight="600" fontFamily="var(--font-mono)">Protocol Layer: MCP · A2A · AG-UI</text>

      {/* Arrows from platform to protocol */}
      <line x1="340" y1="90" x2="340" y2="110" stroke="#2a2a30" strokeWidth="1.5" />

      {/* Arrows from protocol to enterprise systems */}
      {[140, 240, 340, 440, 540].map(x => (
        <line key={x} x1={x} y1="150" x2={x} y2="180" stroke="#2a2a30" strokeWidth="1" strokeDasharray="3 3" />
      ))}

      {/* Enterprise Systems */}
      {[
        { label: "ERP", sub: "SAP, Oracle", x: 140, color: "#22c55e" },
        { label: "CRM", sub: "Salesforce", x: 240, color: "#3b82f6" },
        { label: "SCM", sub: "Supply Chain", x: 340, color: "#f59e0b" },
        { label: "ITSM", sub: "ServiceNow", x: 440, color: "#a855f7" },
        { label: "Legacy", sub: "Mainframe", x: 540, color: "#ef4444" },
      ].map(s => (
        <g key={s.label}>
          <rect x={s.x - 45} y="180" width="90" height="48" rx="8" fill="#141417" stroke={s.color} strokeWidth="1.5" />
          <text x={s.x} y="200" textAnchor="middle" fill={s.color} fontSize="11" fontWeight="600" fontFamily="var(--font-mono)">{s.label}</text>
          <text x={s.x} y="216" textAnchor="middle" fill="#5a5a65" fontSize="8" fontFamily="var(--font-mono)">{s.sub}</text>
        </g>
      ))}

      {/* Data layer */}
      <rect x="80" y="250" width="520" height="36" rx="8" fill="#141417" stroke="#06b6d4" strokeWidth="1" />
      <text x="340" y="273" textAnchor="middle" fill="#06b6d4" fontSize="10" fontWeight="600" fontFamily="var(--font-mono)">Data Layer: Data Lake · Vector DB · Knowledge Graph · Warehouse</text>

      {/* Governance */}
      <rect x="80" y="300" width="520" height="30" rx="8" fill="#141417" stroke="#ef4444" strokeWidth="1" strokeDasharray="4 3" />
      <text x="340" y="320" textAnchor="middle" fill="#ef4444" fontSize="10" fontWeight="600" fontFamily="var(--font-mono)">Governance: IAM · Compliance · Audit · Data Privacy</text>
    </svg>
  );
}

function ProtocolView() {
  return (
    <div className="w-full h-full flex flex-col gap-4 p-6 overflow-y-auto">
      {[
        { name: "MCP", full: "Model Context Protocol", color: "#3b82f6", desc: "Standardized protocol for connecting AI models to external data sources and tools. Provides a universal interface layer between LLMs and enterprise systems.", items: ["Tool discovery & registration", "Structured data access", "Authentication delegation", "Schema negotiation"] },
        { name: "A2A", full: "Agent-to-Agent Protocol", color: "#22c55e", desc: "Enables agents from different vendors to communicate and collaborate. Defines message formats, capability discovery, and task delegation.", items: ["Cross-vendor interop", "Capability advertisement", "Task delegation protocol", "Trust & auth negotiation"] },
        { name: "AG-UI", full: "Agent-User Interface", color: "#a855f7", desc: "Protocol for agents to communicate progress, request input, and display results to human users through standardized UI events.", items: ["Progress streaming", "Human-in-the-loop events", "Rich content rendering", "Approval workflows"] },
      ].map(p => (
        <div key={p.name} className="rounded-lg border border-border bg-surface/80 p-4">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-lg font-bold font-mono" style={{ color: p.color }}>{p.name}</span>
            <span className="text-xs text-muted">{p.full}</span>
          </div>
          <p className="text-xs text-muted mb-2">{p.desc}</p>
          <div className="flex flex-wrap gap-2">
            {p.items.map(item => (
              <span key={item} className="px-2 py-0.5 text-[10px] font-mono rounded-full border" style={{ borderColor: `${p.color}40`, color: p.color }}>{item}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function IntegrationView() {
  return (
    <div className="w-full h-full flex flex-col gap-3 p-6 overflow-y-auto">
      {[
        { pattern: "API Gateway", desc: "Centralized entry point for all agent-to-system communication. Rate limiting, auth, logging, and schema validation.", color: "#3b82f6" },
        { pattern: "Event Bus (Kafka/SQS)", desc: "Asynchronous communication backbone. Agents publish events, systems subscribe. Enables decoupled, scalable architectures.", color: "#22c55e" },
        { pattern: "RPA Bridge", desc: "For legacy systems without APIs. Screen scraping, form filling, mainframe terminal automation. Last resort but sometimes necessary.", color: "#f59e0b" },
        { pattern: "Data Mesh", desc: "Treat data as a product. Each domain team owns their data API. Agents discover and access data through self-serve interfaces.", color: "#a855f7" },
        { pattern: "Adapter Pattern", desc: "Standardized adapters translate between agent protocols and system-specific APIs. One adapter per integration. Plug-and-play.", color: "#06b6d4" },
      ].map(p => (
        <div key={p.pattern} className="flex gap-3 items-start">
          <div className="w-1.5 h-1.5 rounded-full shrink-0 mt-2" style={{ background: p.color }} />
          <div>
            <p className="text-sm font-semibold" style={{ color: p.color }}>{p.pattern}</p>
            <p className="text-xs text-muted mt-0.5">{p.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function SecurityView() {
  return (
    <div className="w-full h-full flex flex-col gap-3 p-6 overflow-y-auto">
      {[
        { area: "Identity & Access", desc: "SSO, OAuth 2.0, mTLS for agent authentication. RBAC + ABAC for fine-grained permissions. Agent identity certificates.", color: "#3b82f6" },
        { area: "Data Protection", desc: "Encryption at rest (AES-256) and in transit (TLS 1.3). PII detection and masking. Data classification and DLP policies.", color: "#22c55e" },
        { area: "Network Security", desc: "VPC isolation, private endpoints, WAF. Zero-trust architecture: verify every request, assume breach.", color: "#f59e0b" },
        { area: "Compliance", desc: "SOC 2 Type II, ISO 27001, GDPR, HIPAA. Automated compliance checks. Continuous monitoring and reporting.", color: "#a855f7" },
        { area: "Incident Response", desc: "Automated threat detection, kill switches for rogue agents, blast radius containment. 24/7 SOC integration.", color: "#ef4444" },
      ].map(p => (
        <div key={p.area} className="flex gap-3 items-start">
          <div className="w-1.5 h-1.5 rounded-full shrink-0 mt-2" style={{ background: p.color }} />
          <div>
            <p className="text-sm font-semibold" style={{ color: p.color }}>{p.area}</p>
            <p className="text-xs text-muted mt-0.5">{p.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

const views = [PlatformView, ProtocolView, IntegrationView, SecurityView];

export default function EnterpriseSlide() {
  const [tab, setTab] = useState(0);
  const View = views[tab];

  return (
    <FullLayout
      title="Enterprise Integration & Platform"
      subtitle="Connecting agents to enterprise systems at scale"
      tabs={tabs}
      activeTab={tab}
      onTab={setTab}
    >
      <View />
    </FullLayout>
  );
}
