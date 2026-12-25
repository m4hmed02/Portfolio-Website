"use client";

import { motion } from "motion/react";
import { ClipboardCheck, Code2, MessageCircle, Rocket } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Understand your goals",
    description:
      "We clarify the challenge, who the product serves, and what success should look like.",
    icon: MessageCircle,
  },
  {
    number: "02",
    title: "Plan the right solution",
    description:
      "I outline a practical scope, milestones, and timeline before development begins.",
    icon: ClipboardCheck,
  },
  {
    number: "03",
    title: "Build and refine",
    description:
      "You get progress updates and chances to share feedback as the product takes shape.",
    icon: Code2,
  },
  {
    number: "04",
    title: "Deliver your solution",
    description:
      "I test and launch your product, then walk you through how to use it.",
    icon: Rocket,
  },
];

export function HowIWork() {
  return (
    <section
      id="how-i-work"
      aria-labelledby="how-i-work-title"
      className="scroll-mt-24 bg-white py-20 transition-colors dark:bg-[#111827]"
    >
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-6xl"
        >
          <div className="mb-12 text-center">
            <h2
              id="how-i-work-title"
              className="mb-4 text-4xl font-bold tracking-tight text-gray-900 dark:text-white md:text-5xl"
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
            >
              How I Work
            </h2>
            <p
              className="mx-auto max-w-2xl text-lg text-gray-600 dark:text-gray-400"
              style={{ fontFamily: "var(--font-manrope), sans-serif" }}
            >
              A clear, collaborative process that turns your business goals into a
              solution you can put to work.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.article
                  key={step.number}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="rounded-3xl border border-stone-200 bg-stone-50 p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#9ab0c7] hover:shadow-lg dark:border-gray-700 dark:bg-[#192231] dark:hover:border-[#426b91]"
                >
                  <div className="mb-6 flex items-center justify-between">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-[#426b91] dark:bg-blue-950/50 dark:text-[#9ab0c7]">
                      <Icon aria-hidden="true" className="h-6 w-6" />
                    </span>
                    <span className="text-sm font-bold tracking-widest text-[#9ab0c7] dark:text-gray-500">
                      {step.number}
                    </span>
                  </div>
                  <h3
                    className="mb-3 text-xl font-bold text-gray-900 dark:text-white"
                    style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                  >
                    {step.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-gray-600 dark:text-gray-300"
                    style={{ fontFamily: "var(--font-manrope), sans-serif" }}
                  >
                    {step.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
