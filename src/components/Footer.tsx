"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

const SERVICES_LINKS = [
  { label: "Generative AI & LLMs", href: "#ai-llms" },
  { label: "Cloud & Distributed Systems", href: "#cloud-systems" },
  { label: "Full-Stack Product Engineering", href: "#fullstack-engineering" },
  { label: "Mobile App Development", href: "#services" },
  { label: "Computer Vision Systems", href: "#cv-development" },
  { label: "VisionOS Spatial Apps", href: "#visionos-apps" },
  { label: "IoT & Hardware Gateways", href: "#iot-solutions" },
  { label: "Cybersecurity & Zero-Trust", href: "#cybersecurity" },
];

const HIRE_LINKS = [
  { label: "Swift / iOS Developers", href: "#hire-swift" },
  { label: "Kotlin / Android Devs", href: "#hire-kotlin" },
  { label: "Next.js & React Engineers", href: "#hire-nextjs" },
  { label: "Python & AI Developers", href: "#hire-python" },
  { label: "Go & Rust Systems Devs", href: "#hire-golang" },
  { label: "AWS & DevOps Architects", href: "#hire-aws" },
  { label: "Node.js Backend Devs", href: "#hire-node" },
  { label: "Full-Stack Engineers", href: "#hire-react" },
];

const COMPANY_LINKS = [
  { label: "About Deplysoft", href: "/about" },
  { label: "Enterprise Solutions", href: "/solutions" },
  { label: "Engineering Philosophy", href: "/#philosophy" },
  { label: "Modern Tech Stack", href: "/#technologies" },
  { label: "Enterprise Case Studies", href: "/portfolio" },
  { label: "Careers", href: "/#careers" },
  { label: "Tech Insights & Blog", href: "/blog" },
  { label: "FAQs & Engagement", href: "/#faq" },
  { label: "Partner Ecosystem", href: "/#partner" },
  { label: "Security & SOC 2", href: "/#security" },
];

function LinkedinIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function TwitterXIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function InstagramIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function PinterestIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12.017 2C6.486 2 2 6.486 2 12.017c0 4.242 2.641 7.868 6.374 9.317-.088-.792-.167-2.008.035-2.873.182-.782 1.175-4.979 1.175-4.979s-.3-.6-.3-1.487c0-1.392.807-2.432 1.812-2.432.854 0 1.267.641 1.267 1.41 0 .859-.547 2.143-.829 3.334-.236.998.5 1.811 1.484 1.811 1.781 0 3.151-1.878 3.151-4.588 0-2.398-1.724-4.075-4.186-4.075-2.851 0-4.525 2.138-4.525 4.349 0 .861.331 1.784.745 2.286a.3.3 0 0 1 .069.288c-.076.316-.244.998-.277 1.137-.043.183-.144.222-.333.134-1.245-.579-2.023-2.398-2.023-3.86 0-3.142 2.283-6.028 6.583-6.028 3.456 0 6.141 2.463 6.141 5.754 0 3.433-2.164 6.197-5.169 6.197-1.01 0-1.959-.525-2.284-1.145l-.621 2.369c-.225.866-.833 1.952-1.24 2.615.934.289 1.926.445 2.953.445 5.531 0 10.017-4.486 10.017-10.017C22.034 6.486 17.548 2 12.017 2z" />
    </svg>
  );
}

function FacebookIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M13.5 21v-8.1h2.7l.4-3.15h-3.1V7.74c0-.91.25-1.53 1.56-1.53h1.66V3.4A22.5 22.5 0 0 0 14.3 3.28c-2.4 0-4.05 1.47-4.05 4.16v2.31H7.53v3.15h2.72V21h3.25z" />
    </svg>
  );
}

function WhatsAppIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12.04 2C6.51 2 2.02 6.49 2.02 12.02c0 1.77.46 3.5 1.34 5.02L2 22l5.09-1.33a9.96 9.96 0 0 0 4.95 1.31h.01c5.53 0 10.02-4.49 10.02-10.02C22.07 6.49 17.57 2 12.04 2zm5.83 14.23c-.25.7-1.45 1.34-2.01 1.42-.51.08-1.17.11-1.88-.12-.43-.14-.99-.32-1.7-.63-2.99-1.29-4.95-4.31-5.1-4.51-.15-.2-1.22-1.62-1.22-3.09 0-1.47.77-2.19 1.04-2.49.27-.3.6-.38.8-.38h.58c.19 0 .44-.07.69.53.25.61.85 2.08.92 2.23.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.31-.13.61.18.3.79 1.3 1.7 2.11 1.17 1.04 2.15 1.36 2.45 1.51.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.76.83 2.06.98.3.15.5.23.58.35.07.13.07.73-.18 1.43z" />
    </svg>
  );
}

