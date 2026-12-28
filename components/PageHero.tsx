"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  height?: "sm" | "md" | "lg";
  video?: string;
  poster?: string;
};

const heights = {
  sm: "min-h-[50vh] sm:min-h-[55vh]",
  md: "min-h-[55vh] sm:min-h-[65vh]",
  lg: "min-h-[60vh] sm:min-h-[80vh]",
};

export function PageHero({
  eyebrow,
  title,
  subtitle,
  height = "md",
  video = "/hero.mp4",
  poster = "/studio/1.jpg",
}: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    const onPlay = () => {
      document.querySelectorAll<HTMLVideoElement>("video").forEach((v) => {
        if (v !== el && !v.paused) v.pause();
      });
    };
    el.addEventListener("play", onPlay);
    return () => el.removeEventListener("play", onPlay);
  }, []);

  return (
    <section
      className={`relative flex ${heights[height]} items-end overflow-hidden border-b border-white/10`}
    >
      <video
        ref={videoRef}
        src={video}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster={poster}
        className="absolute inset-0 h-full w-full object-cover object-[center_30%]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/70 to-[#0a0a0a]/20" />

      <div className="relative mx-auto w-full max-w-[1400px] px-6 pb-16 pt-32 lg:px-10 lg:pb-20">
        {eyebrow && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-[11px] uppercase tracking-[0.35em] text-[#c89b3c]"
          >
            {eyebrow}
          </motion.p>
        )}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-6 max-w-4xl font-[family-name:var(--font-display)] text-5xl font-bold leading-[0.95] tracking-tight text-white lg:text-6xl"
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 max-w-2xl text-lg text-[#a3a19a]"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}