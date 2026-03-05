"use client";

import { SplitLayout, Bullet } from "@/components/ui/layouts";

/* ── Agent Loop SVG Diagram ── */
function AgentLoopDiagram() {
  const nodes = [
    { label: "Perception", x: 200, y: 40, color: "#3b82f6" },
    { label: "Reasoning", x: 340, y: 140, color: "#a855f7" },
    { label: "Action", x: 200, y: 240, color: "#22c55e" },
    { label: "Memory", x: 60, y: 140, color: "#f59e0b" },
  ];

  return (
    <svg viewBox="0 0 400 300" className="w-full h-full max-h-[400px]">
      {/* circular arrows */}
      <path d="M 240 55 Q 330 55 325 130" fill="none" stroke="#2a2a30" strokeWidth="2" strokeDasharray="6 4" markerEnd="url(#arrow)" />
      <path d="M 325 165 Q 330 245 240 250" fill="none" stroke="#2a2a30" strokeWidth="2" strokeDasharray="6 4" markerEnd="url(#arrow)" />
      <path d="M 160 250 Q 70 245 75 165" fill="none" stroke="#2a2a30" strokeWidth="2" strokeDasharray="6 4" markerEnd="url(#arrow)" />
      <path d="M 75 130 Q 70 55 160 50" fill="none" stroke="#2a2a30" strokeWidth="2" strokeDasharray="6 4" markerEnd="url(#arrow)" />

      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#3a3a42" />
        </marker>
      </defs>

      {/* center label */}
      <text x="200" y="150" textAnchor="middle" fill="#5a5a65" fontSize="11" fontFamily="var(--font-mono)">Agent Loop</text>

      {/* nodes */}
      {nodes.map((n) => (
        <g key={n.label}>
          <rect x={n.x - 55} y={n.y - 16} width="110" height="32" rx="8" fill="#141417" stroke={n.color} strokeWidth="1.5" />
          <text x={n.x} y={n.y + 5} textAnchor="middle" fill={n.color} fontSize="12" fontWeight="600" fontFamily="var(--font-mono)">{n.label}</text>
        </g>
      ))}
    </svg>
  );
}

export default function OverviewSlide() {
  return (
    <SplitLayout
      title="What is an AI Agent?"
      left={<AgentLoopDiagram />}
      right={
        <>
          <Bullet label="Autonomous Goal Pursuit" desc="Agents independently pursue objectives through iterative perception-action cycles without continuous human guidance." color="blue" />
          <Bullet label="Environment Perception" desc="Sense and interpret digital environments — APIs, databases, user interfaces, documents, and real-time data streams." color="blue" />
          <Bullet label="Reasoning & Planning" desc="Decompose complex goals into sub-tasks, evaluate options, and select optimal strategies using LLM-powered cognition." color="purple" />
          <Bullet label="Tool Use & Action" desc="Execute actions through tool calls — API requests, code execution, database queries, RPA commands, and service invocations." color="green" />
          <Bullet label="Memory & Learning" desc="Maintain short-term working memory for context and long-term memory via vector stores and knowledge graphs." color="orange" />
          <Bullet label="Self-Correction" desc="Monitor outcomes, detect errors, and adjust strategies through reflection loops — a key differentiator from static pipelines." color="red" />
        </>
      }
    />
  );
}
