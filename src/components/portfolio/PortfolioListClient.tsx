"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { X, ArrowRight, CheckCircle2 } from "lucide-react";
import { Project } from "@/data/portfolioData";
import GsapButton from "@/components/ui/GsapButton";

interface PortfolioListClientProps {
  projects: Project[];
}

export default function PortfolioListClient({ projects }: PortfolioListClientProps) {
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (activeModalProject) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [activeModalProject]);

  // Handle ESC key to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveModalProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="relative w-full">
      {/* Main Connected Edge-to-Edge Grid with Dividing Borders */}
      <div className="relative w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group relative p-4 sm:p-7 lg:p-9 bg-[#111111]/95 hover:bg-[#16115E]/35 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Project Image */}
                <div
                  onClick={() => setActiveModalProject(project)}
                  className="relative w-full aspect-[16/10] rounded-2xl bg-[#141414] overflow-hidden cursor-pointer border border-white/10 group-hover:border-[#024CAA]/50 transition-colors duration-300"
                >
                  <Image
                    src={project.image}
                    alt={`${project.title} - ${project.category} case study by Deplysoft`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>

                {/* Heading & Meta */}
                <div className="mt-4 sm:mt-6">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold uppercase tracking-wider text-[#024CAA]">
                    <span>{project.category}</span>
                    <span className="text-zinc-600">•</span>
                    <span className="text-zinc-400 font-normal">{project.client}</span>
                  </div>
                  <h3
                    onClick={() => setActiveModalProject(project)}
                    className="text-sm sm:text-lg lg:text-2xl font-bold tracking-[-0.02em] text-[#F2F2F2] mt-1.5 sm:mt-2 leading-snug sm:leading-tight break-words group-hover:text-[#024CAA] transition-colors cursor-pointer"
                  >
                    {project.title}
                  </h3>
                </div>

                {/* Summary */}
                <p className="mt-2.5 text-xs sm:text-sm md:text-base text-zinc-400 leading-relaxed font-normal break-words">
                  {project.summary}
                </p>
              </div>

              {/* Bottom Action Row */}
              <div className="mt-5 sm:mt-6 pt-4 sm:pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4">
                <button
                  type="button"
                  onClick={() => setActiveModalProject(project)}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#024CAA] hover:text-[#3B82F6] transition-colors cursor-pointer group/link self-start"
                >
                  <span>Explore Technical Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1 shrink-0" />
                </button>
                <span className="text-[11px] text-zinc-500 font-mono self-start sm:self-auto break-words">{project.industry}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Architectural Consultation CTA Card */}
      <div className="border-t border-white/10 bg-[#141414] text-white p-5 sm:p-10 lg:p-14">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-5 sm:gap-6">
          <div className="max-w-xl">
            <h3 className="text-sm sm:text-xl lg:text-2xl font-bold tracking-[-0.02em] text-[#F2F2F2] leading-snug break-words">
              Ready to Architect Your Next Enterprise Platform?
            </h3>
            <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed break-words">
              Have a high-concurrency architecture, mission-critical distributed system, or custom generative AI solution to build? Let&apos;s discuss your engineering roadmap.
            </p>
          </div>

          <div className="shrink-0">
            <GsapButton
              href="/#contact"
              variant="brand"
              size="md"
            >
              <span>Schedule Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </GsapButton>
          </div>
        </div>
      </div>

      {/* Technical Deep-Dive Modal */}
      {activeModalProject && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-2.5 sm:p-6"
          onClick={() => setActiveModalProject(null)}
        >
          <div
            className="relative w-full max-w-4xl rounded-2xl bg-[#121212] border border-white/10 shadow-[0_24px_64px_rgba(0,0,0,0.65)] max-h-[92vh] sm:max-h-[90vh] overflow-y-auto text-[#F4F4F5] font-sans mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 z-20 bg-[#121212]/95 backdrop-blur-md border-b border-white/10 px-4 sm:px-8 py-3.5 sm:py-4 flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0 pr-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#024CAA]">
                  <span>{activeModalProject.category}</span>
                  <span className="text-zinc-600">•</span>
                  <span className="text-zinc-400 font-normal truncate max-w-[200px] sm:max-w-none">{activeModalProject.client}</span>
                </div>
                <h2 className="text-base sm:text-xl font-bold text-[#F2F2F2] mt-1 leading-snug break-words">
                  {activeModalProject.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveModalProject(null)}
                className="p-1.5 -mr-1 -mt-0.5 text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0 rounded-full"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-4 sm:p-8 space-y-6 sm:space-y-8">
              
              {/* Project Hero Banner */}
              <div className="relative w-full aspect-[16/9] rounded-xl bg-[#181818] overflow-hidden border border-white/10">
                <Image
                  src={activeModalProject.image}
                  alt={activeModalProject.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-cover object-top"
                />
              </div>

              {/* 4 Metric Badges */}
              <div>
                <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2.5 sm:mb-3">
                  Production Impact &amp; Measured Outcomes
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
                  {activeModalProject.impact.map((metric, i) => (
                    <div key={i} className="p-3 sm:p-3.5 rounded-xl bg-[#181818] border border-white/10">
                      <div className="text-xl sm:text-2xl font-bold text-white tracking-tight leading-none">
                        {metric.value}
                      </div>
                      <div className="text-xs font-semibold text-zinc-200 mt-1.5 leading-snug break-words">
                        {metric.label}
                      </div>
                      {metric.sublabel && (
                        <div className="text-[10px] sm:text-[11px] text-zinc-400 mt-0.5 leading-normal break-words">
                          {metric.sublabel}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Two Column Architectural Breakdown */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-6 border-t border-white/10">
                
                {/* Left 2 Cols: Challenge & Solution & Highlights */}
                <div className="lg:col-span-2 space-y-6">
                  <div>
                    <h4 className="text-sm font-bold text-[#F2F2F2] uppercase tracking-wider flex items-center gap-2">
                      <span className="w-2 h-2 bg-rose-500 rounded-full" />
                      The Engineering Challenge
                    </h4>
                    <p className="mt-2 text-sm text-zinc-400 leading-relaxed font-normal">
                      {activeModalProject.challenge}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-[#F2F2F2] uppercase tracking-wider flex items-center gap-2">
                      <span className="w-2 h-2 bg-[#024CAA] rounded-full" />
                      The Architectural Solution
                    </h4>
                    <p className="mt-2 text-sm text-zinc-400 leading-relaxed font-normal">
                      {activeModalProject.solution}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-[#F2F2F2] uppercase tracking-wider flex items-center gap-2 mb-3">
                      <span className="w-2 h-2 bg-emerald-500 rounded-full" />
                      Key Architecture Highlights
                    </h4>
                    <ul className="space-y-2.5">
                      {activeModalProject.architectureHighlights.map((hl, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                          <CheckCircle2 className="w-4 h-4 text-[#024CAA] shrink-0 mt-0.5" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Right 1 Col: Tech Stack & Deliverables & Metadata */}
                <div className="space-y-6 rounded-xl bg-[#181818] p-5 border border-white/10">
                  <div>
                    <h5 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">
                      Engagement Metadata
                    </h5>
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between py-1 border-b border-white/10">
                        <span className="text-zinc-400">Industry:</span>
                        <span className="text-zinc-200 font-medium">{activeModalProject.industry}</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-white/10">
                        <span className="text-zinc-400">Year Deployed:</span>
                        <span className="text-zinc-200 font-medium">{activeModalProject.year}</span>
                      </div>
                      <div className="flex justify-between py-1">
                        <span className="text-zinc-400">Classification:</span>
                        <span className="text-zinc-200 font-medium">Enterprise Tier</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h5 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">
                      Key Deliverables
                    </h5>
                    <ul className="space-y-1.5">
                      {activeModalProject.deliverables.map((deliv, i) => (
                        <li key={i} className="text-xs text-zinc-300 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 bg-[#024CAA] rounded-full" />
                          <span>{deliv}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h5 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">
                      Technologies &amp; Tools
                    </h5>
                    <div className="flex flex-wrap gap-1.5">
                      {activeModalProject.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-full text-xs text-zinc-200 bg-white/10 font-mono"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2">
                    <GsapButton
                      href="/#contact"
                      variant="brand"
                      size="sm"
                      onClick={() => setActiveModalProject(null)}
                    >
                      <span>Architect a Similar Solution</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </GsapButton>
                  </div>
                </div>

              </div>

            </div>

            {/* Modal Footer */}
            <div className="bg-[#141414] px-5 sm:px-8 py-3.5 border-t border-white/10 flex items-center justify-between text-xs text-zinc-400">
              <span>Deplysoft Case Study Library</span>
              <button
                type="button"
                onClick={() => setActiveModalProject(null)}
                className="text-zinc-300 hover:text-white font-medium cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
