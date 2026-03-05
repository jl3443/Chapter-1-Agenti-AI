"use client";

import { useState } from "react";
import { TimelineLayout, Bullet } from "@/components/ui/layouts";

const stages = [
  { label: "Define" },
  { label: "Validate" },
  { label: "Execute" },
  { label: "Monitor" },
  { label: "Audit" },
  { label: "Improve" },
];

const stageContent = [
  // Define
  <>
    <h3 className="text-lg font-semibold text-blue mb-3">Define Policies & Boundaries</h3>
    <Bullet label="Behavioral Constraints" desc="Define what agents can and cannot do. Allowlists for tools, APIs, and data sources. Blocklists for dangerous operations." color="blue" />
    <Bullet label="Ethical Guidelines" desc="Encode organizational values: fairness, transparency, privacy. Content policies for generated outputs." color="purple" />
    <Bullet label="Compliance Requirements" desc="Map regulatory requirements (GDPR, HIPAA, SOX) to specific agent constraints. Data residency, consent tracking, right to explanation." color="green" />
    <Bullet label="Risk Classification" desc="Categorize agent actions by risk level (low/medium/high/critical). Higher risk → more guardrails and approvals required." color="orange" />
  </>,
  // Validate
  <>
    <h3 className="text-lg font-semibold text-green mb-3">Input & Output Validation</h3>
    <Bullet label="Input Sanitization" desc="Validate and sanitize all inputs before processing. Detect prompt injection attempts, malicious payloads, and adversarial inputs." color="red" />
    <Bullet label="Schema Validation" desc="Enforce strict JSON schemas for tool calls. Type checking, range validation, and required field enforcement." color="blue" />
    <Bullet label="Content Filtering" desc="Screen outputs for PII, toxicity, bias, and hallucinations. Multi-layer filters: regex → classifier → LLM judge." color="purple" />
    <Bullet label="Factuality Checking" desc="Cross-reference generated claims against authoritative sources. Confidence scoring and citation requirements." color="green" />
  </>,
  // Execute
  <>
    <h3 className="text-lg font-semibold text-orange mb-3">Safe Execution Controls</h3>
    <Bullet label="Sandboxed Execution" desc="Run agent code in isolated containers with resource limits (CPU, memory, network, filesystem). No host access." color="orange" />
    <Bullet label="Permission Boundaries" desc="Principle of least privilege. Agents only access tools and data needed for the current task. Time-limited access tokens." color="blue" />
    <Bullet label="Rate Limiting" desc="Throttle API calls, token usage, and action frequency. Prevent runaway agents from consuming excessive resources." color="red" />
    <Bullet label="Human-in-the-Loop Gates" desc="Require human approval for high-risk actions: financial transactions, data deletion, external communications, system modifications." color="green" />
  </>,
  // Monitor
  <>
    <h3 className="text-lg font-semibold text-purple mb-3">Real-Time Monitoring</h3>
    <Bullet label="Behavioral Anomaly Detection" desc="ML models trained on normal agent behavior. Alert on deviations: unusual tool usage patterns, unexpected data access, goal drift." color="purple" />
    <Bullet label="Token & Cost Tracking" desc="Real-time dashboards for token consumption, API costs, and resource usage. Budget alerts and automatic shutoffs." color="orange" />
    <Bullet label="Latency & Performance" desc="Track end-to-end execution time, tool call latency, and reasoning step count. SLA monitoring and alerting." color="blue" />
    <Bullet label="Safety Score Dashboard" desc="Composite safety metrics: hallucination rate, policy violations, user satisfaction, error frequency. Trend analysis." color="green" />
  </>,
  // Audit
  <>
    <h3 className="text-lg font-semibold text-red mb-3">Audit & Compliance</h3>
    <Bullet label="Complete Trace Logging" desc="Every agent decision, tool call, and output logged immutably. Structured logs with correlation IDs for full session reconstruction." color="blue" />
    <Bullet label="Decision Explanation" desc="For every output, generate an explanation chain: what data was used, what reasoning was applied, what alternatives were considered." color="purple" />
    <Bullet label="Compliance Reporting" desc="Automated compliance reports: data access logs, consent tracking, retention policy adherence, incident summaries." color="green" />
    <Bullet label="Incident Forensics" desc="When things go wrong: reconstruct the full decision chain, identify root cause, determine blast radius, and document remediation." color="red" />
  </>,
  // Improve
  <>
    <h3 className="text-lg font-semibold text-cyan mb-3">Continuous Improvement</h3>
    <Bullet label="Feedback Integration" desc="Collect user feedback (thumbs up/down, corrections, escalations). Feed into evaluation datasets and guardrail fine-tuning." color="blue" />
    <Bullet label="Adversarial Testing" desc="Regular red-teaming: prompt injection, jailbreaks, data exfiltration attempts. Update guardrails based on discovered vulnerabilities." color="red" />
    <Bullet label="Policy Evolution" desc="Version-controlled policies that evolve with new regulations, business requirements, and discovered failure modes." color="purple" />
    <Bullet label="Benchmark Tracking" desc="Track guardrail effectiveness over time: false positive rate, catch rate, user friction. Optimize the safety-usability balance." color="green" />
  </>,
];

export default function GuardrailsSlide() {
  const [active, setActive] = useState(0);

  return (
    <TimelineLayout
      title="Guardrails, Safety & Trust"
      stages={stages}
      active={active}
      onSelect={setActive}
    >
      {stageContent[active]}
    </TimelineLayout>
  );
}
