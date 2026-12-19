import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";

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

export default function Hero() {
  const reviewBadge = (
    <Link
      href="#testimonials"
      className="group flex items-center gap-3 sm:gap-3.5 text-left transition-opacity duration-200 hover:opacity-90"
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
            <Star key={i} className="w-3 h-3 sm:w-4 sm:h-4 fill-current" />
          ))}
        </div>
        <span className="mt-0.5 text-[11px] sm:text-[13px] font-medium text-zinc-200 leading-tight">
          Trusted by 1000+ clients
        </span>
      </div>
    </Link>
  );

  return (
    <section className="relative w-full bg-[#050507] px-0 sm:px-6 lg:px-8 overflow-hidden font-sans min-h-[calc(100vh-4rem)] sm:min-h-[calc(100vh-5rem)] min-h-[calc(100dvh-4rem)] sm:min-h-[calc(100dvh-5rem)] flex flex-col">
      {/* Framed Container: Edge-to-edge on mobile, bordered frame on tablet/desktop */}
      <div className="relative max-w-7xl mx-auto w-full bg-[#0a0a0a] border-b border-white/10 sm:border-l sm:border-r min-h-[calc(100vh-4rem)] sm:min-h-[calc(100vh-5rem)] min-h-[calc(100dvh-4rem)] sm:min-h-[calc(100dvh-5rem)] flex flex-col justify-between overflow-hidden flex-1">

        {/* Hero Content with Centered Flex Spacing */}
        <div className="relative z-10 px-4 xs:px-5 sm:px-12 lg:px-20 py-8 sm:py-14 md:pt-24 md:pb-24 flex-1 flex flex-col justify-center">
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto py-1 sm:py-4 w-full">
            {/* Mobile Top Client Review Block */}
            <div className="flex sm:hidden justify-center mb-4 relative z-30">
              {reviewBadge}
            </div>

            {/* Heading */}
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-[-0.04em] leading-[1.08] max-w-3xl text-white">
              Build, Deploy &amp; Scale <br />
              <span className="text-white">Digital Experiences</span>
            </h1>

            {/* Subtitle */}
            <p className="mt-4 sm:mt-6 text-xs sm:text-base md:text-lg text-zinc-200 max-w-2xl font-normal leading-relaxed">
              We engineer high-performance web applications, modern software systems,
              and scalable cloud infrastructure designed for your growth.
            </p>

            {/* Desktop Client Review Block */}
            <div className="hidden sm:flex mt-6 sm:mt-8 items-center justify-center relative z-30">
              {reviewBadge}
            </div>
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
