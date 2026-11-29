"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SolutionItem } from "@/data/solutionsData";
import GsapButton from "@/components/ui/GsapButton";

interface SolutionsClientProps {
  solutions: SolutionItem[];
}

export default function SolutionsClient({ solutions }: SolutionsClientProps) {
  // Featured solution spotlight (top card)
  const featuredSolution = solutions.find((s) => s.featured) || solutions[0];
  const displaySolutions = solutions.filter((s) => s.id !== featuredSolution?.id);

  return (
    <div className="w-full">
      {/* Featured Solution Spotlight (like /blog featured hero card) */}
      {featuredSolution && (
        <div className="border-b border-zinc-200 bg-white">
          <div className="p-6 sm:p-10 lg:p-14 max-w-5xl mx-auto">
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 font-medium mb-3">
              <span className="text-[#3A46CA] font-semibold uppercase tracking-wider">
                {featuredSolution.category}
              </span>
              <span className="text-zinc-300">•</span>
              <span className="text-zinc-600 font-medium">Enterprise Architecture Spotlight</span>
            </div>

            <h2 className="text-xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-zinc-950 leading-tight break-words">
              {featuredSolution.title}
            </h2>

            <p className="mt-3 text-sm sm:text-base md:text-lg text-zinc-800 font-medium leading-relaxed break-words">
              {featuredSolution.headline}
            </p>

            <p className="mt-2 text-xs sm:text-sm md:text-base text-zinc-600 font-normal leading-relaxed break-words">
              {featuredSolution.description}
            </p>

            {/* Clean Key Metrics */}
            <div className="mt-6 pt-5 border-t border-zinc-100 grid grid-cols-3 gap-4 max-w-2xl">
              {featuredSolution.metrics.map((metric, idx) => (
                <div key={idx}>
                  <div className="text-lg sm:text-2xl font-bold text-zinc-950 tracking-tight leading-none">
                    {metric.value}
                  </div>
                  <div className="text-xs text-zinc-500 mt-1.5 leading-snug break-words">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Key Capabilities */}
            <div className="mt-6 pt-5 border-t border-zinc-100">
              <div className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-3">
                Architectural Highlights:
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-zinc-700">
                {featuredSolution.capabilities.map((cap, cIdx) => (
                  <li key={cIdx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#3A46CA] shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{cap}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Bar */}
            <div className="mt-8 pt-5 border-t border-zinc-200 flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs text-zinc-500">
                Stack: {featuredSolution.technologies.join(", ")}
              </div>
              <Link
                href="#contact"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#3A46CA] hover:text-[#2c36a6] transition-colors"
              >
                <span>Consult with Lead Architect</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Grid of Solutions (matching /blog article grid style) */}
      <div className="px-4 py-8 sm:p-10 lg:p-12 bg-white">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {displaySolutions.map((item) => (
            <article
              key={item.id}
              className="relative bg-white border border-zinc-200 p-5 sm:p-6 flex flex-col justify-between hover:border-zinc-400 transition-colors"
            >
              <div>
                {/* Category text */}
                <div className="text-xs font-semibold uppercase tracking-wider text-[#3A46CA] mb-2">
                  {item.category}
                </div>

                {/* Title */}
                <h3 className="text-base sm:text-lg font-bold text-zinc-950 leading-snug break-words">
                  {item.title}
                </h3>

                {/* Headline & Description */}
                <p className="mt-2 text-xs sm:text-sm font-medium text-zinc-800 leading-relaxed break-words">
                  {item.headline}
                </p>
                <p className="mt-2 text-xs sm:text-sm text-zinc-600 font-normal leading-relaxed break-words">
                  {item.description}
                </p>

                {/* Key Capabilities with Icon */}
                <ul className="mt-3.5 space-y-1.5 text-xs text-zinc-700">
                  {item.capabilities.slice(0, 2).map((cap, cIdx) => (
                    <li key={cIdx} className="flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#3A46CA] shrink-0 mt-0.5" />
                      <span className="leading-snug line-clamp-1">{cap}</span>
                    </li>
                  ))}
                </ul>

                {/* Minimal Metric Indicator */}
                <div className="mt-4 pt-3 border-t border-zinc-100 flex items-center justify-between text-xs">
                  <span className="font-bold text-zinc-950 text-sm">
                    {item.metrics[0]?.value}
                  </span>
                  <span className="text-zinc-500">
                    {item.metrics[0]?.label}
                  </span>
                </div>

                {/* Technologies text */}
                <div className="mt-3 text-[11px] text-zinc-500 leading-normal">
                  Stack: {item.technologies.slice(0, 4).join(", ")}
                </div>
              </div>

              {/* Footer Action */}
              <div className="mt-5 pt-3 border-t border-zinc-100 flex items-center justify-between">
                <span className="text-[11px] text-zinc-400 font-medium">
                  Enterprise SLA
                </span>
                <Link
                  href="#contact"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-950 hover:text-[#3A46CA] transition-colors"
                >
                  <span>Discuss</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* 4-Step Engineering Delivery Framework */}
      <div className="border-t border-zinc-200 bg-zinc-50/50 px-4 xs:px-5 sm:px-12 lg:px-20 py-10 sm:py-16">
        <div className="max-w-5xl mx-auto">
          <div className="max-w-2xl mb-8 sm:mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#3A46CA] block mb-1">
              Engineering Delivery Framework
            </span>
            <h2 className="text-xl sm:text-3xl font-bold tracking-tight text-zinc-950 leading-tight break-words">
              How We Architect &amp; Ship Solutions
            </h2>
            <p className="mt-2 text-xs sm:text-base text-zinc-600 leading-relaxed font-normal break-words">
              From initial threat modeling to live sub-millisecond edge telemetry, our process guarantees deterministic production outcomes.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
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
              <div key={idx} className="bg-white border border-zinc-200 p-5 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-mono font-bold text-[#3A46CA] mb-2">
                    PHASE {phase.step}
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-zinc-950 leading-snug break-words">
                    {phase.title}
                  </h3>
                  <p className="mt-2 text-xs text-zinc-600 leading-relaxed font-normal break-words">
                    {phase.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Consultation Card */}
      <div className="border-t border-zinc-200 bg-zinc-950 text-white px-4 py-8 sm:p-10 lg:p-14">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h3 className="text-lg xs:text-xl sm:text-2xl font-bold tracking-tight text-white leading-snug break-words">
              Need a Custom Distributed Solution?
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed break-words">
              Talk directly with our core engineering leadership. We design, benchmark, and deploy enterprise systems tailored to your mission-critical requirements.
            </p>
          </div>

          <div className="w-full md:w-auto shrink-0">
            <GsapButton
              href="#contact"
              variant="brand"
              className="w-full md:w-auto px-6 h-12 text-xs font-bold uppercase tracking-wider hover:!bg-[#323cb5]"
            >
              <span>Consult with Lead Engineer</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </GsapButton>
          </div>
        </div>
      </div>
    </div>
  );
}
