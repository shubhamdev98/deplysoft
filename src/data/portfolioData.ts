export interface ProjectMetric {
  label: string;
  value: string;
  sublabel?: string;
}

export type ProjectCategory =
  | "All Work"
  | "E-Commerce"
  | "Generative AI"
  | "FinTech"
  | "Hospitality"
  | "Cloud & Systems"
  | "Healthcare & AI"
  | "SaaS & CRM"
  | "Mobile & On-Demand";

export interface Project {
  id: string;
  title: string;
  client: string;
  industry: string;
  category:
    | "E-Commerce"
    | "Generative AI"
    | "FinTech"
    | "Hospitality"
    | "Cloud & Systems"
    | "Healthcare & AI"
    | "SaaS & CRM"
    | "Mobile & On-Demand";
  year: string;
  summary: string;
  description: string;
  challenge: string;
  solution: string;
  architectureHighlights: string[];
  impact: ProjectMetric[];
  technologies: string[];
  deliverables: string[];
  image: string;
  featured?: boolean;
}

export const PORTFOLIO_PROJECTS: Project[] = [
  {
    id: "ecommerce-platform",
    title: "Next-Gen Enterprise E-Commerce Engine",
    client: "Global Retail Brands Group",
    industry: "Retail & Consumer Goods",
    category: "E-Commerce",
    year: "2025",
    featured: true,
    summary:
      "A high-concurrency headless digital commerce platform processing $120M+ in annual GMV with sub-50ms catalog indexing and dynamic checkout flows.",
    description:
      "A scalable, multi-tenant digital commerce storefront architected for ultra-low latency catalog search, high-concurrency checkout pipelines, and seamless global payment gateway integrations.",
    challenge:
      "The client's legacy monolithic eCommerce store struggled under Black Friday peaks, suffering from 4.8s initial page loads, frequent PostgreSQL connection pool exhaustion, and a 14% cart abandonment rate caused by slow multi-step checkout sequences.",
    solution:
      "Deplysoft re-architected the entire storefront onto Next.js App Router with edge-rendered dynamic catalog pages, distributed Redis caching, and an event-driven Go microservices order pipeline connected to Stripe Treasury and Algolia instant search.",
    architectureHighlights: [
      "Sub-50ms Edge SSR catalog rendering using Next.js and Cloudflare Workers",
      "Distributed inventory lock mechanism backed by Redis Redlock to eliminate overselling",
      "Single-page multi-currency checkout integrating Stripe, PayPal, and Apple Pay",
      "Automated CI/CD canary releases deploying without customer interruption",
    ],
    impact: [
      { label: "Conversion Lift", value: "+142%", sublabel: "Direct conversion rate surge" },
      { label: "Global TTFB", value: "32 ms", sublabel: "Sub-50ms edge cached responses" },
      { label: "Annual GMV", value: "$120M+", sublabel: "High concurrency peak volume" },
      { label: "Peak Uptime", value: "99.99%", sublabel: "Zero downtime during flash sales" },
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Redis", "Stripe API", "Algolia", "Docker", "Node.js"],
    deliverables: [
      "Headless Multi-Tenant Storefront",
      "Global Inventory Synchronization Service",
      "Automated Tax & Multi-Currency Engine",
      "Executive Analytics & GMV Dashboard",
    ],
    image: "/projects/E-commerce_website_i_want_to_add_in_postfoio_website._w-0.jpg",
  },
  {
    id: "cognitive-ai-observability",
    title: "Cognitive AI Observability & Multi-Agent Telemetry",
    client: "NeuroScale Systems Corp",
    industry: "Artificial Intelligence & SaaS",
    category: "Generative AI",
    year: "2026",
    featured: true,
    summary:
      "A mission-critical observability and evaluation platform for autonomous LLM agents, tracking token utilization, latency drifts, and hallucination metrics in real time.",
    description:
      "An enterprise-grade telemetry and observability workspace that monitors, evaluates, and debugs multi-agent LLM workflows across heterogeneous model providers with sub-millisecond precision.",
    challenge:
      "Enterprises deploying production autonomous agents lacked end-to-end tracing across nested tool calls, suffered from unpredictable token consumption spikes, and had no automated way to detect subtle hallucination drifts before reaching end customers.",
    solution:
      "Built a high-throughput streaming telemetry collector capable of ingesting 150,000 token events/sec into ClickHouse, paired with an OpenTelemetry agent hook, automated semantic hallucination scoring, and an interactive trace timeline UI.",
    architectureHighlights: [
      "Real-time event streaming pipeline processing 150K+ events/sec via Apache Kafka and ClickHouse",
      "Automated semantic evaluation and hallucination drift scoring using fine-tuned evaluator models",
      "Interactive distributed trace timeline visualizing agent reasoning loops and tool call latency",
      "Enterprise cost governor enforcing strict per-tenant token quotas and budget alerts",
    ],
    impact: [
      { label: "Token Spend", value: "-38%", sublabel: "Reduced redundant prompt calls" },
      { label: "Event Ingestion", value: "150K+", sublabel: "Telemetry events per second" },
      { label: "Ingestion P99", value: "< 12 ms", sublabel: "Ultra-low overhead instrumentation" },
      { label: "Audit Compliance", value: "100%", sublabel: "SOC 2 & enterprise trace auditability" },
    ],
    technologies: ["Python", "FastAPI", "Next.js", "Apache Kafka", "ClickHouse", "OpenTelemetry", "Vector DB"],
    deliverables: [
      "OpenTelemetry Instrumentation SDK",
      "Real-Time Stream Processing Collector",
      "Agent Trace & Graph Visualizer",
      "Automated Evaluation & Alerting Suite",
    ],
    image: "/projects/cognitive-ai-observability.png",
  },
  {
    id: "finpulse-treasury-platform",
    title: "FinPulse Treasury & Institutional Ledger Platform",
    client: "Apex Institutional Capital",
    industry: "Financial Services & Asset Management",
    category: "FinTech",
    year: "2025",
    featured: false,
    summary:
      "An ultra-low latency treasury liquidity desk and double-entry immutable ledger engine reconciling over $4.2B in multi-asset daily settlement volume.",
    description:
      "A mission-critical institutional capital desk delivering real-time multi-currency liquidity management, automated Fedwire/SWIFT transaction reconciliation, and provable ledger auditability.",
    challenge:
      "Cross-border treasury settlement across 28 global currencies relied on antiquated end-of-day batch processing, generating an 18-hour settlement lag, regulatory reconciliation overhead, and elevated counterparty risk.",
    solution:
      "Engineered an event-driven Go and Rust microservices architecture implementing double-entry cryptographic ledger immutability, automated Fedwire and SWIFT MT940 parsing, and real-time capital allocation modeling with sub-10ms routing.",
    architectureHighlights: [
      "Immutable append-only ledger engine with cryptographic state verification",
      "Sub-8ms order execution and liquidity routing across 40+ global banking partners",
      "Automated real-time reconciliation engine eliminating overnight batch delays",
      "SOC 2 Type II and ISO 27001 compliant cloud infrastructure deployed on AWS GovCloud",
    ],
    impact: [
      { label: "Daily Volume", value: "$4.2B+", sublabel: "Reconciled daily transactions" },
      { label: "Routing Latency", value: "< 8 ms", sublabel: "Median order execution speed" },
      { label: "Ledger Accuracy", value: "100%", sublabel: "Mathematical zero-drift precision" },
      { label: "Compliance SLA", value: "SOC 2", sublabel: "Type II certified infrastructure" },
    ],
    technologies: ["Go", "Rust", "PostgreSQL", "gRPC", "Redis Cluster", "Kubernetes", "AWS GovCloud"],
    deliverables: [
      "Double-Entry Core Ledger Engine",
      "High-Frequency Liquidity Routing Desk",
      "Automated Fedwire/SWIFT Reconciliation Hub",
      "Real-Time Risk & Margin Exposure Portal",
    ],
    image: "/projects/finpulse-treasury-platform.png",
  },
  {
    id: "culinary-hospitality",
    title: "Aura Dining & Hospitality Platform",
    client: "Aura Hospitality Group",
    industry: "Hospitality & Food Services",
    category: "Hospitality",
    year: "2025",
    featured: false,
    summary:
      "An immersive digital dining and reservation platform featuring dynamic real-time table management, curated interactive menus, and seamless POS backend synchronization.",
    description:
      "A bespoke guest reservation experience and real-time floor plan orchestration suite serving 14 fine-dining destinations with live POS integration and zero double bookings.",
    challenge:
      "Managing high-velocity dinner seatings across multiple premier locations with disparate legacy POS terminals caused frequent table double-bookings, 20% no-show rates, and disconnected guest preference tracking.",
    solution:
      "Created a unified cloud-native reservation platform featuring real-time WebSocket seat availability, guest dining history insights, automated SMS confirmations with deposit guarantees, and seamless two-way Toast POS synchronization.",
    architectureHighlights: [
      "Real-time WebSocket floor plan syncing table statuses across host stands in milliseconds",
      "Intelligent reservation optimization engine maximizing seating turns during peak hours",
      "Integrated deposit authorization system reducing restaurant no-shows by 40%",
      "Interactive 60fps digital tasting menu with dietary filtering and sommelier pairings",
    ],
    impact: [
      { label: "Direct Bookings", value: "+85%", sublabel: "Bypassed third-party commission fees" },
      { label: "Double Bookings", value: "0%", sublabel: "Zero scheduling conflicts achieved" },
      { label: "Guest Rating", value: "4.9 / 5", sublabel: "From over 18,000 verified dinners" },
      { label: "No-Show Reduction", value: "-40%", sublabel: "Enforced smart SMS deposit flow" },
    ],
    technologies: ["React", "Node.js", "WebSockets", "PostgreSQL", "Tailwind CSS", "Twilio API", "Toast POS Sync"],
    deliverables: [
      "Guest Reservation & Seating Web App",
      "Host Stand Floor Plan Management Console",
      "Real-Time Toast POS Synchronization Bridge",
      "Automated Guest SMS Notification Engine",
    ],
    image: "/projects/restorent_restaurant_website_i_want_to_add_in_postfoio_w-0.jpg",
  },
  {
    id: "nexus-cloud-orchestration",
    title: "Nexus Multi-Cloud Orchestration & Edge Mesh",
    client: "HyperCloud Global Technologies",
    industry: "Cloud Infrastructure & DevOps",
    category: "Cloud & Systems",
    year: "2025",
    featured: false,
    summary:
      "A zero-trust cloud orchestration mesh providing automated multi-region failover, Kubernetes cluster fleets, and declarative infrastructure automation.",
    description:
      "An enterprise-scale control plane orchestrating 14,000+ containerized workloads across AWS, Google Cloud, and bare-metal edge nodes with automated zero-downtime BGP failover.",
    challenge:
      "Managing heterogeneous infrastructure across 3 cloud providers created severe configuration drifts, required 4 hours of manual triage during regional outages, and generated exorbitant cross-region egress charges.",
    solution:
      "Deployed a unified GitOps control plane with Terraform and ArgoCD, paired with an Envoy-powered edge ingress mesh that continuously probes latency across 12 worldwide regions and reroutes traffic autonomously within 300ms.",
    architectureHighlights: [
      "Decentralized Envoy service mesh delivering zero-trust mTLS encryption across all nodes",
      "Automated BGP DNS failover rerouting global traffic within 300ms of zone degradation",
      "Declarative GitOps cluster management with instant canary rollbacks",
      "FinOps automated spot instance orchestrator slashing compute costs by 45%",
    ],
    impact: [
      { label: "Multi-Cloud SLA", value: "99.999%", sublabel: "Five-nines enterprise availability" },
      { label: "Lead Time", value: "-52%", sublabel: "Faster release cycle deployment" },
      { label: "Active Regions", value: "12", sublabel: "Global low-latency edge zones" },
      { label: "Failover Time", value: "< 300 ms", sublabel: "Zero user-facing degradation" },
    ],
    technologies: ["Kubernetes", "Terraform", "Go", "Envoy", "ArgoCD", "Prometheus", "AWS", "Google Cloud"],
    deliverables: [
      "Multi-Cloud GitOps Control Plane",
      "Automated Latency Ingress Router",
      "Distributed Prometheus & Grafana Mesh",
      "Automated FinOps Cost Governor",
    ],
    image: "/projects/nexus-cloud-orchestration.png",
  },
  {
    id: "synapse-genomics-platform",
    title: "Synapse Clinical Intelligence & Genomics Pipeline",
    client: "BioVanguard Therapeutics",
    industry: "BioTech & Precision Medicine",
    category: "Healthcare & AI",
    year: "2026",
    featured: false,
    summary:
      "A secure HIPAA-compliant distributed data pipeline analyzing variant genomes, identifying oncological markers, and surfacing precision medicine targets.",
    description:
      "A high-throughput distributed bioinformatics platform processing terabytes of whole-genome sequencing datasets to accelerate oncological target identification from days to hours.",
    challenge:
      "Clinical researchers were constrained by monolithic sequencing pipelines taking 36+ hours per sample, stalling critical patient matching for clinical trials and complicating compliance audits.",
    solution:
      "Engineered an automated Nextflow workflow leveraging GPU-accelerated variant callers on AWS Batch, coupled with an interactive Next.js clinical explorer featuring patient pseudonymization and HIPAA-compliant cryptographic audit trails.",
    architectureHighlights: [
      "Distributed Nextflow workflow processing raw FASTQ data into annotated VCFs in 9 hours",
      "GPU-accelerated DeepVariant inference accelerating genomic alignment by 4x",
      "End-to-end patient pseudonymization and AES-256 encrypted biological dataset lakehouse",
      "Interactive chromosome browser visualizing oncological mutations and drug interactions",
    ],
    impact: [
      { label: "Pipeline Speed", value: "-75%", sublabel: "Cut run time from 36h to 9h" },
      { label: "Variant Precision", value: "99.4%", sublabel: "Concordance across benchmark SNPs" },
      { label: "Data Volume", value: "40 TB+", sublabel: "Securely processed genomic data" },
      { label: "Regulatory Status", value: "HIPAA", sublabel: "Fully validated clinical pipeline" },
    ],
    technologies: ["Python", "Nextflow", "Next.js", "TypeScript", "AWS Batch", "Docker", "DuckDB"],
    deliverables: [
      "Distributed Genomic Sequencing Engine",
      "Interactive Oncological Target Explorer",
      "Cryptographic HIPAA Compliance Audit Store",
      "Multi-Tenant Lab Workspace",
    ],
    image: "/projects/synapse-genomics-platform.png",
  },
  {
    id: "enterprise-crm-platform",
    title: "Smarter CRM & Revenue Workflow Suite",
    client: "NexaForce Enterprise SaaS",
    industry: "B2B SaaS & Sales Intelligence",
    category: "SaaS & CRM",
    year: "2026",
    featured: true,
    summary:
      "An intelligent enterprise CRM and pipeline automation platform empowering sales teams with real-time revenue telemetry, lead scoring, and automated deal workflows.",
    description:
      "A comprehensive multi-tenant CRM workspace engineered for high-velocity revenue teams, unifying lead capture, deal stage automation, and real-time conversion analytics.",
    challenge:
      "Growing B2B revenue teams were slowed down by fragmented spreadsheets, delayed lead assignment, and clunky legacy CRMs that lacked real-time pipeline forecasting and automated follow-up triggers.",
    solution:
      "Architected a reactive Next.js and TypeScript workspace backed by event-driven Node.js workflow engines and PostgreSQL, delivering instant deal stage transitions, automated email/calendar sync, and live cohort revenue dashboards.",
    architectureHighlights: [
      "Real-time WebSocket pipeline synchronization updating deal boards across distributed sales teams",
      "Visual no-code workflow automation builder triggering instant lead routing and task assignment",
      "Role-based multi-tenant workspace isolation with granular field-level audit logs",
      "Predictive revenue growth analytics powered by time-series aggregation queries",
    ],
    impact: [
      { label: "Happy Clients", value: "10K+", sublabel: "Active enterprise organizations" },
      { label: "Growth Boost", value: "300%", sublabel: "Accelerated pipeline velocity" },
      { label: "Conversion Rate", value: "43%", sublabel: "Qualified deal close ratio" },
      { label: "Support SLA", value: "24/7", sublabel: "Dedicated enterprise reliability" },
    ],
    technologies: ["Next.js", "TypeScript", "React", "PostgreSQL", "Redis", "Tailwind CSS", "Node.js"],
    deliverables: [
      "Multi-Tenant CRM Web Workspace",
      "Automated Workflow & Lead Routing Engine",
      "Real-Time Revenue Analytics Dashboard",
      "Bi-Directional Calendar & Email Sync",
    ],
    image: "/projects/enterprise-crm-platform.jpg",
  },
  {
    id: "foodfast-delivery-app",
    title: "FoodFast On-Demand Delivery Platform",
    client: "FoodFast Mobility Pvt. Ltd.",
    industry: "FoodTech & Hyperlocal Logistics",
    category: "Mobile & On-Demand",
    year: "2026",
    featured: true,
    summary:
      "A high-velocity hyperlocal food delivery mobile platform across iOS and Android featuring instant restaurant discovery, live courier GPS tracking, and seamless checkout.",
    description:
      "A cross-platform consumer food ordering app, merchant dispatch console, and real-time rider routing system serving thousands of concurrent hyperlocal orders per minute.",
    challenge:
      "Peak dinner surges overwhelmed legacy dispatch APIs, resulting in stale restaurant availability, inaccurate courier ETA predictions, and payment timeouts during high-concurrency flash promotions.",
    solution:
      "Built native-feel React Native mobile apps paired with a geospatial Redis GeoHash dispatch service, WebSocket live rider tracking, and idempotent multi-gateway payment orchestration supporting UPI, Apple Pay, and cards.",
    architectureHighlights: [
      "Sub-second geospatial restaurant indexing and category discovery backed by Redis GeoHash",
      "Live courier GPS telemetry streaming over WebSockets for accurate minute-by-minute ETAs",
      "Idempotent checkout pipeline with instant wallet, UPI, Apple Pay, and card fallback",
      "Unified merchant tablet app syncing kitchen prep times directly with rider dispatch",
    ],
    impact: [
      { label: "Order Checkout", value: "< 1.2s", sublabel: "End-to-end payment confirmation" },
      { label: "GPS Accuracy", value: "99.8%", sublabel: "Real-time live courier tracking" },
      { label: "Peak Load", value: "12K/min", sublabel: "Concurrent peak dinner orders" },
      { label: "App Rating", value: "4.9 / 5", sublabel: "Across App Store & Google Play" },
    ],
    technologies: ["React Native", "TypeScript", "Node.js", "PostgreSQL", "Redis", "WebSockets", "Stripe API"],
    deliverables: [
      "iOS & Android Consumer Ordering Apps",
      "Real-Time Courier Dispatch & GPS Engine",
      "Merchant Kitchen Management Tablet App",
      "Multi-Gateway Secure Payment Hub",
    ],
    image: "/projects/foodfast-delivery-app.jpg",
  },
];
