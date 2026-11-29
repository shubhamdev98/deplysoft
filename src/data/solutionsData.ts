export interface SolutionItem {
  id: string;
  title: string;
  category:
    | "AI & Autonomous Systems"
    | "Distributed Systems & Cloud"
    | "FinTech & Digital Commerce"
    | "DevOps & Zero-Trust"
    | "Spatial & Mobile";
  badge: string;
  headline: string;
  description: string;
  capabilities: string[];
  metrics: { label: string; value: string }[];
  technologies: string[];
  featured?: boolean;
}

export const SOLUTION_CATEGORIES = [
  "All",
  "AI & Autonomous Systems",
  "Distributed Systems & Cloud",
  "FinTech & Digital Commerce",
  "DevOps & Zero-Trust",
  "Spatial & Mobile",
] as const;

export const SOLUTIONS_DATA: SolutionItem[] = [
  {
    id: "autonomous-ai-agents",
    title: "Autonomous AI Agents & Multi-Agent Orchestration",
    category: "AI & Autonomous Systems",
    badge: "Enterprise AI",
    headline: "Deterministic multi-agent workflows, tool-use guardrails, and self-healing LLM pipelines.",
    description:
      "We architect production-grade autonomous agent clusters that execute complex enterprise workflows without hallucination loops. Built with semantic caching, deterministic state machines, and real-time human-in-the-loop validation.",
    capabilities: [
      "Dynamic tool-calling guardrails and payload validation",
      "Sub-second vector retrieval with hybrid semantic RAG",
      "Self-healing execution queues with automated error recovery",
      "Private on-premises and VPC model deployment (Llama 3, Mistral, DeepSeek)",
    ],
    metrics: [
      { label: "Cost Reduction", value: "68%" },
      { label: "Task Accuracy", value: "99.4%" },
      { label: "P95 Inference Latency", value: "< 240ms" },
    ],
    technologies: ["PyTorch", "LangGraph", "vLLM", "Qdrant", "Redis", "TypeScript"],
    featured: true,
  },
  {
    id: "low-latency-distributed-systems",
    title: "Sub-Millisecond Distributed Ingestion Engines",
    category: "Distributed Systems & Cloud",
    badge: "High Concurrency",
    headline: "Event-driven real-time architectures handling 1M+ transactions per second.",
    description:
      "High-throughput data backbones designed for zero packet loss and predictable microsecond latencies. We replace bottlenecked legacy messaging pipelines with custom Rust and Go event-stream brokers.",
    capabilities: [
      "Deterministic event ordering and idempotent message processing",
      "Kernel-bypass networking with DPDK and eBPF acceleration",
      "Distributed cache synchronization with Redis Cluster & DragonflyDB",
      "Multi-region state replication with Raft-consensus engines",
    ],
    metrics: [
      { label: "Throughput Capacity", value: "1.2M+ ops/s" },
      { label: "P99 Response Time", value: "< 0.4ms" },
      { label: "Packet Loss SLA", value: "0.000%" },
    ],
    technologies: ["Rust", "Go", "Kafka", "Redis", "eBPF", "Kubernetes"],
    featured: true,
  },
  {
    id: "enterprise-fintech-ledgers",
    title: "PCI-Compliant FinTech & High-Frequency Ledgers",
    category: "FinTech & Digital Commerce",
    badge: "Mission Critical",
    headline: "Immutable double-entry transaction ledgers with sub-50ms global settlement.",
    description:
      "Financial software architectures engineered for strict ACID compliance, fraud prevention, and zero-reconciliation discrepancies across multi-currency treasury and payment channels.",
    capabilities: [
      "Cryptographically verified double-entry immutable ledgers",
      "Automated card network settlement and bank ACH reconciliation",
      "Real-time fraud scoring and anomaly isolation pipelines",
      "SOC 2 Type II and PCI DSS Level 1 compliant data vaults",
    ],
    metrics: [
      { label: "Reconciliation Rate", value: "100.0%" },
      { label: "Settlement Latency", value: "< 45ms" },
      { label: "Processed Volume", value: "$4.2B+" },
    ],
    technologies: ["PostgreSQL", "Go", "AWS Nitro Enclaves", "Temporal", "Docker"],
  },
  {
    id: "cloud-devops-zero-trust",
    title: "Zero-Downtime Kubernetes & Zero-Trust Mesh",
    category: "DevOps & Zero-Trust",
    badge: "Infrastructure",
    headline: "Multi-cloud Kubernetes clusters with automated mTLS and declarative GitOps.",
    description:
      "Modernize legacy hosting into resilient cloud infrastructure that deploys continuously without maintenance windows. Hardened with automated certificate rotation and eBPF network telemetry.",
    capabilities: [
      "Declarative GitOps deployments managed via ArgoCD & Helm",
      "Automated traffic shifting with canary releases and instant rollback",
      "End-to-end mTLS encryption using Istio and Cilium service meshes",
      "Cloud FinOps tooling saving up to 42% on compute overhead",
    ],
    metrics: [
      { label: "Production Uptime", value: "99.999%" },
      { label: "Deploy Frequency", value: "50+/day" },
      { label: "Rollback Speed", value: "< 3 sec" },
    ],
    technologies: ["Kubernetes", "Terraform", "Cilium", "ArgoCD", "AWS", "Datadog"],
  },
  {
    id: "headless-enterprise-commerce",
    title: "Headless Omni-Channel Commerce Platforms",
    category: "FinTech & Digital Commerce",
    badge: "Digital Commerce",
    headline: "Lightning-fast digital storefronts with sub-second catalog search and checkout.",
    description:
      "Decoupled commerce architectures built on Next.js 16 App Router and edge networks, converting millions of global shoppers with instant page transitions and high-concurrency checkout elasticity.",
    capabilities: [
      "Edge-rendered dynamic product catalog with incremental static regeneration",
      "Distributed inventory lock systems preventing overselling",
      "Multi-tenant localized tax, currency, and language engines",
      "Real-time POS and ERP synchronization pipelines",
    ],
    metrics: [
      { label: "Median TTFB", value: "< 35ms" },
      { label: "Checkout Concurrency", value: "25k req/s" },
      { label: "Conversion Uplift", value: "+34%" },
    ],
    technologies: ["Next.js 16", "React 19", "Tailwind CSS", "Shopify Plus", "Redis"],
  },
  {
    id: "spatial-and-mobile-engineering",
    title: "VisionOS & Native High-Performance Mobile",
    category: "Spatial & Mobile",
    badge: "Next-Gen Mobile",
    headline: "Immersive spatial computing interfaces and ultra-responsive native mobile apps.",
    description:
      "Engineering native iOS, Android, and VisionOS applications with 120Hz smooth animations, offline-first SQLite synchronization, and hardware-accelerated metal rendering.",
    capabilities: [
      "Apple VisionOS spatial UI and interactive 3D WebXR rendering",
      "Native Swift & Kotlin apps with shared Kotlin Multiplatform business logic",
      "Local-first encrypted data sync for seamless offline utility",
      "Biometric authentication and secure enclave credential management",
    ],
    metrics: [
      { label: "Frame Rate", value: "120 FPS" },
      { label: "Crash-Free Rate", value: "99.98%" },
      { label: "Cold Start Time", value: "< 400ms" },
    ],
    technologies: ["Swift", "SwiftUI", "Kotlin", "React Native", "VisionOS", "SQLite"],
  },
];
