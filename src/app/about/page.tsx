import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ConnectWithUs from "@/components/ConnectWithUs";
import GsapButton from "@/components/ui/GsapButton";

export const metadata: Metadata = {
  title: "About Deplysoft | Enterprise Engineering Studio",
  description:
    "Learn about Deplysoft Technologies Inc. Our founding story, technical leadership, and uncompromising engineering craftsmanship for mission-critical enterprise systems.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Deplysoft | Enterprise Engineering Studio",
    description:
      "Engineering craftsmanship, architectural integrity, and relentless execution for ambitious global enterprises.",
    url: "https://deplysoft.com/about",
    siteName: "Deplysoft",
    locale: "en_US",
    type: "website",
  },
};

const LEADERS = [
  {
    id: "ceo",
    name: "Shubham Panchal",
    role: "Founder & Chief Executive Officer",
    focus: "Product Strategy • Enterprise Scaling • Client Partnerships",
    bio: "Guiding Deplysoft's vision to deliver high-velocity digital products. Focused on eliminating technical bloat and helping ambitious enterprises scale from early concepts to millions of active users.",
    image: "/team/ceo.jpg",
    linkedin: "https://linkedin.com",
    email: "mailto:shubham@deplysoft.com",
    github: "https://github.com",
  },
  {
    id: "cto",
    name: "Anil Solanki",
    role: "Co-Founder & Chief Technology Officer",
    focus: "Distributed Systems • AI Pipelines • Cloud Architecture",
    bio: "Directing engineering standards, distributed infrastructure, and low-latency systems. Passionate about battle-tested architectures, sub-millisecond network throughput, and zero-trust security.",
    image: "/team/cto.jpg",
    linkedin: "https://linkedin.com",
    email: "mailto:anil@deplysoft.com",
    github: "https://github.com",
  },
];

const PILLARS = [
  {
    number: "01",
    title: "Zero Technical Debt by Design",
    desc: "We write clean, modular, deterministic code architected to endure. Every interface is documented, unit-tested, and audited before shipping to production.",
  },
  {
    number: "02",
    title: "Performance as a Non-Negotiable Feature",
    desc: "Average latency is a vanity metric; we optimize for strict P99 thresholds. We design data pipelines that process millions of events without degrading under pressure.",
  },
  {
    number: "03",
    title: "Zero-Trust Security Posture",
    desc: "From encrypted runtime memory to automated SOC 2 audit readiness, security isn't an afterthought—it is baked into our foundational schemas and CI/CD pipelines.",
  },
  {
    number: "04",
    title: "Direct Access to Core Leadership",
    desc: "No account managers or disconnected middle layers. When you partner with Deplysoft, your engineering challenges are solved directly by senior architects.",
  },
];

