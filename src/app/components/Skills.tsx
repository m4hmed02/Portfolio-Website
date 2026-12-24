"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { formatGoogleDriveUrl } from "@/lib/gdrive";
import type { SkillData } from "@/lib/portfolio-data";

interface Skill {
  _id: string;
  name: string;
  category: string;
  proficiency: number;
  iconName?: string;
  iconUrl?: string;
}

const FALLBACK_SKILLS = [
  "React.js",
  "Node.js",
  "MongoDB",
  "Express.js",
  "TypeScript",
  "Next.js",
  "Tailwind CSS",
  "JavaScript",
  "PostgreSQL",
  "JWT",
  "Bcrypt",
  "RESTful APIs",
  "React Native",
  "Expo",
  "Firebase",
  "Git & GitHub",
];

export function SkillsSection({
  initialSkills = [],
}: {
  initialSkills?: SkillData[];
}) {
  const skills = initialSkills;
  const pillNames =
    skills.length === 0 ? FALLBACK_SKILLS : skills.map((skill) => skill.name);

  // Skills with iconUrl (only from DB)
  const skillMap = Object.fromEntries(skills.map((s) => [s.name, s]));

  return (
    <section id="skills" className="py-20 bg-white dark:bg-[#111827]">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto"
        >
          <h2
            className="text-4xl md:text-5xl font-bold text-center mb-4 dark:text-white"
            style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
          >
            Technologies &amp; Tools
          </h2>
          <p
            className="text-lg text-gray-600 dark:text-gray-400 text-center mb-12"
            style={{ fontFamily: "var(--font-manrope), sans-serif" }}
          >
            My technical toolkit for building modern web applications
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            {pillNames.map((name, index) => {
              const skillData = skillMap[name];
              const iconUrl = skillData?.iconUrl
                ? formatGoogleDriveUrl(skillData.iconUrl)
                : null;

              return (
                <motion.div
                  key={name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: index * 0.04 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div
                    className="bg-stone-100 dark:bg-[#192231] border border-stone-200 dark:border-gray-700 flex items-center gap-2 px-5 py-2.5 rounded-xl text-gray-800 dark:text-gray-200 transition-colors duration-200"
                  >
                    {iconUrl && (
                      <Image
                        src={iconUrl}
                        alt={name}
                        width={20}
                        height={20}
                        sizes="20px"
                        loading="lazy"
                        unoptimized
                        className="w-5 h-5 object-contain rounded"
                      />
                    )}
                    <span
                      style={{
                        fontFamily: "var(--font-manrope), sans-serif",
                        fontWeight: 600,
                      }}
                    >
                      {name}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
