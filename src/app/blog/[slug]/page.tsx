import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ConnectWithUs from "@/components/ConnectWithUs";
import { BLOG_POSTS, BlogPost } from "@/data/blogData";
import {
  ChevronRight,
  ArrowLeft,
  Calendar,
  Clock,
  Tag,
  ArrowRight,
  Share2,
} from "lucide-react";
import { ShareButtons, CodeBlock } from "@/components/blog/ArticleActions";
import GsapButton from "@/components/ui/GsapButton";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return {
      title: "Article Not Found | Deplysoft",
    };
  }

  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: `${post.title} | Deplysoft Blog`,
      description: post.excerpt,
      type: "article",
      url: `https://deplysoft.com/blog/${post.slug}`,
      publishedTime: post.publishedAt,
      authors: [post.author.name],
      tags: post.tags,
      images: post.coverImage ? [{ url: post.coverImage, alt: post.title }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: post.coverImage ? [post.coverImage] : undefined,
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const postIndex = BLOG_POSTS.findIndex((p) => p.slug === slug);

  if (postIndex === -1) {
    notFound();
  }

  const post = BLOG_POSTS[postIndex];
  const prevPost = postIndex > 0 ? BLOG_POSTS[postIndex - 1] : null;
  const nextPost = postIndex < BLOG_POSTS.length - 1 ? BLOG_POSTS[postIndex + 1] : null;

  // Filter 3 related posts
  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug)
    .sort((a, b) => {
      const aMatches = a.category === post.category ? 2 : 0;
      const bMatches = b.category === post.category ? 2 : 0;
      return bMatches - aMatches;
    })
    .slice(0, 3);

  // Article JSON-LD for rich snippets
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    author: {
      "@type": "Person",
      name: post.author.name,
      jobTitle: post.author.role,
    },
    publisher: {
      "@type": "Organization",
      name: "Deplysoft Technologies Inc.",
      logo: "https://deplysoft.com/logo.png",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://deplysoft.com/blog/${post.slug}`,
    },
  };

  return (
    <main className="min-h-screen bg-[#050507] font-sans text-[#F4F4F5]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <Navbar />

      <article className="relative w-full bg-[#050507] px-0 sm:px-6 lg:px-8 overflow-hidden">
        {/* Outer Framed Container matching site style */}
        <div className="relative max-w-7xl mx-auto bg-[#0a0a0a] border-b border-white/10 sm:border-l sm:border-r">

          {/* Top Breadcrumb & Back Link */}
          <div className="px-4 xs:px-5 sm:px-12 lg:px-20 py-3.5 sm:py-5 border-b border-white/10 bg-[#0a0a0a] flex flex-wrap items-center justify-between gap-3">
            <nav className="flex flex-wrap items-center gap-1.5 text-xs text-zinc-400 font-medium">
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
              <Link href="/blog" className="hover:text-white transition-colors">
                Blog
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
              <span className="text-[#024CAA] font-semibold break-words">{post.category}</span>
            </nav>
          </div>

          {/* Article Header */}
          <div className="px-4 xs:px-5 sm:px-12 lg:px-20 py-8 sm:py-14 border-b border-white/10 bg-[#0a0a0a]">
            <div className="max-w-4xl mx-auto">
              
              {/* Category & Meta */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-400 font-medium mb-3 sm:mb-4">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                  {post.publishedAt}
                </span>
                <span className="text-zinc-600">•</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                  {post.readTime}
                </span>
              </div>

              {/* Title */}
              <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-[-0.03em] text-[#F2F2F2] leading-snug sm:leading-tight md:leading-[1.18] break-words">
                {post.title}
              </h1>

              {/* Overview / Subhead */}
              <p className="mt-4 sm:mt-5 text-xs sm:text-base md:text-lg text-zinc-300 font-normal leading-relaxed border-l-2 border-[#024CAA] pl-3.5 sm:pl-6 my-5 sm:my-6 bg-[#141414] py-2.5 sm:py-3 rounded-r-xl break-words">
                {post.overview}
              </p>

              {/* Author & Share Bar */}
              <div className="pt-5 sm:pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-white/15 overflow-hidden shrink-0">
                    <Image
                      src={post.author.avatar}
                      alt={post.author.name}
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <div className="text-xs sm:text-sm font-bold text-[#F2F2F2]">
                      {post.author.name}
                    </div>
                    <div className="text-[11px] sm:text-xs text-zinc-400 font-normal">
                      {post.author.role} • Deplysoft Engineering
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs text-zinc-400 font-medium mr-1 hidden sm:inline">
                    Share:
                  </span>
                  <ShareButtons title={post.title} />
                </div>
              </div>

            </div>
          </div>

          {/* Article Cover Hero Image */}
          {post.coverImage && (
            <div className="relative w-full aspect-[16/9] sm:aspect-[24/10] bg-[#141414] border-b border-white/10 overflow-hidden">
              <Image
                src={post.coverImage}
                alt={post.title}
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-cover object-center"
              />
            </div>
          )}

          {/* Centered Article Body */}
          <div className="px-4 xs:px-5 sm:px-12 lg:px-20 py-8 sm:py-16">
            <div className="max-w-4xl mx-auto min-w-0">
              <div className="space-y-8 sm:space-y-12">
                  {post.sections.map((section, idx) => (
                    <section key={idx} className="scroll-mt-24">
                      <h2 className="text-lg sm:text-xl lg:text-2xl font-bold tracking-[-0.02em] text-[#F2F2F2] pb-2.5 sm:pb-3 border-b border-white/10 leading-snug break-words">
                        {section.heading}
                      </h2>

                      <div className="mt-3 sm:mt-4 space-y-3.5 sm:space-y-4 text-sm sm:text-base text-zinc-300 leading-relaxed font-normal break-words">
                        {section.body.map((paragraph, pIdx) => (
                          <p key={pIdx}>{paragraph}</p>
                        ))}
                      </div>

                      {/* Code Block if available */}
                      {section.codeBlock && (
                        <CodeBlock
                          code={section.codeBlock.code}
                          language={section.codeBlock.language}
                          caption={section.codeBlock.caption}
                        />
                      )}

                      {/* Key Takeaway Highlight Box */}
                      {section.keyTakeaway && (
                        <div className="mt-4 sm:mt-5 p-3.5 sm:p-5 rounded-r-xl bg-[#141414] border-l-4 border-[#024CAA] text-xs sm:text-sm text-zinc-200 break-words leading-relaxed">
                          <strong className="block text-[#024CAA] uppercase tracking-wider font-bold mb-1 text-[11px]">
                            Architectural Takeaway
                          </strong>
                          {section.keyTakeaway}
                        </div>
                      )}
                    </section>
                  ))}
                </div>

                {/* Article Tags */}
                <div className="mt-10 sm:mt-12 pt-6 border-t border-white/10">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mr-1">
                      Topics:
                    </span>
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 rounded-full text-[11px] sm:text-xs font-medium text-zinc-200 bg-white/10 px-3 py-1"
                      >
                        <Tag className="w-3 h-3 text-zinc-400 shrink-0" />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Author Bio Box */}
                <div className="mt-8 sm:mt-10 p-4 sm:p-8 rounded-2xl bg-[#141414] border border-white/10 flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-5">
                  <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full border border-white/15 overflow-hidden shrink-0">
                    <Image
                      src={post.author.avatar}
                      alt={post.author.name}
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-[#F2F2F2] text-center sm:text-left">
                      Written by {post.author.name}
                    </h3>
                    <p className="text-xs text-[#024CAA] font-semibold text-center sm:text-left mt-0.5">
                      {post.author.role}
                    </p>
                    <p className="mt-2 text-xs sm:text-sm text-zinc-400 leading-relaxed text-center sm:text-left break-words">
                      Guiding engineering standards, scalable infrastructure, and battle-tested digital product architectures at Deplysoft Technologies.
                    </p>
                  </div>
                </div>

                {/* Next & Previous Post Navigation */}
                <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {prevPost ? (
                    <Link
                      href={`/blog/${prevPost.slug}`}
                      className="group p-4 sm:p-5 rounded-2xl border border-white/10 hover:border-[#024CAA]/60 bg-[#111111]/95 hover:bg-[#16115E]/35 transition-all duration-200 flex flex-col justify-between"
                    >
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 group-hover:text-[#024CAA] transition-colors flex items-center gap-1">
                        <ArrowLeft className="w-3 h-3 shrink-0" />
                        Previous Article
                      </div>
                      <div className="text-xs sm:text-sm font-bold text-[#F2F2F2] group-hover:text-white transition-colors mt-2 line-clamp-2 break-words leading-snug">
                        {prevPost.title}
                      </div>
                    </Link>
                  ) : (
                    <div className="hidden sm:block" />
                  )}

                  {nextPost && (
                    <Link
                      href={`/blog/${nextPost.slug}`}
                      className="group p-4 sm:p-5 rounded-2xl border border-white/10 hover:border-[#024CAA]/60 bg-[#111111]/95 hover:bg-[#16115E]/35 transition-all duration-200 flex flex-col justify-between text-right"
                    >
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 group-hover:text-[#024CAA] transition-colors flex items-center justify-end gap-1">
                        Next Article
                        <ArrowRight className="w-3 h-3 shrink-0" />
                      </div>
                      <div className="text-xs sm:text-sm font-bold text-[#F2F2F2] group-hover:text-white transition-colors mt-2 line-clamp-2 break-words leading-snug">
                        {nextPost.title}
                      </div>
                    </Link>
                  )}
                </div>
              </div>
          </div>

          {/* Related Articles Section */}
          {relatedPosts.length > 0 && (
            <div className="border-t border-white/10 bg-[#050507] px-4 xs:px-5 sm:px-12 lg:px-20 py-8 sm:py-16">
              <div className="max-w-5xl mx-auto">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6 sm:mb-8">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#024CAA] block mb-1">
                      Continue Reading
                    </span>
                    <h3 className="text-sm sm:text-xl lg:text-2xl font-bold tracking-[-0.02em] text-[#F2F2F2] leading-snug break-words">
                      Related Engineering Insights
                    </h3>
                  </div>
                  <Link
                    href="/blog"
                    className="text-xs font-semibold uppercase tracking-wider text-zinc-200 hover:text-[#024CAA] transition-colors inline-flex items-center gap-1 shrink-0"
                  >
                    <span>View all</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
                  {relatedPosts.map((related) => (
                    <Link
                      key={related.slug}
                      href={`/blog/${related.slug}`}
                      className="group rounded-2xl bg-[#111111]/95 border border-white/10 hover:border-[#024CAA]/60 hover:bg-[#16115E]/35 p-4 sm:p-5 transition-all duration-200 flex flex-col justify-between"
                    >
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#024CAA]">
                          {related.category}
                        </span>
                        <h4 className="text-sm font-bold text-[#F2F2F2] group-hover:text-white transition-colors mt-2 leading-snug line-clamp-2 break-words">
                          {related.title}
                        </h4>
                        <p className="mt-2 text-xs text-zinc-400 line-clamp-2 font-normal leading-relaxed break-words">
                          {related.excerpt}
                        </p>
                      </div>
                      <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-zinc-400 font-medium">
                        <span>{related.readTime}</span>
                        <span className="text-zinc-200 font-semibold group-hover:text-[#024CAA] flex items-center gap-0.5">
                          Read <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}

        </div>
      </article>

      <ConnectWithUs />
      <Footer />
    </main>
  );
}

