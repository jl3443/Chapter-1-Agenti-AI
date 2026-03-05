"use client";

import { useState } from "react";
import { DeepDiveLayout, Bullet, Card } from "@/components/ui/layouts";

/* ── Orchestration Engine SVG ── */
function OrchestrationDiagram() {
  return (
    <svg viewBox="0 0 620 200" className="w-full h-full">
      {/* Trigger */}
      <rect x="10" y="80" width="80" height="40" rx="8" fill="#141417" stroke="#22c55e" strokeWidth="1.5" />
      <text x="50" y="104" textAnchor="middle" fill="#22c55e" fontSize="10" fontWeight="600" fontFamily="var(--font-mono)">Trigger</text>

      {/* arrow */}
      <line x1="90" y1="100" x2="120" y2="100" stroke="#2a2a30" strokeWidth="2" markerEnd="url(#oarr)" />

      {/* Orchestrator */}
      <rect x="120" y="60" width="120" height="80" rx="10" fill="#141417" stroke="#3b82f6" strokeWidth="2" />
      <text x="180" y="88" textAnchor="middle" fill="#3b82f6" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)">Orchestrator</text>
      <text x="180" y="108" textAnchor="middle" fill="#5a5a65" fontSize="8" fontFamily="var(--font-mono)">Route · Schedule</text>
      <text x="180" y="122" textAnchor="middle" fill="#5a5a65" fontSize="8" fontFamily="var(--font-mono)">Monitor · Recover</text>

      {/* arrows to agents */}
      <line x1="240" y1="80" x2="290" y2="45" stroke="#2a2a30" strokeWidth="1.5" markerEnd="url(#oarr)" />
      <line x1="240" y1="100" x2="290" y2="100" stroke="#2a2a30" strokeWidth="1.5" markerEnd="url(#oarr)" />
      <line x1="240" y1="120" x2="290" y2="155" stroke="#2a2a30" strokeWidth="1.5" markerEnd="url(#oarr)" />

      {/* Agent boxes */}
      {[
        { label: "Agent A", y: 28, color: "#a855f7" },
        { label: "Agent B", y: 83, color: "#f59e0b" },
        { label: "Agent C", y: 138, color: "#ef4444" },
      ].map(a => (
        <g key={a.label}>
          <rect x="290" y={a.y} width="80" height="34" rx="6" fill="#141417" stroke={a.color} strokeWidth="1" />
          <text x="330" y={a.y + 21} textAnchor="middle" fill={a.color} fontSize="10" fontWeight="600" fontFamily="var(--font-mono)">{a.label}</text>
        </g>
      ))}

      {/* arrows to state machine */}
      <line x1="370" y1="45" x2="420" y2="80" stroke="#2a2a30" strokeWidth="1" strokeDasharray="4 3" />
      <line x1="370" y1="100" x2="420" y2="100" stroke="#2a2a30" strokeWidth="1" strokeDasharray="4 3" />
      <line x1="370" y1="155" x2="420" y2="120" stroke="#2a2a30" strokeWidth="1" strokeDasharray="4 3" />

      {/* State Machine */}
      <rect x="420" y="65" width="100" height="70" rx="10" fill="#141417" stroke="#06b6d4" strokeWidth="1.5" />
      <text x="470" y="88" textAnchor="middle" fill="#06b6d4" fontSize="10" fontWeight="600" fontFamily="var(--font-mono)">State</text>
      <text x="470" y="104" textAnchor="middle" fill="#06b6d4" fontSize="10" fontWeight="600" fontFamily="var(--font-mono)">Machine</text>
      <text x="470" y="122" textAnchor="middle" fill="#5a5a65" fontSize="8" fontFamily="var(--font-mono)">DAG Execution</text>

      {/* Output */}
      <line x1="520" y1="100" x2="550" y2="100" stroke="#2a2a30" strokeWidth="2" markerEnd="url(#oarr)" />
      <rect x="550" y="80" width="60" height="40" rx="8" fill="#141417" stroke="#22c55e" strokeWidth="1.5" />
      <text x="580" y="104" textAnchor="middle" fill="#22c55e" fontSize="10" fontWeight="600" fontFamily="var(--font-mono)">Output</text>

      <defs>
        <marker id="oarr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#3a3a42" />
        </marker>
      </defs>
    </svg>
  );
}

