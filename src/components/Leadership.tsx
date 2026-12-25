import Image from "next/image";
import Link from "next/link";
import { Mail, ArrowUpRight } from "lucide-react";

function LinkedinIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

interface LeaderItem {
  id: string;
  name: string;
  role: string;
  focus: string;
  bio: string;
  image: string;
  linkedin: string;
  email: string;
  github?: string;
}

const LEADERS: LeaderItem[] = [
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
    email: "mailto:marcus@deplysoft.com",
    github: "https://github.com",
  },
];

export default function Leadership() {
  return (
    <section id="leadership" className="relative w-full bg-[#050507] text-[#F4F4F5] px-0 sm:px-6 lg:px-8 overflow-hidden font-sans">
      {/* Framed Container: Edge-to-edge on mobile, bordered frame on tablet/desktop */}
      <div className="relative max-w-7xl mx-auto bg-[#0a0a0a] border-b border-white/10 sm:border-l sm:border-r">
        
        {/* Section Header */}
        <div className="relative z-10 px-5 sm:px-12 lg:px-20 py-10 sm:py-16 md:py-20 border-b border-white/10">
          <div className="flex flex-col max-w-3xl">
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[#F2F2F2] leading-tight sm:leading-[1.15] break-words">
              Executive Leadership &amp; Vision
            </h2>
            <p className="mt-2.5 sm:mt-4 text-sm sm:text-base md:text-lg text-zinc-400 leading-relaxed font-normal break-words">
              Meet the founders driving Deplysoft&apos;s commitment to engineering craftsmanship, architectural integrity, and relentless execution.
            </p>
          </div>
        </div>

        {/* 2-Column Connected Grid with Dividing Borders */}
        <div className="relative w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10">
            {LEADERS.map((leader) => (
              <div
                key={leader.id}
                className="group relative p-5 sm:p-9 lg:p-12 bg-[#111111]/95 hover:bg-[#16115E]/35 transition-colors duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Leader Header: Left Image, Middle Name/Role/Focus, Top-Right GitHub Link */}
                  <div className="flex items-start gap-4 sm:gap-5">
                    {/* Leader Image */}
                    <div className="relative w-16 h-16 sm:w-24 sm:h-24 md:w-28 md:h-28 aspect-square rounded-2xl border border-white/10 bg-[#141414] overflow-hidden shrink-0 group-hover:border-[#024CAA]/60 transition-all duration-300">
                      <Image
                        src={leader.image}
                        alt={`${leader.name} - ${leader.role} at Deplysoft`}
                        fill
                        sizes="(max-width: 768px) 64px, 112px"
                        className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    </div>

                    {/* Name First, Then Role & Focus */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-base sm:text-xl lg:text-2xl font-bold tracking-[-0.02em] text-[#F2F2F2] leading-snug break-words">
                        {leader.name}
                      </h3>
                      <span className="mt-1 text-[11px] sm:text-xs font-semibold text-[#024CAA] uppercase tracking-wider block">
                        {leader.role}
                      </span>
                      <p className="mt-1 text-xs text-zinc-400 font-medium tracking-wide break-words">
                        {leader.focus}
                      </p>
                    </div>
                  </div>

                  {/* Bio Paragraph */}
                  <p className="mt-4 sm:mt-6 text-sm sm:text-base text-zinc-400 leading-relaxed font-normal break-words">
                    {leader.bio}
                  </p>
                </div>

                {/* Social & Contact Bar */}
                <div className="mt-6 sm:mt-8 pt-4 sm:pt-5 border-t border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <Link
                      href={leader.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${leader.name} on LinkedIn`}
                      className="w-8 h-8 rounded-full border border-white/15 hover:border-[#024CAA] bg-white/5 hover:bg-[#024CAA] flex items-center justify-center text-zinc-300 hover:text-white transition-colors"
                    >
                      <LinkedinIcon className="w-3.5 h-3.5" />
                    </Link>
                    <a
                      href={leader.email}
                      aria-label={`Email ${leader.name}`}
                      className="w-8 h-8 rounded-full border border-white/15 hover:border-[#024CAA] bg-white/5 hover:bg-[#024CAA] flex items-center justify-center text-zinc-300 hover:text-white transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <Link
                    href="#contact"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-200 hover:text-[#024CAA] transition-colors group/link"
                  >
                    <span>Connect</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 text-zinc-400 group-hover/link:text-[#024CAA]" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
