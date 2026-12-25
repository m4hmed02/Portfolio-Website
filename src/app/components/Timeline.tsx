"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Briefcase, GraduationCap, Award, ChevronDown, ChevronUp } from "lucide-react";
import { ExpandableText } from "./ExpandableText";

type JourneyType = "education" | "experience" | "achievement";

interface JourneyItem {
  _id: string;
  type: JourneyType;
  title: string;
  organization: string;
  period: string;
  description: string;
  order: number;
}

const TYPE_ICONS = {
  education: GraduationCap,
  experience: Briefcase,
  achievement: Award,
};

// Fallback static data in case API is unavailable
const FALLBACK_DATA: JourneyItem[] = [
  {
    _id: "static-1",
    type: "education",
    title: "Bachelor's in Computer Science",
    organization: "Air University",
    period: "2023 - 2027",
    description: "Graduated with honors, specialized in web technologies and software engineering.",
    order: 0,
  },
];

export function Timeline() {
  const [timeline, setTimeline] = useState<JourneyItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const fetchJourney = async () => {
      try {
        const res = await fetch("/api/journey");
        if (res.ok) {
          const data: JourneyItem[] = await res.json();
          setTimeline(data.length > 0 ? data : FALLBACK_DATA);
        } else {
          setTimeline(FALLBACK_DATA);
        }
      } catch {
        setTimeline(FALLBACK_DATA);
      } finally {
        setLoading(false);
      }
    };
    fetchJourney();
  }, []);

  const visibleTimeline = showAll ? timeline : timeline.slice(0, 2);

  return (
    <section id="timeline" className="py-20 bg-stone-50 dark:bg-[#111827]">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 dark:text-white" style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}>
            My Journey
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 text-center mb-16" style={{ fontFamily: "var(--font-manrope), sans-serif" }}>
            Experience, education, and key milestones
          </p>

          {loading ? (
            <div className="flex justify-center py-16">
              <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : (
            <>
              <div id="journey-list" className="relative">
                {/* Timeline vertical line */}
                <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-300 dark:bg-gray-700" />

                {visibleTimeline.map((item, index) => {
                  const Icon = TYPE_ICONS[item.type] ?? GraduationCap;
                  return (
                    <motion.div
                      key={item._id}
                      initial={{ opacity: 0, x: -50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: index * 0.15 }}
                      className="relative mb-12 ml-16"
                    >
                      {/* Icon bubble */}
                      <div className="absolute -left-20 top-0 w-16 h-16 bg-gray-900 dark:bg-white rounded-2xl flex items-center justify-center shadow-lg">
                        <Icon className="w-8 h-8 text-white dark:text-gray-900" />
                      </div>

                      {/* Content card */}
                      <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                        <div className="flex flex-wrap items-center gap-2 mb-3">
                          <span className="inline-block px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-xs font-semibold" style={{ fontFamily: "var(--font-manrope), sans-serif" }}>
                            {item.period}
                          </span>
                          <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
                            {item.type}
                          </span>
                        </div>
                        <h3 className="text-xl font-bold mb-1 dark:text-white" style={{ fontFamily: "var(--font-manrope), sans-serif" }}>
                          {item.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 font-medium mb-3" style={{ fontFamily: "var(--font-manrope), sans-serif" }}>
                          {item.organization}
                        </p>
                        <ExpandableText
                          text={item.description}
                          lines={4}
                          className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed"
                          style={{ fontFamily: "var(--font-manrope), sans-serif" }}
                        />
                      </div>
                    </motion.div>
                  );
                })}
              </div>
              {timeline.length > 2 && (
                <div className="mt-2 flex justify-center">
                  <button
                    type="button"
                    aria-expanded={showAll}
                    aria-controls="journey-list"
                    onClick={() => setShowAll((current) => !current)}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#426b91] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#355875] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#426b91] dark:focus-visible:outline-blue-300"
                  >
                    {showAll ? "See Less" : "See More"}
                    {showAll ? (
                      <ChevronUp aria-hidden="true" className="h-4 w-4" />
                    ) : (
                      <ChevronDown aria-hidden="true" className="h-4 w-4" />
                    )}
                  </button>
                </div>
              )}
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
}
