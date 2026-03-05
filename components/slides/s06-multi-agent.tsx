"use client";

import { useState } from "react";
import { CompareLayout, Bullet } from "@/components/ui/layouts";

/* ── Hierarchical Architecture SVG ── */
function HierarchicalDiagram() {
  return (
    <svg viewBox="0 0 300 280" className="w-full h-full max-h-[320px]">
      {/* Supervisor */}
      <rect x="100" y="10" width="100" height="36" rx="8" fill="#141417" stroke="#3b82f6" strokeWidth="1.5" />
      <text x="150" y="33" textAnchor="middle" fill="#3b82f6" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)">Supervisor</text>

      {/* Lines to sub-agents */}
      <line x1="130" y1="46" x2="60" y2="80" stroke="#2a2a30" strokeWidth="1.5" />
      <line x1="150" y1="46" x2="150" y2="80" stroke="#2a2a30" strokeWidth="1.5" />
      <line x1="170" y1="46" x2="240" y2="80" stroke="#2a2a30" strokeWidth="1.5" />

      {/* Sub-agents */}
      {[
        { label: "Planner", x: 60, color: "#a855f7" },
        { label: "Researcher", x: 150, color: "#22c55e" },
        { label: "Coder", x: 240, color: "#f59e0b" },
      ].map(a => (
        <g key={a.label}>
          <rect x={a.x - 45} y="80" width="90" height="32" rx="6" fill="#141417" stroke={a.color} strokeWidth="1" />
          <text x={a.x} y="100" textAnchor="middle" fill={a.color} fontSize="10" fontWeight="600" fontFamily="var(--font-mono)">{a.label}</text>
        </g>
      ))}

      {/* Worker pools */}
      {[60, 150, 240].map((x, i) => (
        <g key={i}>
          <line x1={x} y1="112" x2={x} y2="135" stroke="#2a2a30" strokeWidth="1" strokeDasharray="3 3" />
          {[-20, 0, 20].map((off, j) => (
            <rect key={j} x={x + off - 12} y="135" width="24" height="18" rx="4" fill="#141417" stroke="#2a2a30" strokeWidth="1" />
          ))}
        </g>
      ))}

      {/* labels */}
      <text x="150" y="175" textAnchor="middle" fill="#5a5a65" fontSize="9" fontFamily="var(--font-mono)">Worker Pools</text>

      {/* Shared State */}
      <rect x="50" y="195" width="200" height="28" rx="6" fill="#141417" stroke="#06b6d4" strokeWidth="1" strokeDasharray="4 3" />
      <text x="150" y="213" textAnchor="middle" fill="#06b6d4" fontSize="10" fontFamily="var(--font-mono)">Shared State / Message Bus</text>

      {/* characteristics */}
      <text x="150" y="248" textAnchor="middle" fill="#8b8b95" fontSize="9" fontFamily="var(--font-mono)">Top-down control · Clear authority</text>
      <text x="150" y="262" textAnchor="middle" fill="#8b8b95" fontSize="9" fontFamily="var(--font-mono)">Centralized decision-making</text>
    </svg>
  );
}

/* ── Peer-to-Peer Architecture SVG ── */
function P2PDiagram() {
  const agents = [
    { label: "Agent A", x: 150, y: 40, color: "#3b82f6" },
    { label: "Agent B", x: 60, y: 130, color: "#22c55e" },
    { label: "Agent C", x: 240, y: 130, color: "#a855f7" },
    { label: "Agent D", x: 100, y: 220, color: "#f59e0b" },
    { label: "Agent E", x: 200, y: 220, color: "#ef4444" },
  ];

  const connections = [
    [0, 1], [0, 2], [1, 2], [1, 3], [2, 4], [3, 4],
  ];

  return (
    <svg viewBox="0 0 300 280" className="w-full h-full max-h-[320px]">
      {/* connections */}
      {connections.map(([a, b], i) => (
        <line key={i} x1={agents[a].x} y1={agents[a].y} x2={agents[b].x} y2={agents[b].y}
          stroke="#2a2a30" strokeWidth="1.5" strokeDasharray="4 3" />
      ))}

      {/* message indicators */}
      {connections.map(([a, b], i) => {
        const mx = (agents[a].x + agents[b].x) / 2;
        const my = (agents[a].y + agents[b].y) / 2;
        return <circle key={i} cx={mx} cy={my} r="3" fill="#3a3a42" />;
      })}

      {/* agents */}
      {agents.map(a => (
        <g key={a.label}>
          <circle cx={a.x} cy={a.y} r="28" fill="#141417" stroke={a.color} strokeWidth="1.5" />
          <text x={a.x} y={a.y + 4} textAnchor="middle" fill={a.color} fontSize="9" fontWeight="600" fontFamily="var(--font-mono)">{a.label}</text>
        </g>
      ))}

      {/* characteristics */}
      <text x="150" y="270" textAnchor="middle" fill="#8b8b95" fontSize="9" fontFamily="var(--font-mono)">Decentralized · Emergent behavior</text>
    </svg>
  );
}

export default function MultiAgentSlide() {
  const [active, setActive] = useState<"left" | "right">("left");

  return (
    <CompareLayout
      title="Multi-Agent Systems"
      leftLabel="Hierarchical"
      rightLabel="Peer-to-Peer"
      active={active}
      onToggle={() => setActive(a => a === "left" ? "right" : "left")}
      left={
        <div className="flex flex-col gap-4">
          <HierarchicalDiagram />
          <div className="space-y-2 px-2">
            <Bullet label="Centralized Control" desc="Supervisor delegates, monitors, and aggregates results from sub-agents." color="blue" />
            <Bullet label="Clear Accountability" desc="Each agent has a defined role. Easy to trace decisions back to source." color="purple" />
            <Bullet label="Bottleneck Risk" desc="Supervisor becomes a single point of failure if overwhelmed." color="red" />
          </div>
        </div>
      }
      right={
        <div className="flex flex-col gap-4">
          <P2PDiagram />
          <div className="space-y-2 px-2">
            <Bullet label="Decentralized Decisions" desc="Agents negotiate, vote, or reach consensus without central authority." color="green" />
            <Bullet label="Resilience" desc="No single point of failure. System degrades gracefully if agents drop." color="blue" />
            <Bullet label="Coordination Complexity" desc="Consensus protocols needed. Risk of conflicting actions and deadlocks." color="orange" />
          </div>
        </div>
      }
    />
  );
}
