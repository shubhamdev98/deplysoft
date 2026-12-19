import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ConnectWithUs from "@/components/ConnectWithUs";
import SolutionsClient from "@/components/solutions/SolutionsClient";
import { SOLUTIONS_DATA } from "@/data/solutionsData";

export const metadata: Metadata = {
  title: "Enterprise Solutions & System Architectures | Deplysoft",
  description:
    "Explore high-performance enterprise solutions engineered by Deplysoft: Autonomous AI Agents, Sub-Millisecond Distributed Ingestion, PCI-Compliant FinTech Ledgers, and Zero-Downtime Cloud Systems.",
  alternates: {
    canonical: "/solutions",
  },
  openGraph: {
    title: "Enterprise Solutions & System Architectures | Deplysoft",
    description:
      "Mission-critical engineering solutions in AI orchestration, low-latency distributed systems, and multi-cloud Kubernetes architectures.",
    url: "https://deplysoft.com/solutions",
    siteName: "Deplysoft",
    locale: "en_US",
    type: "website",
  },
};

export default function SolutionsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Deplysoft Enterprise Engineering Solutions",
    description:
      "Enterprise systems engineering in Autonomous AI, Distributed Ingestion, FinTech Ledgers, and Cloud DevOps.",
    url: "https://deplysoft.com/solutions",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: SOLUTIONS_DATA.map((sol, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: sol.title,
        description: sol.headline,
        url: `https://deplysoft.com/solutions#${sol.id}`,
      })),
    },
  };

  return (
    <main className="min-h-screen bg-[#050507] font-sans text-[#F4F4F5]">
      {/* Structured Schema Data */}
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
              <span className="text-[#024CAA] font-semibold">Solutions</span>
            </nav>

            <div className="max-w-3xl">
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[#F2F2F2] leading-tight sm:leading-[1.15] break-words">
                Architected for Scale, <br className="hidden sm:inline" />
                Deployed with Precision
              </h1>
              <p className="mt-2.5 sm:mt-4 text-xs sm:text-base md:text-lg text-zinc-400 font-normal leading-relaxed break-words">
                Production-hardened enterprise solutions designed to solve high-complexity technical hurdles across AI orchestration, high-concurrency event brokers, and resilient multi-cloud meshes.
              </p>
            </div>
          </div>

          {/* Client-side Filterable Solutions Grid */}
          <SolutionsClient solutions={SOLUTIONS_DATA} />

        </div>
      </section>

      <ConnectWithUs />
      <Footer />
    </main>
  );
}
