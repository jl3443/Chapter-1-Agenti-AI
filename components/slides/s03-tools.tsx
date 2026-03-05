"use client";

import { SplitLayout, Bullet } from "@/components/ui/layouts";

/* ── Tool Calling Pipeline SVG ── */
function ToolPipelineDiagram() {
  const stages = [
    { label: "LLM", x: 60, color: "#a855f7", desc: "Intent" },
    { label: "Selector", x: 160, color: "#3b82f6", desc: "Route" },
    { label: "Executor", x: 260, color: "#22c55e", desc: "Call" },
    { label: "Result", x: 360, color: "#f59e0b", desc: "Parse" },
  ];

  const tools = [
    { label: "API", y: 160, color: "#3b82f6" },
    { label: "DB", y: 195, color: "#22c55e" },
    { label: "Code", y: 230, color: "#a855f7" },
    { label: "RPA", y: 265, color: "#f59e0b" },
  ];

  return (
    <svg viewBox="0 0 420 300" className="w-full h-full max-h-[400px]">
      <defs>
        <marker id="arr2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#3a3a42" />
        </marker>
      </defs>

      {/* main flow arrows */}
      {[0, 1, 2].map(i => (
        <line key={i} x1={stages[i].x + 40} y1={70} x2={stages[i + 1].x - 40} y2={70}
          stroke="#2a2a30" strokeWidth="2" strokeDasharray="6 4" markerEnd="url(#arr2)" />
      ))}

      {/* return arrow */}
      <path d="M 360 90 L 360 110 L 60 110 L 60 90" fill="none" stroke="#2a2a30" strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#arr2)" />
      <text x="210" y="124" textAnchor="middle" fill="#5a5a65" fontSize="9" fontFamily="var(--font-mono)">feedback loop</text>

      {/* main nodes */}
      {stages.map(s => (
        <g key={s.label}>
          <rect x={s.x - 35} y={50} width="70" height="40" rx="8" fill="#141417" stroke={s.color} strokeWidth="1.5" />
          <text x={s.x} y={68} textAnchor="middle" fill={s.color} fontSize="11" fontWeight="700" fontFamily="var(--font-mono)">{s.label}</text>
          <text x={s.x} y={82} textAnchor="middle" fill="#5a5a65" fontSize="8" fontFamily="var(--font-mono)">{s.desc}</text>
        </g>
      ))}

      {/* tool connections */}
      {tools.map(t => (
        <g key={t.label}>
          <line x1={260} y1={90} x2={260} y2={t.y} stroke="#2a2a30" strokeWidth="1" strokeDasharray="3 3" />
          <rect x={270} y={t.y - 12} width="60" height="24" rx="6" fill="#141417" stroke={t.color} strokeWidth="1" />
          <text x={300} y={t.y + 4} textAnchor="middle" fill={t.color} fontSize="10" fontFamily="var(--font-mono)">{t.label}</text>
        </g>
      ))}

      <text x={260} y={148} textAnchor="middle" fill="#5a5a65" fontSize="9" fontFamily="var(--font-mono)">Tool Registry</text>
    </svg>
  );
}

export default function ToolsSlide() {
  return (
    <SplitLayout
      title="Tool Use & Action Execution"
      left={<ToolPipelineDiagram />}
      right={
        <>
          <Bullet label="Function Calling Protocol" desc="LLMs generate structured JSON tool calls with typed parameters. The runtime validates schemas, executes calls, and returns structured results." color="blue" />
          <Bullet label="Tool Registry & Discovery" desc="Centralized catalog of available tools with descriptions, schemas, and access policies. Agents can dynamically discover and select appropriate tools." color="purple" />
          <Bullet label="API Integration" desc="REST/GraphQL endpoints, OAuth flows, rate limiting, retry logic, and response parsing. Agents interact with external services as first-class operations." color="blue" />
          <Bullet label="Code Execution Sandbox" desc="Isolated environments (Docker, E2B, Modal) for running generated code safely. Supports Python, SQL, shell commands with resource limits." color="green" />
          <Bullet label="RPA & Browser Actions" desc="UI automation for legacy systems without APIs. Screen reading, form filling, click sequences — bridging the gap to non-API systems." color="orange" />
          <Bullet label="Error Handling & Retry" desc="Structured error propagation, exponential backoff, fallback tools, and graceful degradation when tools fail or timeout." color="red" />
        </>
      }
    />
  );
}
