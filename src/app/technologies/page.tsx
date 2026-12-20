import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronRight,
  ArrowRight,
  Layers,
  Terminal,
  Cpu,
  Network,
  Users,
  Workflow,
  Boxes,
  GitBranch,
  Search,
  Gauge,
  Code2,
  BarChart3,
  Building2,
  Server,
  Zap,
  ShoppingBag,
  Globe,
  Activity,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ConnectWithUs from "@/components/ConnectWithUs";
import GsapButton from "@/components/ui/GsapButton";

export const metadata: Metadata = {
  title: "Technologies & Engineering Stack | Deplysoft",
  description:
    "Explore Deplysoft's full technology stack across Frontend, Backend, Databases, CRM, Cloud Deployment, and Technical SEO.",
  alternates: {
    canonical: "/technologies",
  },
  openGraph: {
    title: "Technologies & Engineering Stack | Deplysoft",
    description:
      "Battle-tested languages, high-performance databases, CRM integrations, cloud deployment pipelines, and technical SEO frameworks.",
    url: "https://deplysoft.com/technologies",
    siteName: "Deplysoft",
    locale: "en_US",
    type: "website",
  },
};

interface TechDetail {
  name: string;
  role: string;
  description: string;
  iconSrc?: string;
  Icon?: LucideIcon;
}

interface TechFieldGroup {
  id: string;
  field: string;
  tagline: string;
  items: TechDetail[];
}