const STATS = [
  { value: "$4.2B+", label: "Reconciled Volume", sublabel: "Processed across client platforms" },
  { value: "< 45ms", label: "Global Median TTFB", sublabel: "Edge-cached global latency" },
  { value: "99.999%", label: "High-Availability SLA", sublabel: "Production multi-region uptime" },
  { value: "100%", label: "Delivery Record", sublabel: "On-time production milestones" },
];

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About Deplysoft Technologies Inc.",
    description:
      "Enterprise software engineering studio building mission-critical platforms, high-velocity financial architectures, and autonomous AI systems.",
    url: "https://deplysoft.com/about",
    mainEntity: {
      "@type": "Organization",
      name: "Deplysoft Technologies Inc.",
      founders: LEADERS.map((leader) => ({
        "@type": "Person",
        name: leader.name,
        jobTitle: leader.role,
      })),
    },
  };

  return (
    <main className="min-h-screen bg-[#050507] font-sans text-[#F4F4F5]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Navbar />

      <section className="relative w-full bg-[#050507] px-0 sm:px-6 lg:px-8 overflow-hidden font-sans">
        {/* Outer Framed Container matching site-wide aesthetic */}
        <div className="relative max-w-7xl mx-auto bg-[#0a0a0a] border-b border-white/10 sm:border-l sm:border-r">
          
          {/* Section Hero Header */}
          <div className="px-4 xs:px-5 sm:px-12 lg:px-20 pt-8 sm:pt-14 pb-6 sm:pb-12 border-b border-white/10 bg-[#0a0a0a]">
            {/* Breadcrumb Navigation */}
            <nav className="flex items-center gap-1.5 text-xs text-zinc-400 font-medium mb-3 sm:mb-6">
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
              <span className="text-[#024CAA] font-semibold">About Us</span>
            </nav>

            <div className="max-w-3xl">
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[#F2F2F2] leading-tight sm:leading-[1.15] break-words">
                Engineering Craftsmanship, <br className="hidden sm:inline" />
                Architectural Rigor
              </h1>
              <p className="mt-2.5 sm:mt-4 text-xs sm:text-base md:text-lg text-zinc-400 font-normal leading-relaxed break-words">
                The story, technical leadership, and engineering principles behind Deplysoft&apos;s mission-critical enterprise systems studio.
              </p>
            </div>
          </div>

          {/* Founding Narrative / Story Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-white/10">
            <div className="lg:col-span-7 p-6 sm:p-10 lg:p-16 border-b lg:border-b-0 lg:border-r border-white/10 bg-[#0a0a0a] flex flex-col justify-center">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#024CAA] mb-2">
                  Our Origin &amp; Purpose
                </div>
                <h2 className="text-xl sm:text-3xl font-bold tracking-[-0.02em] text-[#F2F2F2] leading-snug break-words">
                  Built to eliminate bloat and engineer software that lasts.
                </h2>
                <div className="mt-5 space-y-4 text-xs sm:text-base text-zinc-400 leading-relaxed font-normal break-words">
                  <p>
                    Deplysoft was founded by engineers frustrated by the traditional software consulting model: layers of non-technical account managers, brittle codebases held together by patches, and slow release cycles that handicap growing enterprises.
                  </p>
                  <p>
                    We set out to create an agile, elite engineering studio where senior systems architects write code directly alongside our clients. Every architecture we design—from high-concurrency event brokers to autonomous AI pipelines—is engineered for multi-year stability, ultra-low latency, and mathematical precision.
                  </p>
                  <p>
                    Today, Deplysoft serves ambitious high-growth scale-ups and Fortune 500 enterprises, reconciling billions in digital commerce, streaming real-time telemetry, and hardening critical cloud infrastructure.
                  </p>
                </div>
              </div>
            </div>

            {/* The Deplysoft Standard Image Column on Right */}
            <div className="relative lg:col-span-5 min-h-[300px] sm:min-h-[400px] lg:min-h-full bg-[#141414] overflow-hidden">
              <Image
                src="/contact/connect.jpg"
                alt="The Deplysoft Standard - Engineering Craftsmanship & Architectural Rigor"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-center opacity-85"
              />
              <div className="absolute top-4 left-4 z-10">
                <span className="rounded-full bg-[#0a0a0a]/85 border border-white/15 backdrop-blur-md text-white text-[10px] sm:text-[11px] font-bold tracking-wider uppercase px-3 py-1">
                  The Deplysoft Standard
                </span>
              </div>
            </div>
          </div>

          {/* Operational Impact Stats Strip */}
          <div className="border-b border-white/10 bg-[#111111]/95">
            <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/10">
              {STATS.map((stat, i) => (
                <div key={i} className="p-6 sm:p-8 text-center sm:text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-none">
                    {stat.value}
                  </div>
                  <div className="text-xs font-semibold text-[#024CAA] mt-2 break-words">
                    {stat.label}
                  </div>
                  <div className="text-[11px] text-zinc-400 mt-0.5 break-words">
                    {stat.sublabel}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4 Core Pillars Section - clean numbers, NO icons */}
          <div className="px-4 xs:px-5 sm:px-12 lg:px-20 py-10 sm:py-16 border-b border-white/10 bg-[#0a0a0a]">
            <div className="max-w-3xl mb-8 sm:mb-12">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#024CAA] mb-1">
                Our Foundation
              </div>
              <h2 className="text-xl sm:text-3xl lg:text-4xl font-bold tracking-[-0.03em] text-[#F2F2F2] leading-tight break-words">
                Four Pillars of Technical Excellence
              </h2>
              <p className="mt-2 text-xs sm:text-base text-zinc-400 leading-relaxed font-normal break-words">
                Every line of code and infrastructure configuration is governed by four core commitments.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {PILLARS.map((pillar, idx) => (
                <div
                  key={idx}
                  className="p-6 sm:p-8 rounded-2xl bg-[#111111]/95 border border-white/10 hover:border-[#024CAA]/50 hover:bg-[#16115E]/35 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="text-xs font-mono font-bold text-[#024CAA] mb-3">
                      PILLAR {pillar.number}
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-[#F2F2F2] leading-snug break-words">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal break-words">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Executive Leadership Section */}
          <div className="px-4 xs:px-5 sm:px-12 lg:px-20 py-10 sm:py-16 border-b border-white/10 bg-[#0a0a0a]">
            <div className="max-w-3xl mb-8 sm:mb-12">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#024CAA] mb-1">
                Leadership
              </div>
              <h2 className="text-xl sm:text-3xl lg:text-4xl font-bold tracking-[-0.03em] text-[#F2F2F2] leading-tight break-words">
                Executive Leadership &amp; Vision
              </h2>
              <p className="mt-2 text-xs sm:text-base text-zinc-400 leading-relaxed font-normal break-words">
                Meet the founders driving Deplysoft&apos;s commitment to engineering craftsmanship, architectural integrity, and relentless execution.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {LEADERS.map((leader) => (
                <div
                  key={leader.id}
                  className="group relative p-5 sm:p-8 rounded-2xl bg-[#111111]/95 border border-white/10 flex flex-col justify-between hover:border-[#024CAA]/50 hover:bg-[#16115E]/35 transition-colors"
                >
                  <div>
                    {/* Image & Bio Header */}
                    <div className="flex items-center gap-4 sm:gap-6">
                      <div className="relative w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 aspect-square rounded-2xl border border-white/10 bg-[#141414] overflow-hidden shrink-0 group-hover:border-[#024CAA]/60 transition-all duration-300">
                        <Image
                          src={leader.image}
                          alt={`${leader.name} - ${leader.role} at Deplysoft`}
                          fill
                          sizes="(max-width: 768px) 112px, 112px"
                          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                      </div>

                      {/* Info on Right */}
                      <div className="flex-1 min-w-0">
                        <span className="text-[11px] sm:text-xs font-semibold text-[#024CAA] uppercase tracking-wider block">
                          {leader.role}
                        </span>
                        <h3 className="text-base sm:text-xl lg:text-2xl font-bold tracking-[-0.02em] text-[#F2F2F2] mt-0.5 sm:mt-1 leading-snug break-words">
                          {leader.name}
                        </h3>
                        <p className="mt-1 text-xs text-zinc-400 font-medium tracking-wide break-words">
                          {leader.focus}
                        </p>
                      </div>
                    </div>

                    <p className="mt-5 sm:mt-6 text-xs sm:text-base text-zinc-400 leading-relaxed font-normal break-words">
                      {leader.bio}
                    </p>
                  </div>

                  {/* Clean text action row */}
                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-3 text-zinc-400">
                      <Link
                        href={leader.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-white font-medium transition-colors"
                      >
                        LinkedIn
                      </Link>
                      <span>•</span>
                      <a
                        href={leader.email}
                        className="hover:text-white font-medium transition-colors"
                      >
                        Email
                      </a>
                      {leader.github && (
                        <>
                          <span>•</span>
                          <Link
                            href={leader.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-white font-medium transition-colors"
                          >
                            GitHub
                          </Link>
                        </>
                      )}
                    </div>

                    <Link
                      href="#contact"
                      className="font-semibold text-zinc-200 hover:text-[#024CAA] transition-colors"
                    >
                      Connect &rarr;
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Consultation Banner */}
          <div className="bg-[#141414] text-white px-4 py-8 sm:p-10 lg:p-14">
            <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="max-w-xl">
                <h3 className="text-lg xs:text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#F2F2F2] leading-snug break-words">
                  Collaborate with Deplysoft Engineering
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed break-words">
                  Have an ambitious architecture or digital product to build? Talk directly with our senior leadership team.
                </p>
              </div>

              <div className="shrink-0">
                <GsapButton
                  href="#contact"
                  variant="brand"
                  size="md"
                >
                  <span>Start a Conversation</span>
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
