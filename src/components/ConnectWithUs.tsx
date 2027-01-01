"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Loader2, Mail, Phone } from "lucide-react";
import GsapButton from "@/components/ui/GsapButton";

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
                    href="tel:+918488006587"
                    className="inline-flex items-center gap-2 text-zinc-300 hover:text-white transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#024CAA] shrink-0" />
                    <span>+91 8488006587</span>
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
