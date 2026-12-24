"use client";

import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import { Star, Quote, ChevronLeft, ChevronRight, Send, Loader2 } from "lucide-react";
import { useState, useEffect, useCallback } from "react";
import { toast } from "sonner";
import type { TestimonialData } from "@/lib/portfolio-data";
import { ExpandableText } from "./ExpandableText";

interface Testimonial {
  _id?: string;
  clientName: string;
  clientRole: string;
  clientAvatarUrl?: string;
  projectName: string;
  platform: string;
  rating: number;
  review: string;
  featured?: boolean;
}

const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    _id: "default-1",
    clientName: "Alex Rivera",
    clientRole: "Founder & CEO at TechStart",
    clientAvatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    projectName: "Full Stack SaaS Platform",
    platform: "Upwork",
    rating: 5,
    review:
      "Ahmed delivered an exceptional full-stack web application ahead of deadline. His clean architecture, speed, and eye for detail in UI/UX transformed our product. Highly recommended!",
    featured: true,
  },
  {
    _id: "default-2",
    clientName: "Sophia Chen",
    clientRole: "Product Manager at Ecomify",
    clientAvatarUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
    projectName: "E-Commerce Dashboard",
    platform: "Direct",
    rating: 5,
    review:
      "Working with Ahmed was a seamless experience. He understood our complex requirements immediately and delivered a fast, responsive, and beautifully designed application.",
    featured: true,
  },
  {
    _id: "default-3",
    clientName: "Marcus Vance",
    clientRole: "CTO at CloudScale",
    clientAvatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    projectName: "REST API & Microservices",
    platform: "Fiverr",
    rating: 5,
    review:
      "Brilliant problem solver! Ahmed optimized our backend services and database queries, boosting our platform performance by over 40%. Fantastic developer.",
    featured: true,
  },
];

const testimonialSlideVariants = {
  enter: (direction: number) => ({ opacity: 0, x: direction > 0 ? 28 : -28 }),
  center: { opacity: 1, x: 0 },
  exit: (direction: number) => ({ opacity: 0, x: direction > 0 ? -28 : 28 }),
};

