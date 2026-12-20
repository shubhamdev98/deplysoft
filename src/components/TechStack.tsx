"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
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

type TechField =
  | "Frontend"
  | "Backend"
  | "Database"
  | "CRM"
  | "Deployment"
  | "SEO";

const TECH_FIELDS: TechField[] = [
  "Frontend",
  "Backend",
  "Database",
  "CRM",
  "Deployment",
  "SEO",
];

interface TechItem {
  name: string;
  detail: string;
  field: TechField;
  iconSrc?: string;
  Icon?: LucideIcon;
}

const TECH_ITEMS: TechItem[] = [
  // Frontend (5)
  {
    name: "React & Next.js",
    detail: "SSR & App Router",
    field: "Frontend",
    Icon: Layers,
  },
  {
    name: "TypeScript",
    detail: "Typed Language",
    field: "Frontend",
    iconSrc: "/tech_img/typescript.png",
  },
  {
    name: "JavaScript",
    detail: "Core Engine",
    field: "Frontend",
    iconSrc: "/tech_img/javascript.png",
  },
  {
    name: "Tailwind CSS",
    detail: "Design Systems",
    field: "Frontend",
    Icon: Sparkles,
  },
  {
    name: "Figma",
    detail: "UI/UX Systems",
    field: "Frontend",
    iconSrc: "/tech_img/figma.png",
  },

  // Backend (5)
  {
    name: "Node.js",
    detail: "Event-Driven Runtime",
    field: "Backend",
    iconSrc: "/tech_img/node-js.png",
  },
  {
    name: "Express.js",
    detail: "API Framework",
    field: "Backend",
    Icon: Server,
  },
  {
    name: "Python",
    detail: "AI & Data APIs",
    field: "Backend",
    Icon: Terminal,
  },
  {
    name: "Golang",
    detail: "High Concurrency",
    field: "Backend",
    Icon: Cpu,
  },
  {
    name: "REST & GraphQL",
    detail: "API Architecture",
    field: "Backend",
    Icon: Network,
  },

  // Database (5)
  {
    name: "PostgreSQL",
    detail: "Relational DB",
    field: "Database",
    iconSrc: "/tech_img/postgresql.png",
  },
  {
    name: "MongoDB",
    detail: "Document Store",
    field: "Database",
    iconSrc: "/tech_img/mongodb.png",
  },
  {
    name: "Redis",
    detail: "In-Memory Cache",
    field: "Database",
    iconSrc: "/tech_img/redis.png",
  },
  {
    name: "MySQL",
    detail: "ACID Relational DB",
    field: "Database",
    iconSrc: "/tech_img/mysql.png",
  },
  {
    name: "Supabase",
    detail: "Realtime Postgres",
    field: "Database",
    Icon: Zap,
  },

  // CRM (5)
  {
    name: "Salesforce",
    detail: "Enterprise CRM",
    field: "CRM",
    Icon: Building2,
  },
  {
    name: "HubSpot",
    detail: "Sales & Marketing CRM",
    field: "CRM",
    Icon: Users,
  },
  {
    name: "WordPress",
    detail: "Headless CMS",
    field: "CRM",
    iconSrc: "/tech_img/wordpress.png",
  },
  {
    name: "Shopify Plus",
    detail: "Commerce CRM",
    field: "CRM",
    Icon: ShoppingBag,
  },
  {
    name: "Custom CRM",
    detail: "Bespoke Pipelines",
    field: "CRM",
    Icon: Workflow,
  },

  // Deployment (5)
  {
    name: "AWS",
    detail: "Cloud Infrastructure",
    field: "Deployment",
    iconSrc: "/tech_img/aws.png",
  },
  {
    name: "Docker",
    detail: "Containerization",
    field: "Deployment",
    iconSrc: "/tech_img/docker.png",
  },
  {
    name: "Kubernetes",
    detail: "Orchestration",
    field: "Deployment",
    Icon: Boxes,
  },
  {
    name: "Vercel",
    detail: "Edge Deployment",
    field: "Deployment",
    Icon: Globe,
  },
  {
    name: "CI/CD Pipelines",
    detail: "Zero-Downtime Rollout",
    field: "Deployment",
    Icon: GitBranch,
  },

  // SEO (5)
  {
    name: "Technical SEO",
    detail: "Crawl & Indexing",
    field: "SEO",
    Icon: Search,
  },
  {
    name: "Core Web Vitals",
    detail: "LCP, INP & CLS",
    field: "SEO",
    Icon: Gauge,
  },
  {
    name: "Schema / JSON-LD",
    detail: "Structured Data",
    field: "SEO",
    Icon: Code2,
  },
  {
    name: "Analytics & GA4",
    detail: "Conversion Tracking",
    field: "SEO",
    Icon: BarChart3,
  },
  {
    name: "Search Console",
    detail: "Index Telemetry",
    field: "SEO",
    Icon: Activity,
  },
];

