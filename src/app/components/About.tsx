"use client";

import { motion } from "motion/react";

export function About() {
  return (
    <section id="about" className="py-20 bg-white dark:bg-[#111827]">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 dark:text-white" style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}>
            About Me
          </h2>
          <p
            className="text-base leading-8 text-gray-600 dark:text-gray-400 text-center max-w-3xl mx-auto md:text-lg"
            style={{ fontFamily: "var(--font-manrope), sans-serif" }}
          >
            I am Muhammad Ahmed, a digital problem-solver helping businesses turn challenges into opportunities. I take time to understand what your business needs, then build practical digital solutions that make work easier, serve your customers better, and support your growth. From our first conversation to launch, you can expect clear communication, thoughtful execution, and a solution shaped around your goals.
          </p>
        </motion.div>
      </div>
    </section>
  );
}