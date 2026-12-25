"use client";

import { useEffect, useMemo, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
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

interface SnowFlakeSpec {
  id: number;
  left: number;
  top: number;
  size: number;
  opacity: number;
  duration: number;
  delay: number;
  sway: number;
  soft: boolean;
}

const SNOW_COUNT = 28;

export default function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);

  // Deterministic dynamic snowfall configuration (SSR-safe)
  const snowflakes = useMemo<SnowFlakeSpec[]>(() => {
    return Array.from({ length: SNOW_COUNT }, (_, i) => {
      const seedA = Math.sin((i + 1) * 12.9898) * 43758.5453;
      const randA = seedA - Math.floor(seedA);
      const seedB = Math.sin((i + 1) * 78.233) * 24634.6345;
      const randB = seedB - Math.floor(seedB);

      return {
        id: i,
        left: Number((3 + randA * 94).toFixed(1)), // 3% - 97% horizontal spread
        top: Number((-8 + randB * 16).toFixed(1)), // start near top (-8% to 8%)
        size: Number((2.5 + randA * 4).toFixed(1)), // 2.5px - 6.5px flakes
        opacity: Number((0.35 + randB * 0.45).toFixed(2)),
        duration: Number((10 + randA * 8).toFixed(1)), // slow 10s - 18s fall
        delay: Number((randB * 6).toFixed(1)),
        sway: Math.round((randA - 0.5) * 32),
        soft: randA > 0.55,
      };
    });
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const elements = gsap.utils.toArray<HTMLElement>(".hero-snow-flake");
      elements.forEach((el, idx) => {
        const spec = snowflakes[idx];
        if (!spec) return;

        // Slow continuous downward snowfall
        gsap.fromTo(
          el,
          { y: 0, opacity: 0 },
          {
            y: 560,
            keyframes: [
              { opacity: spec.opacity, duration: spec.duration * 0.15 },
              { opacity: spec.opacity, duration: spec.duration * 0.7 },
              { opacity: 0, duration: spec.duration * 0.15 },
            ],
            duration: spec.duration,
            delay: spec.delay,
            repeat: -1,
            ease: "none",
          }
        );

        // Slow gentle horizontal wind drift
        gsap.to(el, {
          x: spec.sway,
          duration: spec.duration * 0.4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });
    }, heroRef);

    return () => ctx.revert();
  }, [snowflakes]);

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
        {/* Ambient Blue Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 z-0 h-64 w-[320px] sm:w-[480px] rounded-full bg-[#024CAA]/15 blur-3xl"
        />

        {/* Dynamic Slow-Falling Snow Layer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 bottom-14 sm:bottom-20 z-0 overflow-hidden"
        >
          {snowflakes.map((flake) => (
            <span
              key={flake.id}
              className={`hero-snow-flake absolute rounded-full bg-white opacity-0 ${
                flake.soft ? "blur-[0.5px]" : ""
              }`}
              style={{
                left: `${flake.left}%`,
                top: `${flake.top}%`,
                width: `${flake.size}px`,
                height: `${flake.size}px`,
              }}
            />
          ))}
        </div>

        {/* Hero Content with Centered Flex Spacing */}
        <div className="relative z-10 px-5 sm:px-12 lg:px-20 py-12 sm:py-16 md:pt-20 md:pb-24 flex-1 flex flex-col justify-center">
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto py-1 sm:py-4 w-full">
            {/* Client Review Block above Headline */}
            <div className="flex justify-center mb-5 sm:mb-6 relative z-30">
              {reviewBadge}
            </div>

            {/* Heading */}
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-[64px] font-bold tracking-tight leading-[1.1] max-w-4xl text-white">
              Turning Business Challenges <br className="hidden sm:inline" />
              <span>into Digital Solutions.</span>
            </h1>

            {/* Subtitle */}
            <p className="mt-4 sm:mt-6 text-sm sm:text-base md:text-lg text-zinc-300 max-w-2xl font-normal leading-relaxed">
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
