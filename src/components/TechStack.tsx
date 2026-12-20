"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Layers,
  Terminal,
  Search,
  Building2,
  type LucideIcon,
} from "lucide-react";

interface TechItem {
  name: string;
  detail: string;
  iconSrc?: string;
  Icon?: LucideIcon;
}

const TECH_ITEMS: TechItem[] = [
  {
    name: "React & Next.js",
    detail: "SSR & App Router",
    Icon: Layers,
  },
  {
    name: "TypeScript",
    detail: "Typed Language",
    iconSrc: "/tech_img/typescript.png",
  },
  {
    name: "Node.js",
    detail: "Backend Runtime",
    iconSrc: "/tech_img/node-js.png",
  },
  {
    name: "Python",
    detail: "AI & Data APIs",
    Icon: Terminal,
  },
  {
    name: "PostgreSQL",
    detail: "Relational DB",
    iconSrc: "/tech_img/postgresql.png",
  },
  {
    name: "Redis",
    detail: "In-Memory Cache",
    iconSrc: "/tech_img/redis.png",
  },
  {
    name: "Salesforce",
    detail: "Enterprise CRM",
    Icon: Building2,
  },
  {
    name: "AWS",
    detail: "Cloud Infrastructure",
    iconSrc: "/tech_img/aws.png",
  },
  {
    name: "Docker",
    detail: "Containerization",
    iconSrc: "/tech_img/docker.png",
  },
  {
    name: "Technical SEO",
    detail: "Crawl & Indexing",
    Icon: Search,
  },
];

export default function TechStack() {
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);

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

        {/* 5-Column Full-Width & Full-Height Technology Grid */}
        <div className="relative w-full bg-[#0a0a0a]">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-px bg-white/10">
            {TECH_ITEMS.map((item) => {
              const isHovered = hoveredTech === item.name;
              const IconComponent = item.Icon;
              return (
                <div
                  key={item.name}
                  onMouseEnter={() => setHoveredTech(item.name)}
                  onMouseLeave={() => setHoveredTech(null)}
                  className={`relative flex cursor-default flex-col items-center justify-center gap-2.5 px-4 py-8 sm:py-14 transition-all duration-200 ${
                    isHovered
                      ? "bg-[#1a1a1f] opacity-100"
                      : hoveredTech !== null && !isHovered
                      ? "bg-[#0d0d10] opacity-40"
                      : "bg-[#111111]/95 opacity-95 hover:bg-[#16115E]/35"
                  }`}
                >
                  <div className="relative flex h-7 w-7 items-center justify-center text-white/90">
                    {item.iconSrc ? (
                      <Image
                        src={item.iconSrc}
                        alt={`${item.name} - ${item.detail}`}
                        width={28}
                        height={28}
                        unoptimized
                        className="h-7 w-7 object-contain"
                      />
                    ) : IconComponent ? (
                      <IconComponent className="h-6 w-6 text-white/90" aria-hidden="true" />
                    ) : null}
                  </div>
                  <span className="text-[14px] sm:text-[15px] font-bold tracking-[-0.02em] text-white text-center">
                    {item.name}
                  </span>
                  <span className="text-[11px] sm:text-xs font-medium text-white/55 text-center">
                    {item.detail}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Bar: Right corner "View All Technologies" link */}
        <div className="px-5 sm:px-12 lg:px-20 py-4 sm:py-5 flex justify-end bg-[#0a0a0a] border-t border-white/10">
          <Link
            href="/technologies"
            className="group/more inline-flex items-center gap-1.5 text-sm sm:text-base font-medium text-zinc-300 hover:text-[#024CAA] transition-all duration-200 cursor-pointer"
          >
            <span className="underline-offset-4 group-hover/more:underline">
              View All Technologies
            </span>
            <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover/more:text-[#024CAA] transition-transform duration-200 group-hover/more:translate-x-0.5 group-hover/more:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
