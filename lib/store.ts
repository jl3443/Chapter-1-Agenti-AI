import { create } from "zustand";

export interface SlideInfo {
  id: number;
  title: string;
  section: string;
  layout: "hero" | "split" | "full" | "compare" | "deepdive" | "timeline" | "custom";
}

export const SLIDES: SlideInfo[] = [
  { id: 0,  title: "Agentic AI Systems",               section: "Cover",         layout: "hero" },
  { id: 1,  title: "What is an AI Agent?",              section: "Agentic AI",    layout: "split" },
  { id: 2,  title: "Agent Architectures & Patterns",    section: "Architectures", layout: "full" },
  { id: 3,  title: "Tool Use & Action Execution",       section: "Tool Use",      layout: "split" },
  { id: 4,  title: "Memory & Knowledge",                section: "Memory",        layout: "deepdive" },
  { id: 5,  title: "Reasoning, Planning & Decision",    section: "Reasoning",     layout: "full" },
  { id: 6,  title: "Multi-Agent Systems",               section: "MAS",           layout: "compare" },
  { id: 7,  title: "Orchestration & Workflow",           section: "Orchestration", layout: "deepdive" },
  { id: 8,  title: "Guardrails, Safety & Trust",        section: "Guardrails",    layout: "timeline" },
  { id: 9,  title: "Evaluation, Monitoring & AgentOps", section: "Evaluation",    layout: "split" },
  { id: 10, title: "Enterprise Integration & Platform",  section: "Enterprise",    layout: "full" },
  { id: 11, title: "Business Use-Case Design",          section: "Business",      layout: "timeline" },
  { id: 12, title: "Summary & Future Directions",       section: "Summary",       layout: "custom" },
];

interface SlideStore {
  current: number;
  direction: number;
  total: number;
  go: (i: number) => void;
  next: () => void;
  prev: () => void;
}

export const useSlides = create<SlideStore>((set, get) => ({
  current: 0,
  direction: 1,
  total: SLIDES.length,
  go: (i) => {
    const { current, total } = get();
    if (i >= 0 && i < total && i !== current) set({ current: i, direction: i > current ? 1 : -1 });
  },
  next: () => { const { current, total } = get(); if (current < total - 1) set({ current: current + 1, direction: 1 }); },
  prev: () => { const { current } = get(); if (current > 0) set({ current: current - 1, direction: -1 }); },
}));
