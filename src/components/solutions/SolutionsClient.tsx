"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ArrowUpRight } from "lucide-react";
import { SolutionItem, SOLUTION_CATEGORIES } from "@/data/solutionsData";
import GsapButton from "@/components/ui/GsapButton";

interface SolutionsClientProps {
  solutions: SolutionItem[];
}

export default function SolutionsClient({ solutions }: SolutionsClientProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const featuredSolution = useMemo(
    () => solutions.find((s) => s.featured) || solutions[0],
    [solutions]
  );

  const filteredSolutions = useMemo(() => {
    if (activeCategory === "All") {
      return solutions.filter((s) => s.id !== featuredSolution?.id);
    }
    return solutions.filter((s) => s.category === activeCategory);
  }, [solutions, activeCategory, featuredSolution]);

  return (
    <div className="w-full">
      {/* Interactive Domain Filter Bar */}
      <div className="border-b border-white/10 bg-[#0a0a0a] px-4 xs:px-5 sm:px-12 lg:px-20 py-4 sm:py-5">
        <div className="flex flex-wrap items-center gap-2">
          {SOLUTION_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-3.5 sm:px-4 py-1.5 sm:py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#024CAA] text-white border border-[#024CAA]"
                    : "bg-[#141414] text-zinc-300 border border-white/10 hover:border-[#024CAA]/60 hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Featured Architecture Spotlight (Shown when 'All' is selected) */}
      {activeCategory === "All" && featuredSolution && (
        <div className="border-b border-white/10 bg-[#0a0a0a]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left 7 Cols: Architectural Narrative & Capabilities */}
            <div className="lg:col-span-7 p-6 sm:p-10 lg:p-14 border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium mb-4">
                  <span className="rounded-full bg-[#024CAA]/20 border border-[#024CAA]/50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-blue-300">
                    Featured Architecture
                  </span>
                  <span className="text-zinc-400">{featuredSolution.category}</span>
                </div>

                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-[-0.03em] text-[#F2F2F2] leading-tight break-words">
                  {featuredSolution.title}
                </h2>

                <p className="mt-3 text-sm sm:text-base md:text-lg text-zinc-200 font-medium leading-relaxed break-words">
                  {featuredSolution.headline}
                </p>

                <p className="mt-2.5 text-sm text-zinc-400 font-normal leading-relaxed break-words">
                  {featuredSolution.description}
                </p>

                {/* Capabilities List */}
                <div className="mt-6 pt-6 border-t border-white/10">
                  <div className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-3.5">
                    Core Capabilities
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-zinc-300">
                    {featuredSolution.capabilities.map((cap, cIdx) => (
                      <li key={cIdx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#024CAA] shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Right 5 Cols: Production Telemetry & Stack Panel */}
            <div className="lg:col-span-5 p-6 sm:p-10 lg:p-14 bg-[#111111]/95 flex flex-col justify-between gap-6">
              <div className="space-y-6">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-3">
                    Measured Production Benchmarks
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3">
                    {featuredSolution.metrics.map((metric, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl bg-[#141414] border border-white/10 p-4 flex items-center justify-between"
                      >
                        <span className="text-xs font-medium text-zinc-400">
                          {metric.label}
                        </span>
                        <span className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                          {metric.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2.5">
                    Reference Stack
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {featuredSolution.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-white/10 px-3 py-1 text-xs font-mono text-zinc-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-white/10">
                <GsapButton href="#contact" variant="primary" size="md">
                  <span>Consult with Lead Architect</span>
                  <ArrowRight className="w-4 h-4" />
                </GsapButton>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Solutions Catalog Grid (Clean 2-Column Connected Layout) */}
      <div className="relative w-full border-b border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-white/10">
          {filteredSolutions.map((item) => (
            <article
              key={item.id}
              id={item.id}
              className="group relative bg-[#111111]/95 hover:bg-[#16115E]/35 p-6 sm:p-8 lg:p-10 flex flex-col justify-between transition-colors duration-300"
            >
              <div>
                {/* Top Meta Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                    {item.category}
                  </span>
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-bold text-zinc-200">
                    {item.badge}
                  </span>
                </div>

                {/* Title & Summary */}
                <h3 className="text-lg sm:text-xl lg:text-2xl font-bold tracking-[-0.02em] text-[#F2F2F2] leading-snug break-words">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm font-medium text-zinc-200 leading-relaxed break-words">
                  {item.headline}
                </p>
                <p className="mt-2 text-sm text-zinc-400 font-normal leading-relaxed break-words">
                  {item.description}
                </p>

                {/* Key Metrics Strip */}
                <div className="mt-6 grid grid-cols-1 xs:grid-cols-3 gap-3">
                  {item.metrics.map((metric, mIdx) => (
                    <div
                      key={mIdx}
                      className="rounded-xl bg-[#141414] border border-white/10 p-3"
                    >
                      <div className="text-base sm:text-lg font-bold text-white tracking-tight leading-none">
                        {metric.value}
                      </div>
                      <div className="text-[11px] text-zinc-400 mt-1.5 leading-snug">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Full Capabilities List */}
                <ul className="mt-6 space-y-2 text-xs sm:text-sm text-zinc-300">
                  {item.capabilities.map((cap, cIdx) => (
                    <li key={cIdx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#024CAA] shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Footer: Tech Stack & Action */}
              <div className="mt-7 pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {item.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-white/5 border border-white/10 px-2.5 py-0.5 text-[11px] font-mono text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <Link
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-200 hover:text-blue-400 transition-colors shrink-0"
                >
                  <span>Discuss Architecture</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* 4-Step Engineering Delivery Framework */}
      <div className="bg-[#050507] border-b border-white/10">
        <div className="px-4 xs:px-5 sm:px-12 lg:px-20 py-10 sm:py-16 border-b border-white/10">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-400 block mb-1.5">
              Engineering Delivery Framework
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-[-0.03em] text-[#F2F2F2] leading-tight break-words">
              How We Architect &amp; Ship Solutions
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-zinc-400 leading-relaxed font-normal break-words">
              From initial threat modeling to live sub-millisecond edge telemetry, our process guarantees deterministic production outcomes.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10">
          {[
            {
              step: "01",
              title: "Discovery & Threat Modeling",
              desc: "We analyze transaction concurrency, latency thresholds, security postures, and edge bottlenecks.",
            },
            {
              step: "02",
              title: "Architectural Blueprinting",
              desc: "Developing deterministic state diagrams, schema definitions, and micro-benchmarked prototypes.",
            },
            {
              step: "03",
              title: "Hardened Implementation",
              desc: "Writing modular, type-safe code backed by automated end-to-end integration test suites.",
            },
            {
              step: "04",
              title: "24/7 Telemetry & Rollout",
              desc: "Zero-downtime canary deployment, Datadog observability, and real-time P99 latency tracking.",
            },
          ].map((phase, idx) => (
            <div
              key={idx}
              className="bg-[#111111]/95 hover:bg-[#16115E]/35 p-6 sm:p-8 flex flex-col justify-between transition-colors"
            >
              <div>
                <div className="text-xs font-mono font-bold text-blue-400 mb-3">
                  PHASE {phase.step}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#F2F2F2] leading-snug break-words">
                  {phase.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal break-words">
                  {phase.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Consultation Card */}
      <div className="bg-[#141414] text-white px-4 py-8 sm:p-10 lg:p-14">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h3 className="text-lg xs:text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#F2F2F2] leading-snug break-words">
              Need a Custom Distributed Solution?
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed break-words">
              Talk directly with our core engineering leadership. We design, benchmark, and deploy enterprise systems tailored to your mission-critical requirements.
            </p>
          </div>

          <div className="shrink-0">
            <GsapButton href="#contact" variant="brand" size="md">
              <span>Consult with Lead Engineer</span>
              <ArrowRight className="w-4 h-4" />
            </GsapButton>
          </div>
        </div>
      </div>
    </div>
  );
}
