"use client";

import { useState } from "react";
import { TimelineLayout, Card } from "@/components/ui/layouts";

const stages = [
  { label: "Assist" },
  { label: "Augment" },
  { label: "Automate" },
];

const stageContent = [
  // Assist
  <>
    <h3 className="text-lg font-semibold text-blue mb-1">Level 1: AI-Assisted</h3>
    <p className="text-sm text-muted mb-4">Human-led workflows with AI providing suggestions and information retrieval. Low risk, high trust-building.</p>
    <div className="grid grid-cols-2 gap-3">
      <Card title="Customer Service" color="blue" items={[
        "Agent suggests responses to human reps",
        "Auto-retrieves customer history & KB articles",
        "Sentiment analysis in real-time",
        "ROI: 30% reduction in handle time",
      ]} />
      <Card title="Document Processing" color="green" items={[
        "Extract & classify incoming documents",
        "Pre-fill forms from scanned data",
        "Flag anomalies for human review",
        "ROI: 60% faster processing",
      ]} />
      <Card title="Sales Intelligence" color="purple" items={[
        "Lead scoring & prioritization",
        "Meeting prep: auto-research prospects",
        "Email draft suggestions",
        "ROI: 25% increase in conversion",
      ]} />
      <Card title="IT Help Desk" color="orange" items={[
        "Ticket classification & routing",
        "Suggest solutions from past tickets",
        "Auto-generate troubleshooting guides",
        "ROI: 40% faster resolution",
      ]} />
    </div>
  </>,
  // Augment
  <>
    <h3 className="text-lg font-semibold text-green mb-1">Level 2: AI-Augmented</h3>
    <p className="text-sm text-muted mb-4">Agents handle routine cases autonomously, humans focus on complex/exception cases. Human-in-the-loop for high-stakes decisions.</p>
    <div className="grid grid-cols-2 gap-3">
      <Card title="Financial Analysis" color="blue" items={[
        "Auto-generate financial reports & dashboards",
        "Anomaly detection in transactions",
        "Scenario modeling with human approval",
        "ROI: 50% reduction in analysis time",
      ]} />
      <Card title="Supply Chain Ops" color="green" items={[
        "Demand forecasting with auto-reorder",
        "Supplier risk monitoring",
        "Route optimization with manual overrides",
        "ROI: 20% inventory cost reduction",
      ]} />
      <Card title="HR Operations" color="purple" items={[
        "Automated screening & scheduling",
        "Onboarding workflow automation",
        "Policy Q&A with escalation",
        "ROI: 45% reduction in admin time",
      ]} />
      <Card title="Legal & Compliance" color="orange" items={[
        "Contract review & risk flagging",
        "Regulatory change monitoring",
        "Auto-draft compliance reports",
        "ROI: 35% faster contract cycles",
      ]} />
    </div>
  </>,
  // Automate
  <>
    <h3 className="text-lg font-semibold text-purple mb-1">Level 3: Fully Autonomous</h3>
    <p className="text-sm text-muted mb-4">End-to-end autonomous operations for well-defined processes. Human oversight via dashboards and exception handling.</p>
    <div className="grid grid-cols-2 gap-3">
      <Card title="DevOps / SRE" color="blue" items={[
        "Auto-detect, diagnose & remediate incidents",
        "Self-healing infrastructure",
        "Automated deployment pipelines",
        "ROI: 80% reduction in MTTR",
      ]} />
      <Card title="Data Pipeline Ops" color="green" items={[
        "Self-maintaining ETL pipelines",
        "Auto-schema evolution & migration",
        "Data quality monitoring & repair",
        "ROI: 70% reduction in data ops time",
      ]} />
      <Card title="Marketing Automation" color="purple" items={[
        "A/B test design, execution & analysis",
        "Dynamic content personalization",
        "Campaign optimization loop",
        "ROI: 3x improvement in ROAS",
      ]} />
      <Card title="Procurement" color="orange" items={[
        "Auto-negotiate with approved suppliers",
        "PO generation & approval routing",
        "Spend analytics & optimization",
        "ROI: 15% reduction in procurement costs",
      ]} />
    </div>
  </>,
];

export default function BusinessSlide() {
  const [active, setActive] = useState(0);

  return (
    <TimelineLayout
      title="Business Use-Case Design"
      stages={stages}
      active={active}
      onSelect={setActive}
    >
      {stageContent[active]}
    </TimelineLayout>
  );
}
