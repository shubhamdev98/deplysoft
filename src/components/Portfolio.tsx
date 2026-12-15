import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import GsapButton from "@/components/ui/GsapButton";

interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
}

const PROJECTS: ProjectItem[] = [
  {
    id: "ecommerce-platform",
    title: "Next-Gen Enterprise E-Commerce Engine",
    category: "E-Commerce & Headless Commerce",
    description:
      "A scalable, multi-tenant digital commerce storefront architected for ultra-low latency catalog search, high-concurrency checkout pipelines, and seamless payment gateway integrations.",
    image: "/projects/E-commerce_website_i_want_to_add_in_postfoio_website._w-0.jpg",
  },
  {
    id: "culinary-hospitality",
    title: "Aura Dining & Hospitality Platform",
    category: "Hospitality & Interactive Web",
    description:
      "An immersive digital dining and reservation platform featuring dynamic real-time table management, curated interactive menus, and seamless POS backend synchronization.",
    image: "/projects/restorent_restaurant_website_i_want_to_add_in_postfoio_w-0.jpg",
  },
  {
    id: "enterprise-crm-platform",
    title: "Smarter CRM & Revenue Workflow Suite",
    category: "SaaS & Enterprise CRM",
    description:
      "An intelligent customer relationship and pipeline automation platform featuring real-time deal tracking, lead conversion analytics, and automated sales workflows.",
    image: "/projects/enterprise-crm-platform.jpg",
  },
  {
    id: "foodfast-delivery-app",
    title: "FoodFast On-Demand Delivery Platform",
    category: "Mobile & On-Demand Logistics",
    description:
      "A high-velocity hyperlocal food delivery application across iOS and Android featuring instant restaurant discovery, live courier GPS tracking, and seamless checkout.",
    image: "/projects/foodfast-delivery-app.jpg",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="relative w-full bg-white text-zinc-950 px-0 sm:px-6 lg:px-8 overflow-hidden font-sans">
      {/* Framed Container: Edge-to-edge on mobile, bordered frame on tablet/desktop */}
      <div className="relative max-w-7xl mx-auto bg-white border-b border-zinc-200 sm:border-l sm:border-r">

        {/* Section Header */}
        <div className="relative z-10 px-4 xs:px-5 sm:px-12 lg:px-20 py-8 sm:py-16 md:py-20 border-b border-zinc-200">
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-950 leading-tight sm:leading-[1.15] break-words">
              Engineered for Scale, <br className="hidden sm:inline" />
              Built for Impact
            </h2>
            <p className="mt-2.5 sm:mt-4 text-xs sm:text-base md:text-lg text-zinc-600 leading-relaxed font-normal break-words">
              A selection of mission-critical platforms, high-velocity financial architectures, and modern software systems engineered for ambitious enterprises.
            </p>
          </div>
        </div>

        {/* Connected Edge-to-Edge Grid with Dividing Borders Between Projects */}
        <div className="relative w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-zinc-200">
            {PROJECTS.map((project) => (
              <div
                key={project.id}
                className="group relative p-4 xs:p-5 sm:p-9 lg:p-12 bg-white transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* 1. Project Image */}
                  <div className="relative w-full aspect-[16/10] bg-zinc-100 overflow-hidden">
                    <Image
                      src={project.image}
                      alt={`${project.title} - ${project.category} case study by Deplysoft`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-top"
                    />
                  </div>

                  {/* 2. Heading (H3): 50% on mobile (12-14px) of desktop (24px) */}
                  <h3 className="text-sm sm:text-lg lg:text-2xl font-bold text-zinc-950 mt-4 sm:mt-6 leading-snug sm:leading-tight break-words">
                    {project.title}
                  </h3>

                  {/* 3. Paragraph */}
                  <p className="mt-2 text-xs sm:text-sm md:text-base text-zinc-600 leading-relaxed font-normal break-words">
                    {project.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA Card (matching /blog reference style) */}
        <div className="border-t border-zinc-200 bg-zinc-950 text-white p-5 sm:p-10 lg:p-14">
          <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-5 sm:gap-6">
            <div className="max-w-xl">
              <h3 className="text-sm sm:text-xl lg:text-2xl font-bold tracking-tight text-white leading-snug break-words">
                Looking for Specialized Domain Architectures?
              </h3>
              <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed break-words">
                Explore our full portfolio covering AI agent observability, high-frequency FinTech ledgers, and multi-cloud meshes engineered for scale.
              </p>
            </div>

            <div className="w-full md:w-auto shrink-0">
              <GsapButton
                href="/portfolio"
                variant="brand"
                size="md"
                className="w-full md:w-auto"
              >
                <span>Explore Full Portfolio</span>
                <ArrowRight className="w-4 h-4" />
              </GsapButton>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
