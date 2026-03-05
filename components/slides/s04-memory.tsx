"use client";

import { useState } from "react";
import { DeepDiveLayout, Bullet, Card } from "@/components/ui/layouts";

/* ── Memory Architecture SVG ── */
function MemoryDiagram() {
  return (
    <svg viewBox="0 0 600 220" className="w-full h-full">
      {/* Agent core */}
      <rect x="240" y="10" width="120" height="40" rx="8" fill="#141417" stroke="#3b82f6" strokeWidth="1.5" />
      <text x="300" y="35" textAnchor="middle" fill="#3b82f6" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)">Agent Core</text>

      {/* arrows down */}
      <line x1="270" y1="50" x2="120" y2="80" stroke="#2a2a30" strokeWidth="1.5" strokeDasharray="4 3" />
      <line x1="300" y1="50" x2="300" y2="80" stroke="#2a2a30" strokeWidth="1.5" strokeDasharray="4 3" />
      <line x1="330" y1="50" x2="480" y2="80" stroke="#2a2a30" strokeWidth="1.5" strokeDasharray="4 3" />

      {/* Short-term */}
      <rect x="40" y="80" width="160" height="130" rx="10" fill="#141417" stroke="#f59e0b" strokeWidth="1.5" />
      <text x="120" y="102" textAnchor="middle" fill="#f59e0b" fontSize="11" fontWeight="600" fontFamily="var(--font-mono)">Short-Term</text>
      <text x="120" y="125" textAnchor="middle" fill="#8b8b95" fontSize="9" fontFamily="var(--font-mono)">Context Window</text>
      <text x="120" y="145" textAnchor="middle" fill="#8b8b95" fontSize="9" fontFamily="var(--font-mono)">Scratchpad</text>
      <text x="120" y="165" textAnchor="middle" fill="#8b8b95" fontSize="9" fontFamily="var(--font-mono)">Working State</text>
      <text x="120" y="185" textAnchor="middle" fill="#8b8b95" fontSize="9" fontFamily="var(--font-mono)">Conversation Buffer</text>

      {/* Long-term */}
      <rect x="220" y="80" width="160" height="130" rx="10" fill="#141417" stroke="#a855f7" strokeWidth="1.5" />
      <text x="300" y="102" textAnchor="middle" fill="#a855f7" fontSize="11" fontWeight="600" fontFamily="var(--font-mono)">Long-Term</text>
      <text x="300" y="125" textAnchor="middle" fill="#8b8b95" fontSize="9" fontFamily="var(--font-mono)">Vector DB (RAG)</text>
      <text x="300" y="145" textAnchor="middle" fill="#8b8b95" fontSize="9" fontFamily="var(--font-mono)">Knowledge Graph</text>
      <text x="300" y="165" textAnchor="middle" fill="#8b8b95" fontSize="9" fontFamily="var(--font-mono)">Episodic Memory</text>
      <text x="300" y="185" textAnchor="middle" fill="#8b8b95" fontSize="9" fontFamily="var(--font-mono)">Semantic Index</text>

      {/* External Knowledge */}
      <rect x="400" y="80" width="160" height="130" rx="10" fill="#141417" stroke="#22c55e" strokeWidth="1.5" />
      <text x="480" y="102" textAnchor="middle" fill="#22c55e" fontSize="11" fontWeight="600" fontFamily="var(--font-mono)">External</text>
      <text x="480" y="125" textAnchor="middle" fill="#8b8b95" fontSize="9" fontFamily="var(--font-mono)">Enterprise Docs</text>
      <text x="480" y="145" textAnchor="middle" fill="#8b8b95" fontSize="9" fontFamily="var(--font-mono)">APIs & Databases</text>
      <text x="480" y="165" textAnchor="middle" fill="#8b8b95" fontSize="9" fontFamily="var(--font-mono)">Web Search</text>
      <text x="480" y="185" textAnchor="middle" fill="#8b8b95" fontSize="9" fontFamily="var(--font-mono)">File Systems</text>
    </svg>
  );
}

const tabContent = [
  // Types
  <>
    <Bullet label="Working Memory (Short-Term)" desc="Context window contents, scratchpad variables, and conversation buffer. Limited by token count. Cleared between sessions." color="orange" />
    <Bullet label="Episodic Memory" desc="Records of past interactions and their outcomes. Enables agents to learn from experience: 'Last time I tried X, it failed because Y.'" color="purple" />
    <Bullet label="Semantic Memory" desc="General knowledge stored in vector databases. Retrieved via similarity search (RAG) to augment the agent's context with relevant facts." color="blue" />
    <Bullet label="Procedural Memory" desc="Learned procedures, tool-use patterns, and successful strategies. Stored as templates or few-shot examples for similar future tasks." color="green" />
  </>,
  // Storage
  <>
    <div className="grid grid-cols-2 gap-3">
      <Card title="Vector Databases" color="blue" items={["Pinecone, Weaviate, Qdrant, ChromaDB", "Embedding-based similarity search", "Metadata filtering & hybrid search", "Chunking strategies: token, semantic, recursive"]} />
      <Card title="Knowledge Graphs" color="purple" items={["Neo4j, Amazon Neptune", "Entity-relationship modeling", "Multi-hop reasoning support", "Schema evolution & versioning"]} />
      <Card title="Key-Value & Cache" color="green" items={["Redis, DynamoDB", "Session state management", "Tool result caching", "Fast retrieval for hot data"]} />
      <Card title="Relational & Document" color="orange" items={["PostgreSQL + pgvector", "MongoDB Atlas Vector Search", "Hybrid structured + unstructured", "ACID compliance for critical data"]} />
    </div>
  </>,
  // Governance
  <>
    <Bullet label="Data Classification" desc="Tag memory entries by sensitivity level (public, internal, confidential, restricted). Apply access controls per classification." color="red" />
    <Bullet label="Retention Policies" desc="Define TTL (time-to-live) for different memory types. Auto-expire stale data. Comply with GDPR right-to-be-forgotten." color="orange" />
    <Bullet label="Access Control" desc="RBAC for memory stores. Agent-level permissions: which agents can read/write which memory partitions. Audit trails." color="blue" />
    <Bullet label="Quality Management" desc="Deduplicate entries, resolve conflicts, validate facts against authoritative sources. Prevent memory poisoning attacks." color="purple" />
  </>,
  // Enterprise
  <>
    <Bullet label="Multi-Tenant Isolation" desc="Strict memory partitioning between tenants. No cross-contamination of customer data. Encryption at rest and in transit." color="blue" />
    <Bullet label="Scalable Ingestion" desc="Batch and streaming pipelines for document ingestion. Handle millions of embeddings with horizontal scaling." color="green" />
    <Bullet label="Search Quality Optimization" desc="Reranking models, query expansion, hybrid (keyword + vector) search. Measure and optimize recall@k metrics." color="purple" />
    <Bullet label="Cost Management" desc="Tiered storage (hot/warm/cold), embedding model selection (quality vs. cost), and caching strategies to control vector DB costs." color="orange" />
  </>,
];

const tabLabels = ["Types", "Storage", "Governance", "Enterprise"];

export default function MemorySlide() {
  const [tab, setTab] = useState(0);

  return (
    <DeepDiveLayout
      title="Memory & Knowledge"
      tabs={tabLabels}
      activeTab={tab}
      onTab={setTab}
      diagram={<MemoryDiagram />}
    >
      {tabContent[tab]}
    </DeepDiveLayout>
  );
}
