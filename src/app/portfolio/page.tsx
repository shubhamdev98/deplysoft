import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ConnectWithUs from "@/components/ConnectWithUs";
import PortfolioListClient from "@/components/portfolio/PortfolioListClient";
import { PORTFOLIO_PROJECTS } from "@/data/portfolioData";

export const metadata: Metadata = {
  title: "Enterprise Portfolio & Case Studies | Deplysoft",
  description:
    "Explore production-grade enterprise software, high-concurrency eCommerce engines, real-time FinTech platforms, and AI systems engineered by Deplysoft.",
  alternates: {
    canonical: "/portfolio",
  },
  openGraph: {
    title: "Enterprise Portfolio & Case Studies | Deplysoft",
    description:
      "A curated archive of mission-critical systems, distributed financial architectures, and autonomous AI systems built for global enterprises.",
    url: "https://deplysoft.com/portfolio",
    siteName: "Deplysoft",
    locale: "en_US",
    type: "website",
  },
};

export default function PortfolioPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Deplysoft Enterprise Portfolio",
    description:
      "Production-grade software engineering case studies in E-Commerce, Generative AI, FinTech, and Cloud Systems.",
    url: "https://deplysoft.com/portfolio",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: PORTFOLIO_PROJECTS.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: project.title,
        description: project.summary,
        url: `https://deplysoft.com/portfolio#${project.id}`,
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
              <span className="text-[#024CAA] font-semibold">Portfolio</span>
            </nav>

            <div className="max-w-3xl">
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[#F2F2F2] leading-tight sm:leading-[1.15] break-words">
                Engineered for Scale, <br className="hidden sm:inline" />
                Proven in Production
              </h1>
              <p className="mt-2.5 sm:mt-4 text-xs sm:text-base md:text-lg text-zinc-400 font-normal leading-relaxed break-words">
                A selection of mission-critical platforms, high-velocity financial architectures, and modern software systems engineered for ambitious enterprises.
              </p>
            </div>
          </div>

          {/* Client-side Filterable Portfolio Grid & Modal */}
          <PortfolioListClient projects={PORTFOLIO_PROJECTS} />

        </div>
      </section>

      <ConnectWithUs />
      <Footer />
    </main>
  );
}
