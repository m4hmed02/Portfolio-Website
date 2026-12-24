"use client";

import { motion } from "motion/react";
import { Cloud, Laptop, Monitor, Smartphone } from "lucide-react";
import { ExpandableText } from "./ExpandableText";

export function About() {
  const skills = [
    {
      icon: Smartphone,
      title: "Mobile App Development",
      description: "Applications designed for mobile users",
    },
    {
      icon: Monitor,
      title: "Web App Development",
      description: "Responsive experiences for the web",
    },
    {
      icon: Laptop,
      title: "Desktop App Development",
      description: "Software built for desktop workflows",
    },
    {
      icon: Cloud,
      title: "SaaS Product Development",
      description: "Scalable online products built around real business needs",
    },
  ];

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
          <ExpandableText
            text="Ready to turn your idea into something real? I build polished mobile, web, desktop, and SaaS products that solve business challenges and create better customer experiences. You can expect a clear process, proactive communication, and dependable delivery from kickoff to launch."
            lines={3}
            className="text-lg text-gray-600 dark:text-gray-400 text-center mb-12 max-w-3xl mx-auto"
            style={{ fontFamily: "var(--font-manrope), sans-serif" }}
            mobileOnly
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-stone-50 dark:bg-[#192231] border border-stone-200 dark:border-gray-700 p-6 rounded-2xl hover:border-blue-300 dark:hover:border-blue-800 transition-colors duration-200"
              >
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-950/60 rounded-xl flex items-center justify-center mb-4">
                  <skill.icon className="w-6 h-6 text-blue-700 dark:text-blue-300" />
                </div>
                <h3 className="text-lg font-semibold mb-2 dark:text-white" style={{ fontFamily: "var(--font-manrope), sans-serif", fontWeight: 700 }}>
                  {skill.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm" style={{ fontFamily: "var(--font-manrope), sans-serif" }}>
                  {skill.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}