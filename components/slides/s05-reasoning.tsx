"use client";

import { useState } from "react";
import { FullLayout } from "@/components/ui/layouts";

const modes = [
  {
    name: "Chain-of-Thought",
    color: "#3b82f6",
    desc: "Step-by-step verbal reasoning that breaks complex problems into intermediate steps. The LLM 'shows its work' before arriving at a conclusion.",
    layers: [
      { label: "Problem Input", detail: "User query or task specification" },
      { label: "Decomposition", detail: "Break into sub-problems" },
      { label: "Step-by-Step Reasoning", detail: "Solve each sub-problem sequentially" },
      { label: "Synthesis", detail: "Combine partial results" },
      { label: "Final Answer", detail: "Verified conclusion" },
    ],
  },
  {
    name: "Tree-of-Thought",
    color: "#22c55e",
    desc: "Explores multiple reasoning paths simultaneously, evaluating and pruning branches. Enables backtracking when a path leads to a dead end.",
    layers: [
      { label: "Root Problem", detail: "Initial state" },
      { label: "Branch Generation", detail: "Generate 3-5 candidate next steps" },
      { label: "Evaluation", detail: "Score each branch's promise" },
      { label: "Selection & Expansion", detail: "Pursue best branches, prune rest" },
      { label: "Convergence", detail: "Best path → solution" },
    ],
  },
  {
    name: "Causal Reasoning",
    color: "#f59e0b",
    desc: "Goes beyond correlation to understand cause-effect relationships. Critical for decision-making, counterfactual analysis, and intervention planning.",
    layers: [
      { label: "Observation", detail: "Collect evidence from environment" },
      { label: "Causal Model", detail: "Build directed acyclic graph (DAG)" },
      { label: "Intervention", detail: "do(X) — simulate actions" },
      { label: "Counterfactual", detail: "What if X had been different?" },
      { label: "Decision", detail: "Choose action with best causal effect" },
    ],
  },
  {
    name: "Metacognition",
    color: "#a855f7",
    desc: "The agent reasons about its own reasoning. Monitors confidence, detects knowledge gaps, decides when to seek help, and calibrates its uncertainty.",
    layers: [
      { label: "Task Assessment", detail: "Can I solve this? What do I need?" },
      { label: "Strategy Selection", detail: "Which reasoning approach fits best?" },
      { label: "Execution Monitoring", detail: "Am I making progress?" },
      { label: "Confidence Calibration", detail: "How certain am I? (0-1 score)" },
      { label: "Escalation Decision", detail: "Proceed, retry, or ask human?" },
    ],
  },
];

function ReasoningStack({ mode }: { mode: typeof modes[0] }) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-5 p-6">
      <p className="text-sm text-muted text-center max-w-lg leading-relaxed">{mode.desc}</p>

      <div className="flex flex-col gap-2 w-full max-w-md">
        {mode.layers.map((layer, i) => (
          <div key={layer.label} className="flex items-center gap-3">
            <span className="text-[10px] font-mono text-dim w-4 text-right">{i + 1}</span>
            <div className="flex-1 flex items-center gap-3 px-4 py-2.5 rounded-lg border bg-surface/80 transition-all hover:border-border-light"
              style={{ borderColor: `${mode.color}40` }}>
              <div className="w-2 h-2 rounded-full shrink-0" style={{ background: mode.color }} />
              <div className="flex-1">
                <span className="text-sm font-semibold" style={{ color: mode.color }}>{layer.label}</span>
                <span className="text-xs text-muted ml-2">{layer.detail}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* downward arrow between layers */}
      <div className="flex items-center gap-2 text-dim">
        <div className="h-px w-12 bg-border" />
        <span className="text-[10px] font-mono">iterative refinement</span>
        <div className="h-px w-12 bg-border" />
      </div>
    </div>
  );
}

export default function ReasoningSlide() {
  const [tab, setTab] = useState(0);

  return (
    <FullLayout
      title="Reasoning, Planning & Decision"
      subtitle="How agents think — from simple chains to causal models"
      tabs={modes.map(m => m.name)}
      activeTab={tab}
      onTab={setTab}
    >
      <ReasoningStack mode={modes[tab]} />
    </FullLayout>
  );
}