const TECH_GROUPS: TechFieldGroup[] = [
  {
    id: "frontend",
    field: "Frontend Engineering",
    tagline:
      "Edge-rendered interfaces, strict type safety, and responsive design systems engineered for sub-second interaction.",
    items: [
      {
        name: "React & Next.js",
        role: "SSR & App Router",
        description:
          "Server components, streaming SSR, and edge caching for instant page loads and high-converting digital experiences.",
        Icon: Layers,
      },
      {
        name: "TypeScript",
        role: "Typed Language",
        description:
          "End-to-end static type safety across shared schemas, API contracts, and complex UI state.",
        iconSrc: "/tech_img/typescript.png",
      },
      {
        name: "JavaScript",
        role: "Core Engine",
        description:
          "Modern ES2024+ runtime patterns optimized for low bundle overhead and smooth 60fps interactivity.",
        iconSrc: "/tech_img/javascript.png",
      },
      {
        name: "Tailwind CSS",
        role: "Design Systems",
        description:
          "Tokenized utility styling enabling consistent dark-mode interfaces, responsive grids, and zero runtime CSS.",
        Icon: Sparkles,
      },
      {
        name: "Figma",
        role: "UI/UX Systems",
        description:
          "Component-driven design systems, interactive prototypes, and pixel-accurate engineering handoffs.",
        iconSrc: "/tech_img/figma.png",
      },
    ],
  },
  {
    id: "backend",
    field: "Backend & APIs",
    tagline:
      "High-concurrency runtimes, deterministic microservices, and low-latency API gateways built for enterprise throughput.",
    items: [
      {
        name: "Node.js",
        role: "Event-Driven Runtime",
        description:
          "Non-blocking I/O services powering real-time APIs, WebSockets, and high-throughput web backends.",
        iconSrc: "/tech_img/node-js.png",
      },
      {
        name: "Express.js",
        role: "API Framework",
        description:
          "Lean, battle-tested HTTP middleware pipelines with strict validation, rate limiting, and RBAC.",
        Icon: Server,
      },
      {
        name: "Python",
        role: "AI & Data APIs",
        description:
          "FastAPI services, LLM orchestration pipelines, RAG retrieval engines, and ML inference backends.",
        Icon: Terminal,
      },
      {
        name: "Golang",
        role: "High Concurrency",
        description:
          "Compiled microservices and distributed event brokers engineered for predictable sub-millisecond latency.",
        Icon: Cpu,
      },
      {
        name: "REST & GraphQL",
        role: "API Architecture",
        description:
          "Versioned REST endpoints and federated GraphQL schemas with OpenAPI contracts and edge caching.",
        Icon: Network,
      },
    ],
  },
  {
    id: "database",
    field: "Database & Caching",
    tagline:
      "ACID-compliant relational engines, distributed document stores, and sub-millisecond in-memory caching layers.",
    items: [
      {
        name: "PostgreSQL",
        role: "Relational DB",
        description:
          "Mission-critical relational storage with advanced indexing, partitioning, and pgvector embeddings.",
        iconSrc: "/tech_img/postgresql.png",
      },
      {
        name: "MongoDB",
        role: "Document Store",
        description:
          "Flexible JSON document schemas, sharded clusters, and high-velocity aggregation pipelines.",
        iconSrc: "/tech_img/mongodb.png",
      },
      {
        name: "Redis",
        role: "In-Memory Cache",
        description:
          "Sub-millisecond caching, distributed locks, rate limiting, and real-time pub/sub messaging.",
        iconSrc: "/tech_img/redis.png",
      },
      {
        name: "MySQL",
        role: "ACID Relational DB",
        description:
          "Proven high-throughput transactional storage with read-replica scaling and automated failover.",
        iconSrc: "/tech_img/mysql.png",
      },
      {
        name: "Supabase",
        role: "Realtime Postgres",
        description:
          "Managed Postgres with Row-Level Security, realtime subscriptions, and edge functions.",
        Icon: Zap,
      },
    ],
  },
  {
    id: "crm",
    field: "CRM & Content Platforms",
    tagline:
      "Unified customer pipelines, headless content delivery, and automated revenue workflows synced with your core product.",
    items: [
      {
        name: "Salesforce",
        role: "Enterprise CRM",
        description:
          "Bi-directional API sync, custom Apex/REST integrations, and automated enterprise lead routing.",
        Icon: Building2,
      },
      {
        name: "HubSpot",
        role: "Sales & Marketing CRM",
        description:
          "Automated lifecycle attribution, webhook pipelines, and custom CRM portal integrations.",
        Icon: Users,
      },
      {
        name: "WordPress",
        role: "Headless CMS",
        description:
          "Decoupled editorial workflows with GraphQL/REST APIs feeding fast Next.js frontends.",
        iconSrc: "/tech_img/wordpress.png",
      },
      {
        name: "Shopify Plus",
        role: "Commerce CRM",
        description:
          "Headless storefronts, custom checkout extensions, and real-time ERP/inventory synchronization.",
        Icon: ShoppingBag,
      },
      {
        name: "Custom CRM",
        role: "Bespoke Pipelines",
        description:
          "Tailored internal revenue, support, and operations dashboards built around your exact workflows.",
        Icon: Workflow,
      },
    ],
  },
  {
    id: "deployment",
    field: "Deployment & Cloud",
    tagline:
      "Zero-downtime multi-region infrastructure, containerized orchestration, and automated GitOps delivery.",
    items: [
      {
        name: "AWS",
        role: "Cloud Infrastructure",
        description:
          "High-availability architectures on ECS, EKS, Lambda, RDS, and global CloudFront edge networks.",
        iconSrc: "/tech_img/aws.png",
      },
      {
        name: "Docker",
        role: "Containerization",
        description:
          "Reproducible multi-stage container builds ensuring parity from local development to production.",
        iconSrc: "/tech_img/docker.png",
      },
      {
        name: "Kubernetes",
        role: "Orchestration",
        description:
          "Auto-scaling production clusters with zero-downtime rolling updates and self-healing pods.",
        Icon: Boxes,
      },
      {
        name: "Vercel",
        role: "Edge Deployment",
        description:
          "Global edge network, instant preview environments, and atomic Next.js deployments.",
        Icon: Globe,
      },
      {
        name: "CI/CD Pipelines",
        role: "Zero-Downtime Rollout",
        description:
          "Automated GitHub Actions, TypeScript checks, and canary releases with instant rollback.",
        Icon: GitBranch,
      },
    ],
  },
  {
    id: "seo",
    field: "SEO & Performance",
    tagline:
      "Search-first architecture, Core Web Vitals optimization, and structured data engineered into every release.",
    items: [
      {
        name: "Technical SEO",
        role: "Crawl & Indexing",
        description:
          "Clean semantic HTML, dynamic sitemaps, canonical hygiene, and SSR crawlability.",
        Icon: Search,
      },
      {
        name: "Core Web Vitals",
        role: "LCP, INP & CLS",
        description:
          "Sub-second Largest Contentful Paint, zero layout shift, and optimized font/image loading.",
        Icon: Gauge,
      },
      {
        name: "Schema / JSON-LD",
        role: "Structured Data",
        description:
          "Rich snippet JSON-LD graphs for organizations, articles, services, and FAQs.",
        Icon: Code2,
      },
      {
        name: "Analytics & GA4",
        role: "Conversion Tracking",
        description:
          "Privacy-safe event telemetry, funnel attribution, and real-time conversion dashboards.",
        Icon: BarChart3,
      },
      {
        name: "Search Console",
        role: "Index Telemetry",
        description:
          "Continuous monitoring of index coverage, search impressions, and organic ranking health.",
        Icon: Activity,
      },
    ],
  },
];

