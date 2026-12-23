"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, CheckCircle2 } from "lucide-react";
import gsap from "gsap";

const CLIENT_AVATARS = [
  { src: "/team/ceo.jpg", alt: "Enterprise engineering client" },
  { src: "/Testimonials/client-portrait.jpg", alt: "Product leadership client" },
  { src: "/team/cto.jpg", alt: "Systems architecture client" },
  { src: "/Testimonials/testimonial-heading.jpg", alt: "Tech founder client" },
];

const BRANDS = [
  { name: "Amplitude", src: "/brands/Amplitude_idPo7J6YFZ_1.png" },
  { name: "Datadog", src: "/brands/Datadog_idgCeU7PkE_1.png" },
  { name: "Pinterest", src: "/brands/Pinterest_Logo_1.png" },
  { name: "Sprout Social", src: "/brands/Sprout_Social_Logo_1.png" },
  { name: "Supabase", src: "/brands/Supabase_id9q7Wa4Ba_1.png" },
  { name: "SurveyMonkey", src: "/brands/SurveyMonkey_idZLwjwapq_1.png" },
];

const CHECKLIST_ITEMS = [
  "Software Development",
  "Website Development",
  "Digital Marketing",
  "SEO",
];

export default function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Slow, smooth staggered entrance for hero text & review badge on page load
      gsap.from(".hero-stagger", {
        y: 22,
        opacity: 0,
        duration: 1.25,
        stagger: 0.18,
        ease: "power2.out",
        clearProps: "transform,opacity",
      });

      // Slow, gradual appear for corner sketch illustrations
      gsap.from(".hero-sketch-appear", {
        opacity: 0,
        scale: 0.94,
        y: 16,
        duration: 1.6,
        delay: 0.25,
        stagger: 0.22,
        ease: "power2.out",
        clearProps: "transform,opacity",
      });

      // Floating rocket motion
      gsap.to(".hero-rocket", {
        y: -10,
        x: 5,
        rotation: 2,
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Rocket exhaust flame flicker
      gsap.to(".hero-flame", {
        scaleY: 1.22,
        scaleX: 0.92,
        opacity: 0.8,
        transformOrigin: "top center",
        duration: 0.35,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
      });

      // Laptop gentle float
      gsap.to(".hero-laptop", {
        y: -7,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Growth chart arrow pulse
      gsap.to(".hero-chart-arrow", {
        x: 4,
        y: -4,
        duration: 1.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Twinkling sparkles
      gsap.to(".hero-sparkle", {
        scale: 1.3,
        opacity: 1,
        duration: 1.4,
        stagger: { each: 0.35, repeat: -1, yoyo: true },
        ease: "sine.inOut",
      });

      // Slow brush underline draw-in
      gsap.fromTo(
        ".hero-underline-path",
        { strokeDashoffset: 440 },
        { strokeDashoffset: 0, duration: 1.8, delay: 0.45, ease: "power2.out" }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const reviewBadge = (
    <Link
      href="#testimonials"
      className="group inline-flex items-center gap-3 sm:gap-3.5 text-left transition-opacity duration-200 hover:opacity-90"
    >
      {/* Overlapping Client Avatars */}
      <div className="flex items-center -space-x-2.5 shrink-0">
        {CLIENT_AVATARS.map((avatar, idx) => (
          <div
            key={idx}
            className="relative w-7 h-7 sm:w-9 sm:h-9 rounded-full border-2 border-[#0a0a0a] overflow-hidden bg-zinc-800 shrink-0"
          >
            <Image
              src={avatar.src}
              alt={avatar.alt}
              fill
              sizes="36px"
              className="object-cover object-top"
            />
          </div>
        ))}
      </div>

      {/* 5-Star Rating & Trusted Label */}
      <div className="flex flex-col justify-center">
        <div className="flex items-center gap-0.5 text-[#024CAA]">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current" />
          ))}
        </div>
        <span className="mt-0.5 text-[11px] sm:text-[13px] font-medium text-zinc-200 leading-tight">
          Trusted by 1000+ clients
        </span>
      </div>
    </Link>
  );

  return (
    <section
      ref={heroRef}
      className="relative w-full bg-[#050507] px-0 sm:px-6 lg:px-8 overflow-hidden font-sans min-h-[calc(100vh-4rem)] sm:min-h-[calc(100vh-5rem)] min-h-[calc(100dvh-4rem)] sm:min-h-[calc(100dvh-5rem)] flex flex-col"
    >
      {/* Framed Container: Edge-to-edge on mobile, bordered frame on tablet/desktop */}
      <div className="relative max-w-7xl mx-auto w-full bg-[#0a0a0a] border-b border-white/10 sm:border-l sm:border-r min-h-[calc(100vh-4rem)] sm:min-h-[calc(100vh-5rem)] min-h-[calc(100dvh-4rem)] sm:min-h-[calc(100dvh-5rem)] flex flex-col justify-between overflow-hidden flex-1">
        {/* Ambient Blue Glow (Visible on both mobile & desktop) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 z-0 h-64 w-[320px] sm:w-[480px] rounded-full bg-[#024CAA]/15 blur-3xl"
        />

        {/* Background Animated Sketch Layer (Desktop only, zero impact on layout width/height) */}
        <div
          aria-hidden="true"
          className="hidden md:block pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >

          {/* Top-Left: "Your Growth Partner" + Blue Underline */}
          <div className="hero-sketch-appear hidden sm:block absolute top-8 left-8 lg:top-12 lg:left-14 -rotate-6 select-none">
            <div className="flex items-start gap-2">
              <svg
                className="w-5 h-5 text-[#024CAA] -mt-2"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              >
                <path d="M10 18L4 12" />
                <path d="M16 14L12 6" />
              </svg>
              <div>
                <span className="text-sm lg:text-base font-medium italic tracking-wide text-zinc-200">
                  Your Growth Partner
                </span>
                <svg
                  className="w-40 lg:w-44 h-3 text-[#024CAA] mt-0.5"
                  viewBox="0 0 180 14"
                  fill="none"
                >
                  <path
                    className="hero-underline-path"
                    d="M3 10C45 4 120 2 177 6"
                    stroke="currentColor"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeDasharray="340"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Top-Right: Animated Hand-Drawn Rocket + Exhaust + Cloud */}
          <div className="hero-sketch-appear absolute top-3 right-2 sm:top-8 sm:right-8 lg:top-10 lg:right-14 opacity-55 sm:opacity-90 scale-[0.55] sm:scale-90 lg:scale-100 origin-top-right">
            <div className="hero-rocket relative">
              <svg
                width="170"
                height="180"
                viewBox="0 0 170 180"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Sparkles around rocket */}
                <path
                  className="hero-sparkle opacity-60"
                  d="M28 24L31 31L38 34L31 37L28 44L25 37L18 34L25 31L28 24Z"
                  stroke="#E4E4E7"
                  strokeWidth="1.5"
                />
                <path
                  className="hero-sparkle opacity-60"
                  d="M16 74L18 79L23 81L18 83L16 88L14 83L9 81L14 79L16 74Z"
                  stroke="#E4E4E7"
                  strokeWidth="1.4"
                />

                {/* Rocket Body (Rotated 35deg) */}
                <g transform="translate(86 72) rotate(35)">
                  {/* Left & Right Fins */}
                  <path
                    d="M-16 14C-26 18 -30 28 -28 36L-14 26"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M16 14C26 18 30 28 28 36L14 26"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* Main Hull */}
                  <path
                    d="M0 -42C14 -24 18 -2 14 24H-14C-18 -2 -14 -24 0 -42Z"
                    fill="#0a0a0a"
                    stroke="#FFFFFF"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                  {/* Nose Cone Line */}
                  <path
                    d="M-10 -20C-4 -18 4 -18 10 -20"
                    stroke="#FFFFFF"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  {/* Blue Porthole Window */}
                  <circle
                    cx="0"
                    cy="-4"
                    r="8"
                    fill="#024CAA"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                  {/* Thruster Nozzle */}
                  <path
                    d="M-10 24L-12 31H12L10 24"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  {/* Animated Blue Exhaust Flame */}
                  <g className="hero-flame">
                    <path
                      d="M-8 32C-10 46 -4 58 0 68C4 58 10 46 8 32Z"
                      fill="#024CAA"
                      stroke="#3B82F6"
                      strokeWidth="1.6"
                    />
                    <path
                      d="M-3 33C-4 42 -1 50 0 56C1 50 4 42 3 33Z"
                      fill="#60A5FA"
                    />
                  </g>
                </g>

                {/* Smoke / Cloud Puffs */}
                <path
                  d="M46 154C46 144 56 138 66 141C70 131 84 128 94 135C102 126 118 128 124 138C136 136 148 144 148 156"
                  stroke="#E4E4E7"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <circle
                  cx="62"
                  cy="160"
                  r="4"
                  stroke="#E4E4E7"
                  strokeWidth="1.6"
                />
              </svg>
            </div>
          </div>

          {/* Bottom-Left: Animated Laptop (`</>`) + Curved Line + Growth Chart */}
          <div className="hero-sketch-appear hidden md:flex items-end gap-4 absolute bottom-20 left-8 lg:left-14 opacity-85">
            <div className="hero-laptop">
              <svg
                width="165"
                height="120"
                viewBox="0 0 165 120"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Accent dashes */}
                <path
                  d="M14 26L4 12M24 20L18 4M36 18L36 4"
                  stroke="#E4E4E7"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                {/* Laptop Screen */}
                <g transform="rotate(-6 70 60)">
                  <rect
                    x="28"
                    y="28"
                    width="96"
                    height="60"
                    rx="6"
                    fill="#0a0a0a"
                    stroke="#FFFFFF"
                    strokeWidth="2.2"
                  />
                  <rect
                    x="34"
                    y="34"
                    width="84"
                    height="48"
                    rx="3"
                    stroke="#FFFFFF"
                    strokeOpacity="0.35"
                    strokeWidth="1.2"
                  />
                  {/* </> Symbol */}
                  <text
                    x="76"
                    y="65"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="20"
                    fontWeight="700"
                    fontFamily="monospace"
                  >
                    &lt;/&gt;
                  </text>
                  {/* Laptop Base */}
                  <path
                    d="M24 90L128 90L142 108L16 108Z"
                    fill="#0a0a0a"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M42 96H114M36 101H120"
                    stroke="#FFFFFF"
                    strokeOpacity="0.6"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </g>
              </svg>
            </div>

            {/* Connecting Swirl + Growth Bar Chart */}
            <svg
              width="250"
              height="100"
              viewBox="0 0 250 100"
              fill="none"
              className="-ml-6 mb-1"
            >
              {/* Connecting Curved Motion Line */}
              <path
                d="M4 62C36 20 68 20 74 52C80 84 106 86 124 78"
                stroke="#E4E4E7"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              {/* 4 Ascending Bars */}
              <rect
                x="132"
                y="68"
                width="14"
                height="20"
                rx="2"
                stroke="#FFFFFF"
                strokeWidth="2"
              />
              <rect
                x="154"
                y="58"
                width="14"
                height="30"
                rx="2"
                stroke="#FFFFFF"
                strokeWidth="2"
              />
              <rect
                x="176"
                y="46"
                width="14"
                height="42"
                rx="2"
                stroke="#FFFFFF"
                strokeWidth="2"
              />
              <rect
                x="198"
                y="32"
                width="14"
                height="56"
                rx="2"
                stroke="#FFFFFF"
                strokeWidth="2"
              />
              {/* Blue Upward Growth Arrow */}
              <g className="hero-chart-arrow">
                <path
                  d="M128 52C158 44 186 30 218 10"
                  stroke="#024CAA"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <path
                  d="M206 10L220 9L217 22"
                  stroke="#024CAA"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            </svg>
          </div>

          {/* Bottom-Right: Angled Service Checklist */}
          <div className="hero-sketch-appear hidden md:block absolute bottom-24 right-8 lg:right-16 -rotate-6 select-none">
            <ul className="space-y-1.5">
              {CHECKLIST_ITEMS.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-xs lg:text-sm italic font-medium text-zinc-300"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#024CAA] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <svg
              className="w-48 h-3 text-[#024CAA] mt-2"
              viewBox="0 0 200 12"
              fill="none"
            >
              <path
                d="M2 8C65 4 135 2 198 6"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Extra Twinkling Stars */}
          <svg
            className="hero-sparkle hidden sm:block absolute left-8 top-1/2 w-4 h-4 text-zinc-300 opacity-50"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
          </svg>
          <svg
            className="hero-sparkle hidden sm:block absolute right-10 top-1/2 w-4 h-4 text-zinc-300 opacity-50"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
          </svg>
        </div>

        {/* Hero Content with Centered Flex Spacing (Unchanged Flow) */}
        <div className="relative z-10 px-5 sm:px-12 lg:px-20 py-12 sm:py-16 md:pt-20 md:pb-24 flex-1 flex flex-col justify-center">
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto py-1 sm:py-4 w-full">
            {/* Client Review Block above Headline */}
            <div className="hero-stagger flex justify-center mb-5 sm:mb-6 relative z-30">
              {reviewBadge}
            </div>

            {/* Heading with Blue Brush Underline */}
            <div className="hero-stagger relative inline-block">
              <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-[64px] font-bold tracking-tight leading-[1.1] max-w-4xl text-white">
                Turning Business Challenges <br className="hidden sm:inline" />
                <span>into Digital Solutions.</span>
              </h1>
              <svg
                className="mx-auto mt-1 sm:mt-1.5 w-36 xs:w-44 sm:w-80 md:w-[420px] h-2.5 sm:h-3.5 text-[#024CAA]"
                viewBox="0 0 420 14"
                fill="none"
              >
                <path
                  className="hero-underline-path"
                  d="M4 10C110 3 280 2 416 7"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeDasharray="440"
                />
              </svg>
            </div>

            {/* Subtitle */}
            <p className="hero-stagger mt-4 sm:mt-6 text-sm sm:text-base md:text-lg text-zinc-300 max-w-2xl font-normal leading-relaxed">
              We engineer high-performance web applications, modern software systems,
              and scalable cloud infrastructure designed for your growth.
            </p>
          </div>
        </div>

        {/* Full-width Seamless Brand Marquee docked at bottom */}
        <div className="relative z-10 w-full border-t border-white/10 overflow-hidden mt-auto bg-[#0a0a0a]/95 backdrop-blur-md">
          <div className="animate-marquee flex items-center">
            {[...BRANDS, ...BRANDS, ...BRANDS, ...BRANDS].map((brand, index) => (
              <div
                key={`${brand.name}-${index}`}
                className="flex items-center justify-center px-6 sm:px-12 h-14 sm:h-20 shrink-0 border-r border-white/10"
              >
                <Image
                  src={brand.src}
                  alt={`${brand.name} enterprise client logo`}
                  width={140}
                  height={40}
                  className="h-5 sm:h-7 w-auto max-w-[110px] sm:max-w-[130px] object-contain brightness-0 invert opacity-55 hover:brightness-100 hover:invert-0 hover:opacity-100 transition-all duration-300 cursor-pointer"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
