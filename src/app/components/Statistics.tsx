"use client";

import { motion } from "motion/react";
import { Cpu, Layers, Sparkles, Rocket } from "lucide-react";
import { ExpandableText } from "./ExpandableText";

export function Statistics() {
  const pillars = [
    {
      icon: Cpu,
      title: "Full-Stack & Mobile Expertise",
      description: "Building scalable MERN web applications & native Kotlin/Java Android apps tailored to real business needs.",
    },
    {
      icon: Layers,
      title: "Clean Code & Architecture",
      description: "Writing structured, maintainable, and modular code adhering to modern software design patterns.",
    },
    {
      icon: Sparkles,
      title: "Pixel-Perfect UI/UX",
      description: "Crafting responsive, fast-loading, and visually captivating user interfaces with smooth micro-interactions.",
    },
    {
      icon: Rocket,
      title: "End-to-End Delivery",
      description: "Handling everything from DB schema design & RESTful APIs to secure authentication and production deployment.",
    },
  ];

  return (
    <section className="py-20 bg-[#17202d] dark:bg-[#0d1420]">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}>
              Core Engineering Pillars
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto" style={{ fontFamily: "var(--font-manrope), sans-serif" }}>
              Authentic engineering excellence, clean design, and reliable software delivery in every project.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((pillar, index) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-[#1e2938] dark:bg-[#151f2d] border border-gray-700 rounded-2xl p-6 flex flex-col justify-between transition-colors duration-200 hover:border-blue-800"
              >
                <div>
                  <div className="w-12 h-12 mb-6 rounded-xl bg-blue-950/70 flex items-center justify-center">
                    <pillar.icon className="w-6 h-6 text-blue-300" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3" style={{ fontFamily: "var(--font-manrope), sans-serif" }}>
                    {pillar.title}
                  </h3>
                  <ExpandableText
                    text={pillar.description}
                    lines={3}
                    className="text-gray-400 text-sm leading-relaxed"
                    style={{ fontFamily: "var(--font-manrope), sans-serif" }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
