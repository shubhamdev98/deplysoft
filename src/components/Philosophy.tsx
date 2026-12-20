"use client";

import { ShieldCheck, Zap, Layers } from "lucide-react";


const CORE_VALUES = [
  {
    icon: Zap,
    title: "Precision Engineering",
    description:
      "We eliminate unnecessary bloat and technical debt. Every microservice, UI component, and database query is designed for maximum throughput and ultra-low latency.",
    stat: "10x",
    statLabel: "Faster Execution",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise Reliability",
    description:
      "Architected with zero-trust security, automated failover, and comprehensive test coverage so your platforms run 24/7 without costly disruptions.",
    stat: "99.99%",
    statLabel: "Guaranteed Uptime",
  },
  {
    icon: Layers,
    title: "Purpose-Built Value",
    description:
      "We build what your users actually need. Scalable software architectures tailored to turn complex business requirements into seamless, high-converting digital products.",
    stat: "100%",
    statLabel: "Tailored Solutions",
  },
];

export default function Philosophy() {
  return (
    <section className="relative w-full bg-[#050507] text-[#F4F4F5] px-0 sm:px-6 lg:px-8 overflow-hidden font-sans">
      {/* Framed Container: Edge-to-edge on mobile, bordered frame on tablet/desktop */}
      <div className="relative max-w-7xl mx-auto bg-[#0a0a0a] border-b border-white/10 sm:border-l sm:border-r">

        {/* Centered Heading Content with Clean Responsive Padding */}
        <div className="relative z-10 px-5 sm:px-12 lg:px-20 py-10 sm:py-16 md:py-20 font-sans">
          <div className="flex flex-col items-start sm:items-center text-left sm:text-center max-w-4xl mx-auto">
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold tracking-[-0.03em] text-[#F2F2F2] leading-tight mb-2.5 sm:mb-4">
              Designed for Velocity, Reliability &amp; Precision
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-zinc-400 max-w-3xl font-normal leading-relaxed font-sans">
              We eliminate unnecessary bloat and technical debt. Every microservice, UI component, and database query is designed for maximum throughput and ultra-low latency.
            </p>
          </div>
        </div>

        {/* Feature Grid: 3 Principle Cards - Attached Edge-to-Edge with Inner Dividing Borders */}
        <div className="relative w-full border-t border-white/10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10">
            {CORE_VALUES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group relative p-5 sm:p-8 lg:p-12 bg-[#111111]/95 hover:bg-[#16115E]/35 transition-colors duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white/5 border border-white/10 group-hover:border-[#024CAA]/50 flex items-center justify-center text-[#024CAA] mb-4 sm:mb-6 group-hover:scale-105 transition-all duration-200">
                      <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#024CAA]" />
                    </div>
                    <h3 className="text-sm sm:text-xl md:text-2xl font-bold text-[#F2F2F2] tracking-[-0.02em]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 sm:mt-8 pt-4 sm:pt-6 border-t border-white/10 flex items-baseline justify-between">
                    <div>
                      <span className="text-xl sm:text-3xl font-bold text-white tracking-tight">
                        {item.stat}
                      </span>
                      <span className="ml-2 text-xs font-medium text-zinc-400">
                        {item.statLabel}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
