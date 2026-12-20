import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HorizontalCards from "@/components/HorizontalCards";
import Philosophy from "@/components/Philosophy";
import Portfolio from "@/components/Portfolio";
import Testimonials from "@/components/Testimonials";
import StoryVideo from "@/components/StoryVideo";
import Leadership from "@/components/Leadership";
import TechStack from "@/components/TechStack";
import Faq from "@/components/Faq";
import ConnectWithUs from "@/components/ConnectWithUs";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050507] text-[#F4F4F5]">
      <Navbar />
      <Hero />
      <HorizontalCards />
      <Portfolio />
      <Philosophy />
      <TechStack />
      <Testimonials />
      <StoryVideo />
      <Leadership />
      <Faq />
      <ConnectWithUs />
      <Footer />
    </main>
  );
}


