"use client";

import { motion } from "motion/react";
import { Code, Database, Palette, Rocket, Shield, Smartphone } from "lucide-react";
import { ExpandableText } from "./ExpandableText";

export function Services() {
  const services = [
    {
      icon: Code,
      title: "Full Stack Development",
      description: "End-to-end web application development using MERN stack with scalable architecture and clean code.",
    },
    {
      icon: Smartphone,
      title: "Responsive Web Design",
      description: "Creating mobile-first, responsive websites that work seamlessly across all devices and browsers.",
    },
    {
      icon: Database,
      title: "API Development",
      description: "RESTful API design and development with authentication, authorization, and comprehensive documentation.",
    },
    {
      icon: Shield,
      title: "Security Implementation",
      description: "Implementing industry-standard security practices including JWT, bcrypt, and data encryption.",
    },
    {
      icon: Palette,
      title: "UI/UX Integration",
      description: "Converting designs into pixel-perfect, interactive interfaces with smooth animations and transitions.",
    },
    {
      icon: Rocket,
      title: "Performance Optimization",
      description: "Optimizing application performance, load times, and implementing best practices for scalability.",
    }
  ];

  return (
    <section id="services" className="py-20 bg-white dark:bg-[#111827]">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 dark:text-white" style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}>
            Services I Offer
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 text-center mb-12" style={{ fontFamily: "var(--font-manrope), sans-serif" }}>
            Comprehensive solutions for your web development needs
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group p-6 bg-stone-50 dark:bg-[#192231] border border-stone-200 dark:border-gray-700 rounded-2xl hover:border-blue-300 dark:hover:border-blue-800 transition-colors duration-200"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-950/60 flex items-center justify-center mb-4">
                  <service.icon className="w-6 h-6 text-blue-700 dark:text-blue-300" />
                </div>
                <h3 className="text-xl font-bold mb-3 dark:text-white" style={{ fontFamily: "var(--font-manrope), sans-serif" }}>
                  {service.title}
                </h3>
                <ExpandableText
                  text={service.description}
                  lines={3}
                  className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed"
                  style={{ fontFamily: "var(--font-manrope), sans-serif" }}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
