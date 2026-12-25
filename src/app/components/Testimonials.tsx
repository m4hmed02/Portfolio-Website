"use client";

import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import { Star, Quote, ChevronLeft, ChevronRight, Send, Loader2 } from "lucide-react";
import { useState, useEffect, useCallback } from "react";
import { toast } from "sonner";
import type { TestimonialData } from "@/lib/portfolio-data";
import { REVIEW_PROJECT_TYPES } from "@/lib/testimonial-types";
import { ExpandableText } from "./ExpandableText";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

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
  const [reviewType, setReviewType] = useState("");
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
        body: JSON.stringify({
          clientName: name,
          review: comment,
          rating,
          reviewType,
        }),
      });

      if (res.ok) {
        toast.success("Thank you for your review!");
        setName("");
        setComment("");
        setReviewType("");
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
          </div>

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
                  moreBelow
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

                <div className="flex-1" aria-hidden="true" />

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

          <div className="mt-8 text-center">
            <button
              type="button"
              aria-expanded={isFormOpen}
              aria-controls="review-form"
              onClick={() => setIsFormOpen((open) => !open)}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#426b91] px-6 py-3 font-semibold text-white shadow-md shadow-blue-900/10 transition-all hover:-translate-y-0.5 hover:bg-[#355875] hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#426b91]"
            >
              {isFormOpen ? "Close review form" : "Leave a Review"}
            </button>
          </div>

          <AnimatePresence>
            {isFormOpen && (
              <motion.div
                id="review-form"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="relative mx-auto mt-8 max-w-2xl overflow-hidden rounded-3xl border border-[#9ab0c7]/50 bg-white p-5 shadow-xl shadow-blue-900/5 sm:p-8 dark:border-gray-700 dark:bg-[#192231]">
                  <div className="mb-7 text-center sm:text-left">
                    <h3
                      className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white"
                      style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                    >
                      Share your experience
                    </h3>
                    <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                      Tell visitors what we worked on and how the experience went.
                    </p>
                  </div>

                  <form onSubmit={handleSubmitReview} className="space-y-5 text-left">
                    <div className="rounded-2xl border border-stone-200 bg-stone-50 p-4 dark:border-gray-700 dark:bg-[#111827]">
                      <div className="mb-3 flex items-center justify-between gap-3">
                        <label className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                          Your rating
                        </label>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {rating} out of 5
                        </span>
                      </div>
                      <div className="flex gap-1" role="group" aria-label="Choose a rating">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            aria-label={`${star} star${star === 1 ? "" : "s"}`}
                            aria-pressed={rating === star}
                            onClick={() => setRating(star)}
                            onMouseEnter={() => setHoverRating(star)}
                            onMouseLeave={() => setHoverRating(0)}
                            className="rounded-md p-1 transition-transform hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#426b91]"
                          >
                            <Star
                              className={`h-7 w-7 sm:h-8 sm:w-8 ${
                                star <= (hoverRating || rating)
                                  ? "fill-amber-400 text-amber-400"
                                  : "fill-gray-200 text-gray-200 dark:fill-gray-700 dark:text-gray-600"
                              } transition-colors`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="name" className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                          Your name
                        </label>
                        <input
                          type="text"
                          id="name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="John Doe"
                          autoComplete="name"
                          className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-gray-900 outline-none transition-colors placeholder:text-gray-400 focus:border-[#426b91] focus:ring-2 focus:ring-[#426b91]/20 dark:border-gray-700 dark:bg-[#111827] dark:text-white"
                          required
                        />
                      </div>

                      <div>
                        <label htmlFor="reviewType" className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                          What was the project for?
                        </label>
                        <Select
                          name="reviewType"
                          value={reviewType}
                          onValueChange={setReviewType}
                          required
                        >
                          <SelectTrigger
                            id="reviewType"
                            className="h-12 data-[size=default]:h-12 rounded-xl border-stone-200 bg-stone-50 px-4 text-gray-900 shadow-sm transition-all focus-visible:border-[#426b91] focus-visible:ring-4 focus-visible:ring-[#426b91]/10 dark:border-gray-700 dark:bg-[#111827] dark:text-white"
                            style={{ fontFamily: "var(--font-manrope), sans-serif" }}
                          >
                            <SelectValue placeholder="Select a project type" />
                          </SelectTrigger>
                          <SelectContent
                            position="popper"
                            align="start"
                            sideOffset={8}
                            className="w-[var(--radix-select-trigger-width)] min-w-[var(--radix-select-trigger-width)] rounded-2xl border border-stone-200 bg-white p-1.5 text-gray-900 shadow-xl shadow-slate-900/15 dark:border-gray-700 dark:bg-[#192231] dark:text-white dark:shadow-black/40"
                          >
                            {REVIEW_PROJECT_TYPES.map((type) => (
                              <SelectItem
                                key={type}
                                value={type}
                                className="cursor-pointer rounded-xl px-3 py-2.5 text-sm text-gray-700 focus:bg-blue-50 focus:text-[#355875] dark:text-gray-200 dark:focus:bg-[#202d3f] dark:focus:text-white"
                              >
                                {type}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="comment" className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                        Your review
                      </label>
                      <textarea
                        id="comment"
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="What did you value about working together?"
                        rows={4}
                        className="w-full resize-y rounded-xl border border-stone-300 bg-white px-4 py-3 text-gray-900 outline-none transition-colors placeholder:text-gray-400 focus:border-[#426b91] focus:ring-2 focus:ring-[#426b91]/20 dark:border-gray-700 dark:bg-[#111827] dark:text-white"
                        required
                      />
                    </div>

                    <div className="flex justify-end pt-1">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#426b91] px-6 py-3 font-semibold text-white shadow-md shadow-blue-900/10 transition-colors hover:bg-[#355875] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="h-5 w-5 animate-spin" />
                            Submitting...
                          </>
                        ) : (
                          <>
                            <Send className="h-5 w-5" />
                            Submit review
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

