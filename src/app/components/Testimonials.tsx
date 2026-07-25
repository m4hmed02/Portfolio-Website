"use client";

import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";
import { useState, useEffect } from "react";

interface Testimonial {
  _id: string;
  clientName: string;
  clientRole: string;
  clientAvatarUrl?: string;
  projectName: string;
  platform: string;
  rating: number;
  review: string;
}

export function Testimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/testimonials")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setTestimonials(data);
      })
      .finally(() => setLoading(false));
  }, []);

  const nextTestimonial = () =>
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  const prevTestimonial = () =>
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  if (loading) {
    return (
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-6 text-center text-gray-400">
          Loading testimonials...
        </div>
      </section>
    );
  }

  if (testimonials.length === 0) return null;

  const t = testimonials[activeIndex];

  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <h2
            className="text-4xl md:text-5xl font-bold text-center mb-4 dark:text-white"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Client Testimonials
          </h2>
          <p
            className="text-lg text-gray-600 dark:text-gray-400 text-center mb-12"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            What clients say about working with me
          </p>

          <div className="relative">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-800 dark:to-gray-700 p-8 md:p-12 rounded-3xl shadow-xl"
            >
              <Quote className="w-12 h-12 text-gray-300 dark:text-gray-600 mb-6" />

              <p
                className="text-lg md:text-xl text-gray-700 dark:text-gray-300 mb-8 leading-relaxed italic"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                "{t.review}"
              </p>

              {/* Project + Platform badges */}
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="text-xs font-semibold px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full">
                  {t.projectName}
                </span>
                <span className="text-xs font-semibold px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full">
                  {t.platform}
                </span>
              </div>

              <div className="flex items-center gap-4">
                {t.clientAvatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={t.clientAvatarUrl}
                    alt={t.clientName}
                    className="w-16 h-16 rounded-full object-cover border-4 border-white dark:border-gray-600 shadow-lg"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white font-bold text-xl border-4 border-white dark:border-gray-600 shadow-lg">
                    {t.clientName.charAt(0).toUpperCase()}
                  </div>
                )}
                <div className="flex-1">
                  <h4
                    className="font-bold text-lg dark:text-white"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {t.clientName}
                  </h4>
                  <p
                    className="text-gray-600 dark:text-gray-400 text-sm"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {t.clientRole}
                  </p>
                </div>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < t.rating
                          ? "fill-yellow-400 text-yellow-400"
                          : "fill-gray-200 text-gray-200 dark:fill-gray-700 dark:text-gray-700"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Navigation */}
            <div className="flex justify-center items-center gap-4 mt-8">
              <button
                onClick={prevTestimonial}
                className="w-12 h-12 rounded-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 flex items-center justify-center hover:scale-110 transition-transform duration-300"
                aria-label="Previous testimonial"
              >
                ←
              </button>

              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === activeIndex
                        ? "bg-gray-900 dark:bg-white w-8"
                        : "bg-gray-300 dark:bg-gray-600 w-2"
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={nextTestimonial}
                className="w-12 h-12 rounded-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 flex items-center justify-center hover:scale-110 transition-transform duration-300"
                aria-label="Next testimonial"
              >
                →
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
