"use client";

import { motion } from "motion/react";
import { Cpu, Layers, Sparkles, Rocket } from "lucide-react";

export function Statistics() {
  const pillars = [
    {
      icon: Cpu,
      title: "Full-Stack & Mobile Expertise",
      description: "Building scalable MERN web applications & native Kotlin/Java Android apps tailored to real business needs.",
      color: "from-blue-500 to-cyan-500",
      borderHover: "hover:border-cyan-500/50",
    },
    {
      icon: Layers,
      title: "Clean Code & Architecture",
      description: "Writing structured, maintainable, and modular code adhering to modern software design patterns.",
      color: "from-purple-500 to-pink-500",
      borderHover: "hover:border-purple-500/50",
    },
    {
      icon: Sparkles,
      title: "Pixel-Perfect UI/UX",
      description: "Crafting responsive, fast-loading, and visually captivating user interfaces with smooth micro-interactions.",
      color: "from-orange-500 to-red-500",
      borderHover: "hover:border-orange-500/50",
    },
    {
      icon: Rocket,
      title: "End-to-End Delivery",
      description: "Handling everything from DB schema design & RESTful APIs to secure authentication and production deployment.",
      color: "from-emerald-500 to-teal-500",
      borderHover: "hover:border-emerald-500/50",
    },
  ];

  return (
    <section className="py-20 bg-gray-900 dark:bg-black relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: "var(--font-playfair), serif" }}>
              Core Engineering Pillars
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto" style={{ fontFamily: "var(--font-inter), sans-serif" }}>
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
                whileHover={{ y: -6 }}
                className={`bg-gray-800/60 dark:bg-gray-900/60 backdrop-blur-xl border border-gray-700/60 dark:border-gray-800 rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 ${pillar.borderHover} hover:shadow-xl`}
              >
                <div>
                  <div className={`w-14 h-14 mb-6 rounded-2xl bg-gradient-to-br ${pillar.color} flex items-center justify-center shadow-lg`}>
                    <pillar.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3" style={{ fontFamily: "var(--font-inter), sans-serif" }}>
                    {pillar.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed" style={{ fontFamily: "var(--font-inter), sans-serif" }}>
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