export function Testimonials({
  initialTestimonials = [],
}: {
  initialTestimonials?: TestimonialData[];
}) {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(
    initialTestimonials.length > 0 ? initialTestimonials : DEFAULT_TESTIMONIALS
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState(1);
  const [isAutoplay, setIsAutoplay] = useState(true);

  // Form State
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);

  const fetchTestimonials = () => {
    fetch("/api/testimonials")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setTestimonials(data);
        } else {
          setTestimonials(DEFAULT_TESTIMONIALS);
        }
      })
      .catch(() => {
        setTestimonials(DEFAULT_TESTIMONIALS);
      });
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) {
      toast.error("Name and comment are required");
      return;
    }

    try {
      setSubmitting(true);
      const res = await fetch("/api/testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ clientName: name, review: comment, rating }),
      });

      if (res.ok) {
        toast.success("Thank you for your review!");
        setName("");
        setComment("");
        setRating(5);
        setIsFormOpen(false);
        fetchTestimonials(); // Refresh
      } else {
        const errorData = await res.json();
        toast.error(errorData.error || "Failed to submit review");
      }
    } catch (error) {
      toast.error("An error occurred. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const list = testimonials.length > 0 ? testimonials : DEFAULT_TESTIMONIALS;

  const nextTestimonial = useCallback(() => {
    setSlideDirection(1);
    setActiveIndex((prev) => (prev + 1) % list.length);
  }, [list.length]);

  const prevTestimonial = useCallback(() => {
    setSlideDirection(-1);
    setActiveIndex((prev) => (prev - 1 + list.length) % list.length);
  }, [list.length]);

  useEffect(() => {
    if (!isAutoplay || list.length <= 1) return;
    const timer = setInterval(() => {
      nextTestimonial();
    }, 5000);
    return () => clearInterval(timer);
  }, [activeIndex, isAutoplay, list.length, nextTestimonial]);

  const current = list[activeIndex] || list[0];

  return (
    <section id="testimonials" className="py-20 md:py-24 bg-stone-50 dark:bg-[#111827] transition-colors duration-300">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          {/* Header */}
          <div className="text-center mb-10">
            <h2
              className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight"
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
            >
              Testimonials
            </h2>
            <p
              className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
              style={{ fontFamily: "var(--font-manrope), sans-serif" }}
            >
              What clients and project partners say about working with me.
            </p>
            <div className="mt-8">
              <button
                onClick={() => setIsFormOpen(!isFormOpen)}
                className="inline-flex items-center gap-2 bg-[#426b91] hover:bg-[#355875] text-white px-6 py-2.5 rounded-xl font-medium transition-colors duration-200 shrink-0 cursor-pointer"
              >
                {isFormOpen ? "Cancel Review" : "Leave a Review"}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {isFormOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden mb-16"
              >
                <div className="bg-stone-50 dark:bg-[#192231] p-8 rounded-2xl border border-stone-200 dark:border-gray-700 max-w-2xl mx-auto">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">Share Your Experience</h3>
                  <form onSubmit={handleSubmitReview} className="space-y-6 text-left">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Rating</label>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setRating(star)}
                            onMouseEnter={() => setHoverRating(star)}
                            onMouseLeave={() => setHoverRating(0)}
                            className="focus:outline-none transition-transform hover:scale-110 cursor-pointer"
                          >
                            <Star
                              className={`w-8 h-8 ${
                                star <= (hoverRating || rating)
                                  ? "fill-amber-400 text-amber-400"
                                  : "fill-gray-200 text-gray-200 dark:fill-gray-700 dark:text-gray-600"
                              } transition-colors`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Name</label>
                      <input
                        type="text"
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#111827] border border-stone-300 dark:border-gray-700 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-colors dark:text-white"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="comment" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Review</label>
                      <textarea
                        id="comment"
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="Your thoughts..."
                        rows={4}
                        className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#111827] border border-stone-300 dark:border-gray-700 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-colors resize-none dark:text-white"
                        required
                      />
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="flex items-center gap-2 bg-[#426b91] hover:bg-[#355875] text-white px-8 py-3 rounded-xl font-medium transition-colors duration-200 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            Submitting...
                          </>
                        ) : (
                          <>
                            <Send className="w-5 h-5" />
                            Submit
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Testimonial Card Slider */}
          <div 
            className="relative"
            onMouseEnter={() => setIsAutoplay(false)}
            onMouseLeave={() => setIsAutoplay(true)}
          >
            <div className="min-h-[520px] sm:min-h-[420px] flex items-center justify-center">
              <AnimatePresence mode="wait" initial={false} custom={slideDirection}>
                <motion.div
                  key={activeIndex}
                  custom={slideDirection}
                  variants={testimonialSlideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.28, ease: "easeOut" }}
                  className="w-full min-h-[520px] sm:min-h-[420px] flex flex-col overflow-hidden bg-white dark:bg-[#192231] p-6 sm:p-8 md:p-12 rounded-3xl border border-stone-200 dark:border-gray-700 shadow-[0_20px_60px_-30px_rgba(15,23,42,0.28)] relative"
                >
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#426b91] via-blue-400 to-[#9ab0c7]" />
                <div className="absolute top-6 right-6 md:top-8 md:right-8 w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-blue-50 dark:bg-blue-950/50 flex items-center justify-center">
                  <Quote aria-hidden="true" className="w-6 h-6 md:w-7 md:h-7 text-[#426b91] dark:text-[#9ab0c7]" />
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-6" role="img" aria-label={`${current.rating} out of 5 stars`}>
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="inline-flex">
                      <Star
                        aria-hidden="true"
                        className={`w-5 h-5 ${
                          i < current.rating
                            ? "fill-amber-400 text-amber-400"
                            : "fill-stone-200 text-stone-300 dark:fill-gray-700 dark:text-gray-600"
                        }`}
                      />
                    </span>
                  ))}
                  <span className="ml-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
                    {current.rating.toFixed(1)}
                  </span>
                </div>

                {/* Review text */}
                <ExpandableText
                  text={current.review}
                  lines={5}
                  containerClassName="flex-1 mb-8"
                  expandedClassName="max-h-44 overflow-y-auto"
                  className="text-lg md:text-xl text-gray-800 dark:text-gray-100 leading-relaxed font-medium"
                  style={{ fontFamily: "var(--font-manrope), sans-serif" }}
                />

                {/* Project & Platform Tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  <span className="text-xs font-semibold px-3 py-1.5 bg-blue-50 dark:bg-blue-950/40 text-[#355875] dark:text-blue-200 rounded-full border border-blue-100 dark:border-blue-900">
                    {current.projectName}
                  </span>
                  <span className="text-xs font-semibold px-3 py-1.5 bg-stone-100 dark:bg-[#202d3f] text-gray-700 dark:text-gray-300 rounded-full border border-stone-200 dark:border-gray-700">
                    {current.platform}
                  </span>
                </div>

                {/* Author info */}
                <div className="flex items-center gap-4 border-t border-stone-200 dark:border-gray-700 pt-5">
                  {current.clientAvatarUrl ? (
                    <Image
                      src={current.clientAvatarUrl}
                      alt={current.clientName}
                      width={56}
                      height={56}
                      sizes="56px"
                      loading="lazy"
                      unoptimized
                      className="w-14 h-14 rounded-full object-cover ring-2 ring-blue-100 dark:ring-blue-900"
                    />
                  ) : (
                    <div className="w-14 h-14 rounded-full bg-blue-800 flex items-center justify-center text-white font-bold text-xl">
                      {current.clientName.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <div>
                    <h3
                      className="font-bold text-lg text-gray-900 dark:text-white"
                      style={{ fontFamily: "var(--font-manrope), sans-serif" }}
                    >
                      {current.clientName}
                    </h3>
                    <p
                      className="text-gray-500 dark:text-gray-400 text-sm"
                      style={{ fontFamily: "var(--font-manrope), sans-serif" }}
                    >
                      {current.clientRole}
                    </p>
                  </div>
                </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Controls */}
            <div className="flex justify-between items-center mt-8">
              <div className="flex gap-2">
                {list.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setSlideDirection(index >= activeIndex ? 1 : -1);
                      setActiveIndex(index);
                    }}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      index === activeIndex
                        ? "bg-[#426b91] dark:bg-[#9ab0c7] w-8"
                        : "bg-gray-300 dark:bg-gray-700 hover:bg-[#9ab0c7] dark:hover:bg-[#426b91] w-2.5"
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>

              <div className="flex gap-3">
                <button
                  onClick={prevTestimonial}
                  className="w-11 h-11 rounded-full bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-gray-700 flex items-center justify-center hover:bg-[#426b91] hover:text-white hover:border-[#426b91] dark:hover:bg-[#426b91] dark:hover:text-white transition-all duration-300 shadow-md hover:scale-105 cursor-pointer"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextTestimonial}
                  className="w-11 h-11 rounded-full bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-gray-700 flex items-center justify-center hover:bg-[#426b91] hover:text-white hover:border-[#426b91] dark:hover:bg-[#426b91] dark:hover:text-white transition-all duration-300 shadow-md hover:scale-105 cursor-pointer"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

