import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Star, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ConnectWithUs from "@/components/ConnectWithUs";
import GsapButton from "@/components/ui/GsapButton";

export const metadata: Metadata = {
  title: "Client Reviews & Testimonials | Deplysoft",
  description:
    "Read what CTOs, VPs of Engineering, and enterprise founders say about building mission-critical software and AI systems with Deplysoft.",
  alternates: {
    canonical: "/reviews",
  },
  openGraph: {
    title: "Client Reviews & Testimonials | Deplysoft",
    description:
      "Verified engineering client feedback across FinTech, cloud infrastructure, generative AI, and enterprise platforms.",
    url: "https://deplysoft.com/reviews",
    siteName: "Deplysoft",
    locale: "en_US",
    type: "website",
  },
};

interface ReviewItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  impact: string;
}

const REVIEWS: ReviewItem[] = [
  {
    id: "elena-treasury",
    quote:
      "Deplysoft re-architected our legacy settlement pipeline with a sub-second distributed system that has scaled past a billion dollars in daily volume without a single outage.",
    author: "Elena Rostova",
    role: "VP of Engineering",
    company: "Global Treasury Infrastructure",
    impact: "$1.4B+ Daily Volume Scaled",
  },
  {
    id: "julian-cloud",
    quote:
      "Their team brought exceptional engineering maturity to our Kubernetes migration. Our mean-time-to-resolution dropped from 45 minutes to under two minutes across 18 global regions.",
    author: "Julian Thorne",
    role: "Chief Technology Officer",
    company: "Aether Cloud Networks",
    impact: "99.999% SLA Achieved",
  },
  {
    id: "david-ai",
    quote:
      "From custom retrieval-augmented generation to real-time telemetry streaming, Deplysoft engineers think like founders. They eliminated months of technical debt in weeks.",
    author: "David Sterling",
    role: "Head of Product & AI",
    company: "Synthetix Intelligence",
    impact: "10x Faster Deployment",
  },
  {
    id: "priya-commerce",
    quote:
      "Migrating our multi-tenant storefront to Next.js with Deplysoft cut median TTFB below 35ms and lifted mobile checkout conversion by 34% during peak holiday traffic.",
    author: "Priya Nair",
    role: "Director of Digital Commerce",
    company: "Veloce Retail Group",
    impact: "+34% Conversion Uplift",
  },
  {
    id: "marcus-fintech",
    quote:
      "Their zero-trust architecture and double-entry ledger design passed our SOC 2 Type II and PCI audit on the first review. Direct access to senior architects made all the difference.",
    author: "Marcus Vance",
    role: "Co-Founder & COO",
    company: "ClearLedger Financial",
    impact: "100% Audit Readiness",
  },
  {
    id: "sophia-iot",
    quote:
      "Deplysoft rebuilt our edge telemetry ingestion in Go and Redis, reducing cloud compute spend by 40% while handling 5x more concurrent device streams.",
    author: "Sophia Lindqvist",
    role: "VP of Platform Systems",
    company: "Nordic Grid Telemetry",
    impact: "40% Cloud Cost Reduction",
  },
];

export default function ReviewsPage() {
  return (
    <main className="min-h-screen bg-[#050507] font-sans text-[#F4F4F5]">
      <Navbar />

      <section className="relative w-full bg-[#050507] px-0 sm:px-6 lg:px-8 overflow-hidden font-sans">
        {/* Outer Framed Container */}
        <div className="relative max-w-7xl mx-auto bg-[#0a0a0a] border-b border-white/10 sm:border-l sm:border-r">
          {/* Page Hero Header */}
          <div className="px-5 sm:px-12 lg:px-20 pt-8 sm:pt-14 pb-6 sm:pb-12 border-b border-white/10 bg-[#0a0a0a]">
            <nav className="flex items-center gap-1.5 text-xs text-zinc-400 font-medium mb-3 sm:mb-6">
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
              <span className="text-[#024CAA] font-semibold">Reviews</span>
            </nav>

            <div className="max-w-3xl">
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[#F2F2F2] leading-tight sm:leading-[1.15] break-words">
                Trusted by Engineering <br className="hidden sm:inline" />
                Leaders at Scale
              </h1>
              <p className="mt-2.5 sm:mt-4 text-sm sm:text-base md:text-lg text-zinc-400 font-normal leading-relaxed break-words">
                Verified feedback from founders, CTOs, and enterprise engineering executives partnering with Deplysoft across mission-critical systems.
              </p>
            </div>
          </div>

          {/* Full Reviews Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10">
            {REVIEWS.map((review) => (
              <div
                key={review.id}
                className="group p-6 sm:p-8 lg:p-10 bg-[#111111]/95 hover:bg-[#16115E]/35 transition-colors duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <div className="flex items-center gap-1 text-[#024CAA]">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <span className="text-[11px] font-mono text-zinc-400">
                      {review.impact}
                    </span>
                  </div>

                  <blockquote className="text-sm sm:text-base text-zinc-300 group-hover:text-white leading-relaxed font-normal transition-colors">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-6 pt-5 border-t border-white/10">
                  <h2 className="text-sm sm:text-base font-bold text-[#F2F2F2] leading-tight">
                    {review.author}
                  </h2>
                  <p className="mt-1 text-xs text-zinc-400 font-normal leading-tight">
                    {review.role} • {review.company}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Consultation Banner */}
          <div className="border-t border-white/10 bg-[#141414] text-white px-5 py-8 sm:p-10 lg:p-14">
            <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="max-w-xl">
                <h3 className="text-lg sm:text-2xl font-bold tracking-[-0.02em] text-[#F2F2F2] leading-snug break-words">
                  Ready to Build Your Next Enterprise System?
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed break-words">
                  Connect directly with our senior engineering leadership to discuss your architecture and delivery roadmap.
                </p>
              </div>

              <div className="shrink-0">
                <GsapButton href="#contact" variant="brand" size="md">
                  <span>Schedule Consultation</span>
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
