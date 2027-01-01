"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Loader2, Mail, Phone } from "lucide-react";
import GsapButton from "@/components/ui/GsapButton";

function WhatsAppIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12.04 2C6.51 2 2.02 6.49 2.02 12.02c0 1.77.46 3.5 1.34 5.02L2 22l5.09-1.33a9.96 9.96 0 0 0 4.95 1.31h.01c5.53 0 10.02-4.49 10.02-10.02C22.07 6.49 17.57 2 12.04 2zm5.83 14.23c-.25.7-1.45 1.34-2.01 1.42-.51.08-1.17.11-1.88-.12-.43-.14-.99-.32-1.7-.63-2.99-1.29-4.95-4.31-5.1-4.51-.15-.2-1.22-1.62-1.22-3.09 0-1.47.77-2.19 1.04-2.49.27-.3.6-.38.8-.38h.58c.19 0 .44-.07.69.53.25.61.85 2.08.92 2.23.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.31-.13.61.18.3.79 1.3 1.7 2.11 1.17 1.04 2.15 1.36 2.45 1.51.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.76.83 2.06.98.3.15.5.23.58.35.07.13.07.73-.18 1.43z" />
    </svg>
  );
}

export default function ConnectWithUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    msg: "",
  });

  const [formState, setFormState] = useState<"idle" | "submitting" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("submitting");

    setTimeout(() => {
      setFormState("success");
    }, 700);
  };

  const handleReset = () => {
    setFormData({
      name: "",
      email: "",
      msg: "",
    });
    setFormState("idle");
  };

  return (
    <section
      id="connect"
      className="relative w-full bg-[#050507] text-[#F4F4F5] px-0 sm:px-6 lg:px-8 overflow-hidden font-sans"
    >
      {/* Anchor for any #contact links across the site */}
      <span id="contact" className="absolute -top-24 pointer-events-none" />

      {/* Outer Framed Container: Edge-to-edge on mobile, bordered frame on tablet/desktop */}
      <div className="relative max-w-7xl mx-auto bg-[#0a0a0a] border-b border-white/10 sm:border-l sm:border-r">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          
          {/* Left Column: Form Content */}
          <div className="px-5 sm:px-10 lg:px-16 py-10 sm:py-14 md:py-20 flex flex-col justify-center">
            <div className="w-full max-w-xl mx-auto lg:mx-0">
              {/* Section Header */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-[-0.03em] text-[#F2F2F2] leading-tight sm:leading-[1.15] break-words">
                  Connect with Us
                </h2>
                <p className="mt-2.5 sm:mt-3 text-sm sm:text-base md:text-lg text-zinc-400 leading-relaxed font-normal break-words">
                  Send us a message and our team will get back to you shortly.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm">
                  <a
                    href="mailto:hello.deplysoft@gmail.com"
                    className="inline-flex items-center gap-2 text-zinc-300 hover:text-white transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-[#024CAA] shrink-0" />
                    <span>hello.deplysoft@gmail.com</span>
                  </a>
                  <a
                    href="https://wa.me/918488006587"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-zinc-300 hover:text-white transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>+91 8488006587</span>
                  </a>
                  <a
                    href="tel:+917621006587"
                    className="inline-flex items-center gap-2 text-zinc-300 hover:text-white transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#024CAA] shrink-0" />
                    <span>+91 7621006587</span>
                  </a>
                </div>
              </div>

              {formState === "success" ? (
                <div className="py-8 sm:py-10 text-center rounded-2xl bg-[#141414] border border-white/10 p-6 sm:p-8">
                  <div className="w-14 h-14 rounded-full bg-[#024CAA]/15 text-[#024CAA] mx-auto flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-[#F2F2F2]">
                    Message Sent Successfully!
                  </h3>
                  <p className="mt-2 text-sm text-zinc-400">
                    Thank you, <span className="font-semibold text-white">{formData.name}</span>. We have received your message and will reply to <span className="font-semibold text-white">{formData.email}</span> soon.
                  </p>
                  <div className="mt-6 flex justify-center">
                    <GsapButton
                      type="button"
                      onClick={handleReset}
                      variant="primary"
                      size="md"
                    >
                      <span>Send Another Message</span>
                      <ArrowRight className="w-4 h-4" />
                    </GsapButton>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-5">
                  {/* Name */}
                  <div>
                    <label className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5 sm:mb-2">
                      Name
                    </label>
                    <div className="relative">
                      
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your Name"
                        className="w-full rounded-xl pl-3.5 sm:pl-4 pr-3 sm:pr-4 py-2.5 sm:py-3 bg-[#1c1c1c] border border-white/10 focus:border-[#024CAA] text-sm text-white placeholder:text-zinc-500 outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5 sm:mb-2">
                      Email
                    </label>
                    <div className="relative">
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="Your Email"
                        className="w-full rounded-xl pl-3.5 sm:pl-4 pr-3 sm:pr-4 py-2.5 sm:py-3 bg-[#1c1c1c] border border-white/10 focus:border-[#024CAA] text-sm text-white placeholder:text-zinc-500 outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5 sm:mb-2">
                      Message
                    </label>
                    <div className="relative">
                    
                      <textarea
                        required
                        rows={3}
                        value={formData.msg}
                        onChange={(e) => setFormData({ ...formData, msg: e.target.value })}
                        placeholder="Your Message..."
                        className="w-full rounded-xl pl-3.5 sm:pl-4 pr-3 sm:pr-4 py-2.5 sm:py-3 bg-[#1c1c1c] border border-white/10 focus:border-[#024CAA] text-sm text-white placeholder:text-zinc-500 outline-none transition-colors resize-y sm:min-h-[112px]"
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <GsapButton
                      type="submit"
                      disabled={formState === "submitting"}
                      variant="primary"
                      size="md"
                    >
                      <span>{formState === "submitting" ? "Sending Message..." : "Send Message"}</span>
                      {formState === "submitting" ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <ArrowRight className="w-4 h-4" />
                      )}
                    </GsapButton>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Right Column: Visual Image */}
          <div className="relative w-full border-t lg:border-t-0 lg:border-l border-white/10 bg-[#141414] overflow-hidden min-h-[240px] sm:min-h-[380px] lg:min-h-full">
            <Image
              src="/contact/connect.jpg"
              alt="Connect with Deplysoft"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center opacity-85"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
