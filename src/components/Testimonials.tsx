import Link from "next/link";
import { Star, ArrowRight } from "lucide-react";

interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  highlight: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "marcus-treasury",
    quote:
      "Deplysoft re-architected our legacy settlement pipeline with a sub-second distributed system that has scaled past a billion dollars in daily volume without a single outage.",
    author: "Elena Rostova",
    role: "VP of Engineering",
    company: "Global Treasury Infrastructure",
    highlight: "$1.4B+ Daily Volume Scaled",
  },
  {
    id: "julian-cloud",
    quote:
      "Their team brought exceptional engineering maturity to our Kubernetes migration. Our mean-time-to-resolution dropped from 45 minutes to under two minutes across 18 global regions.",
    author: "Julian Thorne",
    role: "Chief Technology Officer",
    company: "Aether Cloud Networks",
    highlight: "99.999% SLA Achieved",
  },
  {
    id: "samantha-ai",
    quote:
      "From custom retrieval-augmented generation to real-time telemetry streaming, Deplysoft engineers think like founders. They eliminated months of technical debt in weeks.",
    author: "David Sterling",
    role: "Head of Product & AI",
    company: "Synthetix Intelligence",
    highlight: "10x Faster Deployment",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative w-full bg-[#050507] px-0 sm:px-6 lg:px-8 overflow-hidden font-sans"
    >
      {/* Framed Container: Edge-to-edge on mobile, bordered frame on tablet/desktop */}
      <div className="relative max-w-7xl mx-auto bg-[#0a0a0a] border-b border-white/10 sm:border-l sm:border-r">
        {/* Section Header */}
        <div className="relative z-10 px-5 sm:px-12 lg:px-20 py-10 sm:py-16 md:py-20 border-b border-white/10">
          <div className="flex flex-col max-w-3xl">
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[#F2F2F2] leading-tight sm:leading-[1.15]">
              Trusted by Engineering <br className="hidden sm:inline" />
              Leaders at Scale
            </h2>
            <p className="mt-2.5 sm:mt-4 text-sm sm:text-lg text-zinc-400 leading-relaxed font-normal">
              What founders, CTOs, and enterprise engineering executives say about architecting mission-critical platforms with Deplysoft.
            </p>
          </div>
        </div>

        {/* 3-Column Connected Grid with Dividing Borders */}
        <div className="relative w-full">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10">
            {TESTIMONIALS.map((item, index) => {
              const isBlurredOnMobile = index === 1;
              const isHiddenOnMobile = index >= 2;

              return (
                <div
                  key={item.id}
                  className={`group relative p-5 sm:p-8 lg:p-11 bg-[#111111]/95 hover:bg-[#16115E]/40 transition-all duration-300 flex-col justify-between cursor-pointer ${
                    isHiddenOnMobile ? "hidden md:flex" : "flex"
                  } ${
                    isBlurredOnMobile
                      ? "max-h-[210px] overflow-hidden md:max-h-none md:overflow-visible"
                      : ""
                  }`}
                >
                  <div
                    className={`flex flex-col justify-between h-full transition-all duration-300 ${
                      isBlurredOnMobile
                        ? "blur-[4px] opacity-55 select-none pointer-events-none md:blur-none md:opacity-100 md:select-auto md:pointer-events-auto"
                        : ""
                    }`}
                  >
                    <div>
                      {/* Rating Stars */}
                      <div className="flex items-center gap-1 text-[#024CAA] mb-4 sm:mb-6 transition-colors duration-300">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current" />
                        ))}
                      </div>

                      {/* Quote */}
                      <blockquote className="text-sm sm:text-base text-zinc-300 group-hover:text-white leading-relaxed font-normal transition-colors duration-300">
                        &ldquo;{item.quote}&rdquo;
                      </blockquote>
                    </div>

                    {/* Author Info */}
                    <div className="mt-5 sm:mt-8 pt-4 sm:pt-6 border-t border-white/10 flex items-center justify-between transition-colors duration-300">
                      <div>
                        <h3 className="text-sm sm:text-base font-bold text-[#F2F2F2] group-hover:text-white leading-tight transition-colors duration-300">
                          {item.author}
                        </h3>
                        <p className="mt-1 text-xs text-zinc-400 font-normal leading-tight transition-colors duration-300">
                          {item.role} • {item.company}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Mobile Gradient Fade & "Show More Reviews" Link to /reviews */}
                  {isBlurredOnMobile && (
                    <div className="md:hidden absolute inset-0 z-10 flex items-center justify-center bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/75 to-transparent pt-6">
                      <Link
                        href="/reviews"
                        className="inline-flex items-center gap-2 rounded-full bg-[#024CAA] hover:bg-[#0360D6] px-5 py-2.5 text-xs font-bold text-white shadow-[0_8px_24px_rgba(2,76,170,0.4)] transition-colors"
                      >
                        <span>Show More Reviews</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