const tabContent = [
  // Patterns
  <>
    <Bullet label="Sequential Pipeline" desc="Tasks execute one after another. Output of step N becomes input to step N+1. Simplest pattern, good for linear workflows." color="blue" />
    <Bullet label="Parallel Fan-Out / Fan-In" desc="Split work across multiple agents concurrently, then merge results. Ideal for independent sub-tasks (research, analysis)." color="green" />
    <Bullet label="DAG (Directed Acyclic Graph)" desc="Define complex dependency graphs. Tasks run as soon as all upstream dependencies complete. Most flexible pattern." color="purple" />
    <Bullet label="Event-Driven / Reactive" desc="Agents react to events (webhooks, state changes, timers). Enables real-time, asynchronous workflows." color="orange" />
  </>,
  // Frameworks
  <>
    <div className="grid grid-cols-2 gap-3">
      <Card title="LangGraph" color="blue" items={["Graph-based agent orchestration", "Stateful, cyclical workflows", "Built-in persistence & streaming", "Human-in-the-loop support"]} />
      <Card title="CrewAI" color="green" items={["Role-based agent teams", "Natural language task definition", "Built-in delegation patterns", "Process: sequential or hierarchical"]} />
      <Card title="AutoGen" color="purple" items={["Multi-agent conversation", "Code execution agents", "Group chat orchestration", "Nested agent conversations"]} />
      <Card title="Temporal / Prefect" color="orange" items={["Durable execution", "Automatic retries & timeouts", "Workflow versioning", "Production-grade reliability"]} />
    </div>
  </>,
  // State Mgmt
  <>
    <Bullet label="Checkpointing" desc="Save workflow state at each step. Enable pause/resume, time-travel debugging, and crash recovery. Essential for long-running agents." color="blue" />
    <Bullet label="Event Sourcing" desc="Store all state changes as an immutable event log. Reconstruct any past state. Full audit trail of agent decisions." color="purple" />
    <Bullet label="Conflict Resolution" desc="When parallel agents modify shared state, use last-writer-wins, merge strategies, or consensus protocols to resolve conflicts." color="orange" />
    <Bullet label="Human-in-the-Loop" desc="Pause execution at decision points for human approval. Support async review workflows. Timeout and escalation policies." color="green" />
  </>,
  // Error Recovery
  <>
    <Bullet label="Retry with Backoff" desc="Exponential backoff + jitter for transient failures. Configurable max retries per step. Circuit breaker for repeated failures." color="red" />
    <Bullet label="Fallback Chains" desc="Define alternative execution paths. If primary tool fails, try secondary. If agent fails, escalate to human operator." color="orange" />
    <Bullet label="Compensation (Saga)" desc="For multi-step transactions: if step N fails, run compensating actions for steps 1..N-1 to undo partial work." color="purple" />
    <Bullet label="Dead Letter Queue" desc="Failed tasks go to DLQ for manual inspection and replay. Prevents data loss and enables post-mortem analysis." color="blue" />
  </>,
];

const tabLabels = ["Patterns", "Frameworks", "State Mgmt", "Error Recovery"];

export default function OrchestrationSlide() {
  const [tab, setTab] = useState(0);

  return (
    <DeepDiveLayout
      title="Orchestration & Workflow"
      tabs={tabLabels}
      activeTab={tab}
      onTab={setTab}
      diagram={<OrchestrationDiagram />}
    >
      {tabContent[tab]}
    </DeepDiveLayout>
  );
}
