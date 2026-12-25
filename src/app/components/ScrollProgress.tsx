"use client";

import { motion, useScroll, useSpring } from "motion/react";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] bg-[#426b91]/10 transition-colors dark:bg-[#9ab0c7]/10"
    >
      <motion.div
        className="h-full origin-left bg-gradient-to-r from-[#355875] via-[#426b91] to-[#9ab0c7] shadow-[0_0_8px_rgba(66,107,145,0.45)] dark:shadow-[0_0_8px_rgba(154,176,199,0.4)]"
        style={{ scaleX }}
      />
    </div>
  );
}