const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "https://linkedin.com", Icon: LinkedinIcon },
  { label: "Twitter / X", href: "https://twitter.com", Icon: TwitterXIcon },
  { label: "Instagram", href: "https://instagram.com", Icon: InstagramIcon },
  { label: "Pinterest", href: "https://pinterest.com", Icon: PinterestIcon },
  { label: "Facebook", href: "https://facebook.com", Icon: FacebookIcon },
];

const OFFICES = [
  {
    id: "sf",
    label: "San Francisco, CA (HQ)",
    query: "San+Francisco,+CA",
  },
  {
    id: "blr",
    label: "Bengaluru, India (R&D)",
    query: "Bengaluru,+India",
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [activeOffice, setActiveOffice] = useState(OFFICES[0]);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 3000);
      setEmail("");
    }
  };

  return (
    <footer className="relative w-full bg-[#050507] text-white font-sans overflow-hidden border-t border-white/10">
      
      {/* Top Newsletter & Brand Statement Bar */}
      <div className="w-full border-b border-white/10 bg-[#050507] px-5 py-8 sm:px-10 sm:py-12 lg:px-14">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 max-w-7xl mx-auto">
          <div className="max-w-xl">
            <h3 className="text-base sm:text-2xl font-bold text-[#F2F2F2] tracking-[-0.02em]">
              Architecting Enterprise Digital Experiences
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed">
              Subscribe to get architectural deep-dives, systems benchmarks, and platform release notes.
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="relative w-full lg:max-w-md">
            <div className="relative flex items-stretch rounded-full border border-white/10 focus-within:border-[#024CAA] bg-[#1c1c1c] p-1 transition-colors overflow-hidden">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your enterprise email..."
                required
                className="w-full bg-transparent text-white placeholder:text-zinc-500 text-xs sm:text-sm px-4 py-2 sm:py-2.5 focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-full bg-[#024CAA] hover:bg-[#0360D6] text-white text-xs sm:text-sm font-bold px-4 sm:px-6 flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 self-stretch"
              >
                <span>Subscribe</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            {subscribed && (
              <p className="absolute -bottom-5 left-0 text-xs text-emerald-400 font-medium">
                ✓ Thank you for subscribing!
              </p>
            )}
          </form>
        </div>
      </div>

      {/* Main Grid: 2 Columns on Mobile with Vertical Line, 4 Columns on Desktop */}
      <div className="w-full border-b border-white/10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10">

          {/* Column 1: SERVICES */}
          <div className="bg-[#050507] p-5 sm:p-7 lg:p-9 flex flex-col justify-between">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-4 sm:mb-6">
                Services
              </h3>
              <ul className="space-y-2 sm:space-y-2.5">
                {SERVICES_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-xs sm:text-sm text-zinc-400 hover:text-white transition-colors duration-200 block truncate"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 2: HIRE TALENT */}
          <div className="bg-[#050507] p-5 sm:p-7 lg:p-9 flex flex-col justify-between">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-4 sm:mb-6">
                Hire Talent
              </h3>
              <ul className="space-y-2 sm:space-y-2.5">
                {HIRE_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-xs sm:text-sm text-zinc-400 hover:text-white transition-colors duration-200 block truncate"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 3: COMPANY */}
          <div className="col-span-2 lg:col-span-1 bg-[#050507] p-5 sm:p-7 lg:p-9 flex flex-col justify-between">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-3.5 sm:mb-6">
                Company
              </h3>
              <ul className="grid grid-cols-2 lg:grid-cols-1 gap-x-4 gap-y-2 sm:gap-y-2.5">
                {COMPANY_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-xs sm:text-sm text-zinc-400 hover:text-white transition-colors duration-200 flex items-center justify-between"
                    >
                      <span className="truncate">{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 4: CONTACT & LOCATIONS */}
          <div className="col-span-2 lg:col-span-1 bg-[#050507] p-5 sm:p-7 lg:p-9 flex flex-col justify-between">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-3.5 sm:mb-6">
                Contact
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5 lg:gap-0">
                {/* Direct Email & Phone */}
                <div className="flex flex-col items-start gap-2.5">
                  <a
                    href="mailto:hello.deplysoft@gmail.com"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-zinc-300 hover:text-white transition-colors break-all"
                  >
                    <Mail className="w-3.5 h-3.5 shrink-0" />
                    <span>hello.deplysoft@gmail.com</span>
                  </a>
                  <a
                    href="https://wa.me/918488006587"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-zinc-300 hover:text-white transition-colors"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5 shrink-0 text-emerald-400" />
                    <span>+91 8488006587</span>
                  </a>
                  <a
                    href="tel:+917621006587"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-zinc-300 hover:text-white transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 shrink-0" />
                    <span>+91 7621006587</span>
                  </a>
                  <Link
                    href="#contact"
                    className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-white hover:text-[#024CAA] transition-colors"
                  >
                    <span>Schedule Consultation</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </Link>
                </div>

                {/* Offices */}
                <div className="sm:mt-0 lg:mt-6 lg:pt-4 lg:border-t lg:border-white/10 space-y-1.5">
                  {OFFICES.map((office) => {
                    const isActive = activeOffice.id === office.id;
                    return (
                      <button
                        key={office.id}
                        type="button"
                        onClick={() => setActiveOffice(office)}
                        className={`w-full flex items-center gap-1.5 text-xs transition-colors cursor-pointer text-left ${
                          isActive
                            ? "text-white font-semibold"
                            : "text-zinc-400 hover:text-zinc-200"
                        }`}
                      >
                        <MapPin
                          className={`w-3.5 h-3.5 shrink-0 ${
                            isActive ? "text-[#024CAA]" : "text-zinc-500"
                          }`}
                        />
                        <span>{office.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Full-Width Dark-Themed Embedded Location Map */}
              <div className="mt-4 relative w-full h-44 sm:h-48 rounded-xl overflow-hidden border border-white/10 bg-[#111111]">
                <iframe
                  title={`Map of ${activeOffice.label}`}
                  src={`https://maps.google.com/maps?q=${activeOffice.query}&t=&z=12&ie=UTF8&iwloc=&output=embed`}
                  width="100%"
                  height="100%"
                  style={{ width: "100%", height: "100%" }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 block w-full h-full border-0 grayscale invert contrast-125 opacity-85 hover:opacity-100 transition-opacity duration-300"
                />
              </div>

              {/* Social Media Links (Mobile/Tablet only inside Col 4) */}
              <div className="mt-5 pt-4 border-t border-zinc-800/80 lg:hidden">
                <span className="text-xs font-medium uppercase tracking-wider text-zinc-500 block mb-2">
                  Connect
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      title={label}
                      className="w-8 h-8 rounded-full border border-white/15 bg-white/5 hover:border-[#024CAA] hover:bg-[#024CAA] text-zinc-300 hover:text-white flex items-center justify-center transition-colors"
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Copyright & Legal (Mobile/Tablet only inside Col 4) */}
            <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500 lg:hidden">
              <span>© 2026 DEPLYSOFT Technologies Inc.</span>
              <div className="flex items-center gap-2.5">
                <Link href="#privacy" className="hover:text-zinc-300 transition-colors">
                  Privacy
                </Link>
                <span>•</span>
                <Link href="#terms" className="hover:text-zinc-300 transition-colors">
                  Terms
                </Link>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Desktop-Only Full-Width Connect & Copyright Bar directly above DEPLYSOFT */}
      <div className="hidden lg:flex w-full bg-[#050507] border-b border-white/10 px-9 py-5 items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Connect
          </span>
          <div className="flex items-center gap-2.5">
            {SOCIAL_LINKS.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
                className="w-8 h-8 rounded-full border border-white/15 bg-white/5 hover:border-[#024CAA] hover:bg-[#024CAA] text-zinc-300 hover:text-white flex items-center justify-center transition-colors"
              >
                <Icon className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs text-zinc-400">
          <span>© 2026 DEPLYSOFT Technologies Inc.</span>
          <span className="text-zinc-600">•</span>
          <Link href="#privacy" className="hover:text-white transition-colors">
            Privacy
          </Link>
          <span className="text-zinc-600">•</span>
          <Link href="#terms" className="hover:text-white transition-colors">
            Terms
          </Link>
        </div>
      </div>

      {/* Giant Edge-to-Edge DEPLYSOFT Brand Text */}
      <div className="w-full bg-[#050507] px-2 sm:px-4 lg:px-6 pt-4 pb-0 overflow-hidden select-none leading-none border-b border-white/10">
        <svg
          viewBox="0 0 1300 172"
          aria-hidden="true"
          className="w-full h-auto block select-none pointer-events-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="deplysoftGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#3B82F6" />
              <stop offset="45%" stopColor="#024CAA" />
              <stop offset="100%" stopColor="#012352" />
            </linearGradient>
          </defs>
          <text
            x="50%"
            y="225"
            textAnchor="middle"
            fill="url(#deplysoftGradient)"
            textLength="1280"
            lengthAdjust="spacingAndGlyphs"
            className="font-sans font-extrabold"
            style={{
              fontSize: "250px",
              letterSpacing: "-0.03em",
            }}
          >
            DEPLYSOFT
          </text>
        </svg>
      </div>

      

    </footer>
  );
}