export default function TechStack() {
  const [activeField, setActiveField] = useState<TechField>("Frontend");
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);

  const visibleItems = useMemo(
    () => TECH_ITEMS.filter((item) => item.field === activeField),
    [activeField]
  );

  return (
    <section
      id="technologies"
      className="relative w-full bg-[#050507] text-[#F4F4F5] px-0 sm:px-6 lg:px-8 overflow-hidden font-sans"
    >
      {/* Framed Container: Edge-to-edge on mobile, bordered frame on tablet/desktop */}
      <div className="relative max-w-7xl mx-auto bg-[#0a0a0a] border-b border-white/10 sm:border-l sm:border-r">
        {/* Section Header */}
        <div className="relative z-10 px-5 sm:px-12 lg:px-20 py-10 sm:py-16 md:py-20 overflow-hidden border-b border-white/10">
          <div className="relative z-10 flex flex-col max-w-3xl">
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[#F2F2F2] leading-[1.15]">
              Engineered with <br className="hidden sm:inline" />
              Modern Technologies
            </h2>

            <p className="mt-2.5 sm:mt-4 text-sm sm:text-lg text-zinc-400 leading-relaxed font-normal">
              We leverage battle-tested languages, high-performance database engines, CRM integrations, cloud deployment pipelines, and technical SEO.
            </p>
          </div>
        </div>

        {/* Field-Wise Category Filter Tabs */}
        <div className="border-b border-white/10 bg-[#0a0a0a] px-4 xs:px-5 sm:px-12 lg:px-20 py-4 sm:py-5">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            {TECH_FIELDS.map((field) => {
              const isActive = activeField === field;
              return (
                <button
                  key={field}
                  type="button"
                  onClick={() => {
                    setActiveField(field);
                    setHoveredTech(null);
                  }}
                  className={`rounded-full px-3.5 sm:px-4 py-1.5 sm:py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#024CAA] text-white border border-[#024CAA]"
                      : "bg-[#141414] text-zinc-300 border border-white/10 hover:border-[#024CAA]/60 hover:text-white"
                  }`}
                >
                  {field}
                </button>
              );
            })}
          </div>
        </div>

        {/* 5-Column Technology Grid UI */}
        <div className="px-4 xs:px-5 sm:px-12 lg:px-20 py-10 sm:py-16 bg-[#0a0a0a]">
          <div className="mx-auto w-full max-w-[960px] overflow-hidden rounded-2xl border border-white/15 bg-white/[0.02] backdrop-blur-sm">
            <div className="grid grid-cols-2 divide-x divide-y divide-white/10 sm:grid-cols-3 lg:grid-cols-5">
              {visibleItems.map((item) => {
                const isHovered = hoveredTech === item.name;
                const IconComponent = item.Icon;
                return (
                  <div
                    key={item.name}
                    onMouseEnter={() => setHoveredTech(item.name)}
                    onMouseLeave={() => setHoveredTech(null)}
                    className={`relative flex cursor-default flex-col items-center justify-center gap-2.5 px-4 py-6 transition-all duration-200 ${
                      isHovered
                        ? "bg-white/[0.08] opacity-100"
                        : hoveredTech !== null && !isHovered
                        ? "opacity-40"
                        : "opacity-90 hover:bg-white/[0.04]"
                    }`}
                  >
                    <div className="relative flex h-6 w-6 items-center justify-center text-white/90">
                      {item.iconSrc ? (
                        <Image
                          src={item.iconSrc}
                          alt={`${item.name} - ${item.detail}`}
                          width={24}
                          height={24}
                          unoptimized
                          className="h-6 w-6 object-contain"
                        />
                      ) : IconComponent ? (
                        <IconComponent className="h-5 w-5 text-white/90" aria-hidden="true" />
                      ) : null}
                    </div>
                    <span className="text-[14px] font-bold tracking-[-0.02em] text-white text-center">
                      {item.name}
                    </span>
                    <span className="text-[11px] font-medium text-white/55 text-center">
                      {item.detail}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Bar: Right corner "Explore Solutions" link */}
        <div className="px-5 sm:px-12 lg:px-20 py-4 sm:py-5 flex justify-end bg-[#0a0a0a] border-t border-white/10">
          <Link
            href="/solutions"
            className="group/more inline-flex items-center gap-1.5 text-sm sm:text-base font-medium text-zinc-300 hover:text-[#024CAA] transition-all duration-200 cursor-pointer"
          >
            <span className="underline-offset-4 group-hover/more:underline">
              Explore Solutions
            </span>
            <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover/more:text-[#024CAA] transition-transform duration-200 group-hover/more:translate-x-0.5 group-hover/more:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
