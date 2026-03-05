"use client";

import { Brain, Shield, Network, Blocks, Telescope, Zap } from "lucide-react";
import { HeroLayout } from "@/components/ui/layouts";

const takeaways = [
  { icon: Brain, label: "Reasoning is the Core", desc: "LLM-powered reasoning + tool use + memory = autonomous agents. Architecture patterns (ReAct, Plan-Execute, Supervisor) define behavior.", color: "#3b82f6" },
  { icon: Network, label: "Multi-Agent is the Future", desc: "Complex tasks demand specialized, collaborating agents. Hierarchical and peer-to-peer topologies serve different needs.", color: "#22c55e" },
  { icon: Blocks, label: "Orchestration is Critical", desc: "Workflow engines, state management, and error recovery separate prototypes from production systems.", color: "#a855f7" },
  { icon: Shield, label: "Safety is Non-Negotiable", desc: "Guardrails, monitoring, and governance must be designed in from day one — not bolted on later.", color: "#ef4444" },
  { icon: Telescope, label: "Observability Enables Trust", desc: "You can't improve what you can't measure. Traces, metrics, and LLM-as-judge evaluation close the feedback loop.", color: "#f59e0b" },
  { icon: Zap, label: "Enterprise Readiness", desc: "MCP/A2A/AG-UI protocols, multi-tenant isolation, compliance automation — the bridge from demo to production.", color: "#06b6d4" },
];

const researchDirs = [
  { label: "MCP & A2A Ecosystem", desc: "Standardized protocols enabling interoperable agent ecosystems" },
  { label: "Anti-Drift Mechanisms", desc: "Preventing goal drift and value misalignment in long-running agents" },
  { label: "Causal AI for Agents", desc: "Moving beyond correlation to enable true causal reasoning and intervention" },
  { label: "Agentic RAG", desc: "Agents that actively decide what to retrieve, when, and how to verify it" },
  { label: "Self-Improving Agents", desc: "Agents that learn from experience and improve their own prompts and strategies" },
];

export default function SummarySlide() {
  return (
    <HeroLayout>
      <div className="w-full h-full flex flex-col px-10 py-4 gap-4 overflow-y-auto">
        <h2 className="text-3xl font-bold animate-fade-up">Summary & Future Directions</h2>

        {/* Key Takeaways */}
        <div className="grid grid-cols-3 gap-3 animate-fade-in" style={{ animationDelay: "0.15s" }}>
          {takeaways.map((t, i) => (
            <div key={t.label} className="rounded-lg border border-border bg-surface/80 p-3 hover:border-border-light transition-all group animate-scale-in"
              style={{ animationDelay: `${0.2 + i * 0.06}s` }}>
              <div className="flex items-center gap-2 mb-1.5">
                <t.icon className="w-4 h-4 shrink-0" style={{ color: t.color }} />
                <h4 className="text-xs font-semibold" style={{ color: t.color }}>{t.label}</h4>
              </div>
              <p className="text-[11px] text-muted leading-relaxed">{t.desc}</p>
            </div>
          ))}
        </div>

        {/* Research Directions */}
        <div className="animate-fade-up" style={{ animationDelay: "0.6s" }}>
          <h3 className="text-sm font-mono text-dim mb-2 tracking-wider uppercase">Research Frontiers</h3>
          <div className="flex flex-wrap gap-2">
            {researchDirs.map((r, i) => (
              <div key={r.label} className="group relative">
                <span className="px-3 py-1.5 text-[11px] font-mono text-muted bg-surface border border-border rounded-full inline-block hover:border-blue hover:text-blue transition-all cursor-default">
                  {r.label}
                </span>
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-surface border border-border rounded-lg text-[10px] text-muted w-48 text-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 shadow-lg">
                  {r.desc}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Closing */}
        <div className="mt-auto text-center animate-fade-in" style={{ animationDelay: "0.8s" }}>
          <p className="text-sm text-muted">
            The future of enterprise AI is <span className="text-blue font-semibold">agentic</span> — autonomous, collaborative, and trustworthy.
          </p>
        </div>
      </div>
    </HeroLayout>
  );
}
