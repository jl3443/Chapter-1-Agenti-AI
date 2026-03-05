"use client";

import { useState } from "react";
import { FullLayout } from "@/components/ui/layouts";

const patterns = [
  {
    name: "ReAct",
    color: "#3b82f6",
    steps: ["Thought", "Action", "Observation", "Repeat"],
    desc: "Interleaves reasoning (Thought) with action execution (Action) and environment feedback (Observation). The agent reasons about what to do next, takes an action, observes the result, and repeats until the goal is achieved.",
    pros: ["Simple to implement", "Good for single-step tool use", "Easy to debug trace"],
    cons: ["Can get stuck in loops", "Limited planning horizon", "No explicit plan revision"],
  },
  {
    name: "Plan-Execute-Reflect",
    color: "#22c55e",
    steps: ["Plan", "Execute", "Observe", "Reflect", "Revise"],
    desc: "Creates an upfront plan, executes steps sequentially, then reflects on outcomes and revises the plan. Separates planning from execution for better strategic thinking.",
    pros: ["Better for multi-step tasks", "Self-correcting", "Explicit plan management"],
    cons: ["Higher latency (plan phase)", "Over-planning risk", "Needs good reflection prompts"],
  },
  {
    name: "Planner-Worker-Verifier",
    color: "#f59e0b",
    steps: ["Planner", "Worker(s)", "Verifier", "Iterate"],
    desc: "Separates concerns: Planner decomposes goals, Workers execute sub-tasks in parallel, Verifier validates outputs. Enables specialization and parallel execution.",
    pros: ["Parallel execution", "Role specialization", "Quality verification built-in"],
    cons: ["Complex coordination", "Communication overhead", "Harder to debug"],
  },
  {
    name: "Supervisor-Specialist",
    color: "#a855f7",
    steps: ["Supervisor", "Route", "Specialist A/B/C", "Aggregate"],
    desc: "A supervisor agent routes tasks to specialized sub-agents based on task type. Each specialist is optimized for a specific domain (code, search, analysis, etc.).",
    pros: ["Scalable", "Domain expertise", "Clear responsibility"],
    cons: ["Supervisor bottleneck", "Routing errors cascade", "Specialist overlap risk"],
  },
];

function PatternDiagram({ pattern }: { pattern: typeof patterns[0] }) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-6 p-6">
      {/* steps flow */}
      <div className="flex items-center gap-2 flex-wrap justify-center">
        {pattern.steps.map((step, i) => (
          <div key={step} className="flex items-center gap-2">
            <div className="px-4 py-2 rounded-lg border text-sm font-mono font-semibold"
              style={{ borderColor: pattern.color, color: pattern.color, background: `${pattern.color}10` }}>
              {step}
            </div>
            {i < pattern.steps.length - 1 && (
              <svg width="20" height="12" viewBox="0 0 20 12"><path d="M0 6h16M12 1l5 5-5 5" fill="none" stroke="#3a3a42" strokeWidth="1.5" /></svg>
            )}
          </div>
        ))}
      </div>

      {/* description */}
      <p className="text-sm text-muted text-center max-w-lg leading-relaxed">{pattern.desc}</p>

      {/* pros/cons */}
      <div className="grid grid-cols-2 gap-4 w-full max-w-lg">
        <div className="space-y-1">
          <p className="text-xs font-mono text-green font-semibold mb-1">Strengths</p>
          {pattern.pros.map(p => (
            <p key={p} className="text-xs text-muted flex gap-2"><span className="text-green">+</span>{p}</p>
          ))}
        </div>
        <div className="space-y-1">
          <p className="text-xs font-mono text-red font-semibold mb-1">Trade-offs</p>
          {pattern.cons.map(c => (
            <p key={c} className="text-xs text-muted flex gap-2"><span className="text-red">-</span>{c}</p>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ArchitecturesSlide() {
  const [tab, setTab] = useState(0);

  return (
    <FullLayout
      title="Agent Architectures & Patterns"
      subtitle="Four foundational patterns for building AI agents"
      tabs={patterns.map(p => p.name)}
      activeTab={tab}
      onTab={setTab}
    >
      <PatternDiagram pattern={patterns[tab]} />
    </FullLayout>
  );
}
