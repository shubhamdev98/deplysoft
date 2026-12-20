"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface TechItem {
  name: string;
  detail: string;
  iconSrc: string;
}

const TECH_ITEMS: TechItem[] = [
  {
    name: "TypeScript",
    detail: "Typed Language",
    iconSrc: "/tech_img/typescript.png",
  },
  {
    name: "JavaScript",
    detail: "Core Engine",
    iconSrc: "/tech_img/javascript.png",
  },
  {
    name: "Node.js",
    detail: "Backend Runtime",
    iconSrc: "/tech_img/node-js.png",
  },
  {
    name: "Figma",
    detail: "UI/UX Design",
    iconSrc: "/tech_img/figma.png",
  },
  {
    name: "PostgreSQL",
    detail: "Relational DB",
    iconSrc: "/tech_img/postgresql.png",
  },
  {
    name: "MongoDB",
    detail: "Document Store",
    iconSrc: "/tech_img/mongodb.png",
  },
  {
    name: "Redis",
    detail: "In-Memory Cache",
    iconSrc: "/tech_img/redis.png",
  },
  {
    name: "MySQL",
    detail: "Relational DB",
    iconSrc: "/tech_img/mysql.png",
  },
  {
    name: "Docker",
    detail: "Containerization",
    iconSrc: "/tech_img/docker.png",
  },
  {
    name: "AWS",
    detail: "Cloud Infrastructure",
    iconSrc: "/tech_img/aws.png",
  },
  {
    name: "WordPress",
    detail: "CMS & Platforms",
    iconSrc: "/tech_img/wordpress.png",
  },
  {
    name: "Redis Stream",
    detail: "Real-Time Data",
    iconSrc: "/tech_img/redis (1).png",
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
            <h2 className="text-xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[#F2F2F2] leading-[1.15]">
              Engineered with <br className="hidden sm:inline" />
              Modern Technologies
            </h2>

            <p className="mt-2.5 sm:mt-4 text-xs sm:text-lg text-zinc-400 leading-relaxed font-normal">
              We leverage battle-tested languages, high-performance database engines, and distributed caching systems to build resilient digital infrastructure.
            </p>
          </div>
        </div>

        {/* Technology Grid UI matching shubham-pn.vercel.app/about */}
        <div className="px-4 xs:px-5 sm:px-12 lg:px-20 py-10 sm:py-16 bg-[#0a0a0a]">
          <div className="mx-auto w-full max-w-[780px] overflow-hidden rounded-2xl border border-white/15 bg-white/[0.02] backdrop-blur-sm">
            <div className="grid grid-cols-2 divide-x divide-y divide-white/10 sm:grid-cols-4">
              {TECH_ITEMS.map((item) => {
                const isHovered = hoveredTech === item.name;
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
                      <Image
                        src={item.iconSrc}
                        alt={`${item.name} - ${item.detail}`}
                        width={24}
                        height={24}
                        unoptimized
                        className="h-6 w-6 object-contain"
                      />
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

        {/* Bottom Bar: Right corner "View All Technologies" link */}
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
