"use client";

import { useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

export default function StoryVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  const togglePlayPause = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play().catch(() => {});
      setIsPaused(false);
    } else {
      video.pause();
      setIsPaused(true);
    }
  };

  return (
    <section className="relative w-full bg-[#050507] px-0 sm:px-6 lg:px-8 overflow-hidden font-sans">
      {/* Framed Container: Edge-to-edge on mobile, bordered frame on tablet/desktop */}
      <div className="relative max-w-7xl mx-auto bg-[#0a0a0a] border-b border-white/10 sm:border-l sm:border-r">
        {/* Section Header */}
        <div className="relative z-10 px-5 sm:px-12 lg:px-20 py-10 sm:py-16 md:py-20 border-b border-white/10">
          <div className="flex flex-col max-w-3xl">
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[#F2F2F2] leading-[1.15]">
              Our Purpose
            </h2>
            <p className="mt-3 sm:mt-4 text-sm sm:text-base md:text-lg text-zinc-400 leading-relaxed font-normal">
              Architecting scalable software, modern interfaces, and resilient cloud systems designed to accelerate ambitious enterprises.
            </p>
          </div>
        </div>

        {/* Edge-to-Edge Video Touching Left, Right, and Bottom Borders */}
        <div
          onClick={togglePlayPause}
          className="group relative w-full aspect-video bg-[#050507] overflow-hidden cursor-pointer"
        >
          <video
            ref={videoRef}
            src="/story_video/story_video.mp4"
            preload="metadata"
            autoPlay
            loop
            muted
            playsInline
            onPlay={() => setIsPaused(false)}
            onPause={() => setIsPaused(true)}
            className={`w-full h-full object-cover transition-all duration-300 ${
              isPaused ? "blur-md scale-[1.02] brightness-75" : ""
            }`}
          />

          {/* Centered Play / Pause Button */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                togglePlayPause();
              }}
              aria-label={isPaused ? "Play video" : "Pause video"}
              className={`pointer-events-auto w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center border transition-all duration-200 cursor-pointer ${
                isPaused
                  ? "bg-[#024CAA] border-[#024CAA] text-white shadow-[0_8px_28px_rgba(2,76,170,0.45)] opacity-100"
                  : "bg-[#0a0a0a]/65 border-white/25 text-white backdrop-blur-md opacity-75 group-hover:opacity-100 hover:bg-[#024CAA] hover:border-[#024CAA]"
              }`}
            >
              {isPaused ? (
                <Play className="w-6 h-6 sm:w-7 sm:h-7 fill-current ml-0.5" />
              ) : (
                <Pause className="w-6 h-6 sm:w-7 sm:h-7 fill-current" />
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
