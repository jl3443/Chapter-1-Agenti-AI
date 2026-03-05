"use client";

import { SplitLayout, Bullet } from "@/components/ui/layouts";

/* ── Observability Stack SVG ── */
function ObservabilityDiagram() {
  return (
    <svg viewBox="0 0 400 340" className="w-full h-full max-h-[400px]">
      {/* top: agents */}
      <text x="200" y="18" textAnchor="middle" fill="#5a5a65" fontSize="9" fontFamily="var(--font-mono)">Agent Execution Layer</text>
      {[
        { label: "Agent 1", x: 80, color: "#3b82f6" },
        { label: "Agent 2", x: 200, color: "#22c55e" },
        { label: "Agent 3", x: 320, color: "#a855f7" },
      ].map(a => (
        <g key={a.label}>
          <rect x={a.x - 40} y="28" width="80" height="28" rx="6" fill="#141417" stroke={a.color} strokeWidth="1" />
          <text x={a.x} y="46" textAnchor="middle" fill={a.color} fontSize="9" fontWeight="600" fontFamily="var(--font-mono)">{a.label}</text>
        </g>
      ))}

      {/* arrows down */}
      {[80, 200, 320].map(x => (
        <line key={x} x1={x} y1="56" x2={x} y2="80" stroke="#2a2a30" strokeWidth="1" strokeDasharray="3 3" />
      ))}

      {/* Telemetry Collector */}
      <rect x="40" y="80" width="320" height="36" rx="8" fill="#141417" stroke="#06b6d4" strokeWidth="1.5" />
      <text x="200" y="103" textAnchor="middle" fill="#06b6d4" fontSize="11" fontWeight="600" fontFamily="var(--font-mono)">Telemetry Collector (OpenTelemetry)</text>

      {/* Three pillars */}
      <line x1="120" y1="116" x2="120" y2="145" stroke="#2a2a30" strokeWidth="1.5" />
      <line x1="200" y1="116" x2="200" y2="145" stroke="#2a2a30" strokeWidth="1.5" />
      <line x1="280" y1="116" x2="280" y2="145" stroke="#2a2a30" strokeWidth="1.5" />

      {/* Metrics */}
      <rect x="65" y="145" width="110" height="60" rx="8" fill="#141417" stroke="#3b82f6" strokeWidth="1.5" />
      <text x="120" y="166" textAnchor="middle" fill="#3b82f6" fontSize="10" fontWeight="600" fontFamily="var(--font-mono)">Metrics</text>
      <text x="120" y="182" textAnchor="middle" fill="#8b8b95" fontSize="8" fontFamily="var(--font-mono)">Latency · Tokens</text>
      <text x="120" y="195" textAnchor="middle" fill="#8b8b95" fontSize="8" fontFamily="var(--font-mono)">Success Rate · Cost</text>

      {/* Traces */}
      <rect x="145" y="145" width="110" height="60" rx="8" fill="#141417" stroke="#22c55e" strokeWidth="1.5" />
      <text x="200" y="166" textAnchor="middle" fill="#22c55e" fontSize="10" fontWeight="600" fontFamily="var(--font-mono)">Traces</text>
      <text x="200" y="182" textAnchor="middle" fill="#8b8b95" fontSize="8" fontFamily="var(--font-mono)">LLM Calls · Tools</text>
      <text x="200" y="195" textAnchor="middle" fill="#8b8b95" fontSize="8" fontFamily="var(--font-mono)">Reasoning Steps</text>

      {/* Logs */}
      <rect x="225" y="145" width="110" height="60" rx="8" fill="#141417" stroke="#f59e0b" strokeWidth="1.5" />
      <text x="280" y="166" textAnchor="middle" fill="#f59e0b" fontSize="10" fontWeight="600" fontFamily="var(--font-mono)">Logs</text>
      <text x="280" y="182" textAnchor="middle" fill="#8b8b95" fontSize="8" fontFamily="var(--font-mono)">Decisions · Errors</text>
      <text x="280" y="195" textAnchor="middle" fill="#8b8b95" fontSize="8" fontFamily="var(--font-mono)">State Changes</text>

      {/* arrows to dashboard */}
      {[120, 200, 280].map(x => (
        <line key={x} x1={x} y1="205" x2={200} y2="235" stroke="#2a2a30" strokeWidth="1" strokeDasharray="3 3" />
      ))}

      {/* Dashboard */}
      <rect x="100" y="235" width="200" height="44" rx="10" fill="#141417" stroke="#ef4444" strokeWidth="1.5" />
      <text x="200" y="255" textAnchor="middle" fill="#ef4444" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)">AgentOps Dashboard</text>
      <text x="200" y="270" textAnchor="middle" fill="#8b8b95" fontSize="8" fontFamily="var(--font-mono)">Alerts · Analytics · Debugging</text>

      {/* mock metrics at bottom */}
      <g>
        <text x="70" y="310" fill="#3b82f6" fontSize="18" fontWeight="700" fontFamily="var(--font-mono)">142ms</text>
        <text x="70" y="325" fill="#5a5a65" fontSize="8" fontFamily="var(--font-mono)">avg latency</text>
      </g>
      <g>
        <text x="180" y="310" fill="#22c55e" fontSize="18" fontWeight="700" fontFamily="var(--font-mono)">96.2%</text>
        <text x="180" y="325" fill="#5a5a65" fontSize="8" fontFamily="var(--font-mono)">success rate</text>
      </g>
      <g>
        <text x="290" y="310" fill="#f59e0b" fontSize="18" fontWeight="700" fontFamily="var(--font-mono)">$0.03</text>
        <text x="290" y="325" fill="#5a5a65" fontSize="8" fontFamily="var(--font-mono)">avg cost/task</text>
      </g>
    </svg>
  );
}

export default function EvaluationSlide() {
  return (
    <SplitLayout
      title="Evaluation, Monitoring & AgentOps"
      left={<ObservabilityDiagram />}
      right={
        <>
          <Bullet label="Three Pillars of Observability" desc="Metrics (quantitative KPIs), Traces (execution waterfall), Logs (event stream) — unified view of agent behavior." color="cyan" />
          <Bullet label="LLM-as-Judge Evaluation" desc="Use a separate LLM to evaluate agent outputs on criteria: correctness, helpfulness, safety, adherence to instructions." color="purple" />
          <Bullet label="Trace Visualization" desc="Waterfall diagrams showing every LLM call, tool invocation, and reasoning step. LangSmith, Langfuse, Arize Phoenix." color="green" />
          <Bullet label="Regression Testing" desc="Golden datasets of input-output pairs. Run after every prompt or model change. Automated pass/fail with diff analysis." color="blue" />
          <Bullet label="Cost Attribution" desc="Track token usage and API costs per agent, per task, per user. Identify expensive operations. Budget allocation and optimization." color="orange" />
          <Bullet label="Alert & Incident Response" desc="Threshold-based alerts for latency spikes, error rate increases, cost anomalies. PagerDuty integration. Automated runbooks." color="red" />
        </>
      }
    />
  );
}
