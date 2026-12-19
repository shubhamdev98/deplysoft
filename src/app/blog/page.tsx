import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ConnectWithUs from "@/components/ConnectWithUs";
import BlogListClient from "@/components/blog/BlogListClient";
import { BLOG_POSTS } from "@/data/blogData";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Tech Insights & Engineering Blog",
  description:
    "Architectural deep-dives, distributed systems telemetry, enterprise generative AI patterns, and performance benchmarks from the engineering team at Deplysoft.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Tech Insights & Engineering Blog | Deplysoft",
    description:
      "Deep-dives into distributed systems, generative AI orchestration, low-latency architectures, and cloud deployment from Deplysoft.",
    url: "https://deplysoft.com/blog",
    siteName: "Deplysoft",
    locale: "en_US",
    type: "website",
  },
};

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-[#050507] font-sans text-[#F4F4F5]">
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
              <span className="text-[#024CAA] font-semibold">Blog</span>
            </nav>

            <div className="max-w-3xl">
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[#F2F2F2] leading-tight sm:leading-[1.15] break-words">
                Architectural Deep-Dives &amp; <br className="hidden sm:inline" />
                Tech Insights
              </h1>
              <p className="mt-2.5 sm:mt-4 text-xs sm:text-base md:text-lg text-zinc-400 font-normal leading-relaxed break-words">
                Practical blueprints, performance benchmarks, and real-world engineering lessons from building, deploying, and scaling mission-critical enterprise systems.
              </p>
            </div>
          </div>

          {/* Client-side Filterable Blog List */}
          <BlogListClient posts={BLOG_POSTS} />

        </div>
      </section>

      <ConnectWithUs />
      <Footer />
    </main>
  );
}