export default function TechnologiesPage() {
  return (
    <main className="min-h-screen bg-[#050507] font-sans text-[#F4F4F5]">
      <Navbar />

      <section className="relative w-full bg-[#050507] px-0 sm:px-6 lg:px-8 overflow-hidden font-sans">
        {/* Outer Framed Container */}
        <div className="relative max-w-7xl mx-auto bg-[#0a0a0a] border-b border-white/10 sm:border-l sm:border-r">
          {/* Page Hero Header */}
          <div className="px-4 xs:px-5 sm:px-12 lg:px-20 pt-8 sm:pt-14 pb-6 sm:pb-12 border-b border-white/10 bg-[#0a0a0a]">
            <nav className="flex items-center gap-1.5 text-xs text-zinc-400 font-medium mb-3 sm:mb-6">
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
              <span className="text-[#024CAA] font-semibold">Technologies</span>
            </nav>

            <div className="max-w-3xl">
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[#F2F2F2] leading-tight sm:leading-[1.15] break-words">
                Modern Engineering Stack &amp; <br className="hidden sm:inline" />
                Core Technologies
              </h1>
              <p className="mt-2.5 sm:mt-4 text-sm sm:text-base md:text-lg text-zinc-400 font-normal leading-relaxed break-words">
                A complete breakdown of the languages, frameworks, databases, CRM platforms, cloud deployment tools, and SEO systems powering Deplysoft builds.
              </p>
            </div>

            {/* Quick Jump Links */}
            <div className="mt-6 flex flex-wrap gap-2">
              {TECH_GROUPS.map((group) => (
                <a
                  key={group.id}
                  href={`#${group.id}`}
                  className="rounded-full bg-[#141414] border border-white/10 hover:border-[#024CAA] px-3.5 py-1.5 text-xs font-semibold text-zinc-300 hover:text-white transition-colors"
                >
                  {group.field}
                </a>
              ))}
            </div>
          </div>

          {/* Field-by-Field Sections */}
          <div className="divide-y divide-white/10">
            {TECH_GROUPS.map((group, idx) => (
              <div key={group.id} id={group.id} className="scroll-mt-24 bg-[#0a0a0a]">
                {/* Group Header */}
                <div className="px-4 xs:px-5 sm:px-12 lg:px-20 py-8 sm:py-12 border-b border-white/10">
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div className="max-w-2xl">
                      <span className="font-mono text-xs font-bold text-[#024CAA] uppercase tracking-wider block mb-1.5">
                        {String(idx + 1).padStart(2, "0")} • Technology Domain
                      </span>
                      <h2 className="text-xl sm:text-3xl font-bold tracking-[-0.02em] text-[#F2F2F2]">
                        {group.field}
                      </h2>
                      <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                        {group.tagline}
                      </p>
                    </div>
                  </div>
                </div>

                {/* 5-Column Full-Width Hairline Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-px bg-white/10">
                  {group.items.map((item) => {
                    const IconComponent = item.Icon;
                    return (
                      <div
                        key={item.name}
                        className="group bg-[#111111]/95 hover:bg-[#16115E]/35 p-6 sm:p-7 flex flex-col justify-between transition-colors duration-200"
                      >
                        <div>
                          <div className="flex items-center justify-between mb-5">
                            <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 group-hover:border-[#024CAA]/60 flex items-center justify-center transition-colors">
                              {item.iconSrc ? (
                                <Image
                                  src={item.iconSrc}
                                  alt={`${item.name} - ${item.role}`}
                                  width={24}
                                  height={24}
                                  unoptimized
                                  className="w-6 h-6 object-contain"
                                />
                              ) : IconComponent ? (
                                <IconComponent
                                  className="w-5 h-5 text-white/90"
                                  aria-hidden="true"
                                />
                              ) : null}
                            </div>
                          </div>

                          <h3 className="text-base font-bold text-[#F2F2F2] tracking-[-0.01em]">
                            {item.name}
                          </h3>
                          <span className="mt-0.5 block text-[11px] font-mono text-blue-400">
                            {item.role}
                          </span>
                          <p className="mt-3 text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Consultation Banner */}
          <div className="border-t border-white/10 bg-[#141414] text-white px-4 py-8 sm:p-10 lg:p-14">
            <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="max-w-xl">
                <h3 className="text-lg xs:text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#F2F2F2] leading-snug break-words">
                  Need Help Selecting the Right Stack?
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed break-words">
                  Our senior architects evaluate throughput, team velocity, and total cost of ownership to design a stack built for scale.
                </p>
              </div>

              <div className="shrink-0">
                <GsapButton href="#contact" variant="brand" size="md">
                  <span>Talk to Engineering</span>
                  <ArrowRight className="w-4 h-4" />
                </GsapButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ConnectWithUs />
      <Footer />
    </main>
  );
}
