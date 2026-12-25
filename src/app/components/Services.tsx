"use client";

import { motion } from "motion/react";
import { Globe, LayoutDashboard, Smartphone } from "lucide-react";
import { ExpandableText } from "./ExpandableText";

export function Services() {
  const services = [
    {
      icon: Globe,
      title: "Business Websites & Online Stores",
      description: "A polished website or online shop that explains what you offer, builds trust, and gives customers an easy way to contact you or buy.",
    },
    {
      icon: Smartphone,
      title: "Mobile Apps",
      description: "A mobile or web app for bookings, orders, customer accounts, or tools your team needs to work more smoothly.",
    },
    {
      icon: LayoutDashboard,
      title: "Custom Business Software",
      description: "A tailored system for managing everyday operations like inventory, appointments, orders, or reporting—so your team spends less time on manual work.",
    },
  ];

  return (
    <section id="services" className="py-20 bg-stone-50 dark:bg-[#111827]">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 dark:text-white mb-4" style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}>
            What I Can Build for Your Business
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 text-center mb-12 max-w-2xl mx-auto" style={{ fontFamily: "var(--font-manrope), sans-serif" }}>
            Start with your business challenge. Get a clear plan, honest answers, and a tailored solution built with you from the first conversation to launch.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group p-6 bg-white dark:bg-[#192231] border border-stone-200 dark:border-gray-700 rounded-2xl hover:border-blue-300 dark:hover:border-blue-800 transition-colors duration-200"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-950/60 flex items-center justify-center mb-4">
                  <service.icon className="w-6 h-6 text-blue-700 dark:text-blue-300" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white" style={{ fontFamily: "var(--font-manrope), sans-serif" }}>
                  {service.title}
                </h3>
                <ExpandableText
                  text={service.description}
                  lines={4}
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
