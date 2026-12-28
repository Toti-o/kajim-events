"use client";

import { motion } from "framer-motion";

export function Marquee({
  items,
  speed = 40,
}: {
  items: string[];
  speed?: number;
}) {
  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-[#0a0a0a] py-4">
      <motion.div
        className="flex gap-16 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, ease: "linear", duration: speed }}
      >
        {[...items, ...items].map((it, i) => (
          <span
            key={i}
            className="font-[family-name:var(--font-display)] text-lg font-medium tracking-wide text-[#c89b3c]"
          >
            {it}
          </span>
        ))}
      </motion.div>
    </div>
  );
}