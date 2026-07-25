"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { formatGoogleDriveUrl } from "@/lib/gdrive";

interface Skill {
  _id: string;
  name: string;
  category: string;
  proficiency: number;
  iconName?: string;
  iconUrl?: string;
}

// Color palette that cycles across all pills
const PILL_COLORS = [
  "bg-blue-500",
  "bg-green-500",
  "bg-purple-600",
  "bg-gray-700",
  "bg-cyan-500",
  "bg-black",
  "bg-teal-500",
  "bg-yellow-500",
  "bg-indigo-500",
  "bg-orange-500",
  "bg-pink-500",
  "bg-emerald-500",
  "bg-rose-500",
  "bg-violet-600",
  "bg-amber-500",
  "bg-sky-500",
];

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

export function SkillsSection() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  const [useFallback, setUseFallback] = useState(false);

  useEffect(() => {
    fetch("/api/skills")
      .then((res) => {
        if (!res.ok) throw new Error("Failed");
        return res.json();
      })
      .then((data: Skill[]) => {
        setSkills(data);
        setLoading(false);
        if (data.length === 0) setUseFallback(true);
      })
      .catch(() => {
        setUseFallback(true);
        setLoading(false);
      });
  }, []);

  const pillNames: string[] =
    useFallback || skills.length === 0
      ? FALLBACK_SKILLS
      : skills.map((s) => s.name);

  // Skills with iconUrl (only from DB)
  const skillMap = Object.fromEntries(skills.map((s) => [s.name, s]));

  return (
    <section id="skills" className="py-20 bg-white dark:bg-gray-900">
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
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Technologies &amp; Tools
          </h2>
          <p
            className="text-lg text-gray-600 dark:text-gray-400 text-center mb-12"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            My technical toolkit for building modern web applications
          </p>

          {loading && (
            <div className="flex justify-center py-10">
              <div className="w-8 h-8 border-4 border-gray-300 dark:border-gray-600 border-t-blue-500 rounded-full animate-spin" />
            </div>
          )}

          {!loading && (
            <div className="flex flex-wrap justify-center gap-3">
              {pillNames.map((name, index) => {
                const color = PILL_COLORS[index % PILL_COLORS.length];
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
                    whileHover={{ scale: 1.12, y: -4 }}
                  >
                    <div
                      className={`${color} flex items-center gap-2 px-6 py-3 rounded-full text-white shadow-md hover:shadow-lg transition-shadow duration-300`}
                    >
                      {iconUrl && (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={iconUrl}
                          alt={name}
                          className="w-5 h-5 object-contain rounded"
                        />
                      )}
                      <span
                        style={{
                          fontFamily: "'Inter', sans-serif",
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
          )}
        </motion.div>
      </div>
    </section>
  );
}
