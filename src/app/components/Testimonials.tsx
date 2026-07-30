"use client";

import { motion, AnimatePresence } from "motion/react";
import { Star, Quote, ChevronLeft, ChevronRight, MessageSquareQuote, Send, Loader2 } from "lucide-react";
import { useState, useEffect, useCallback } from "react";
import { toast } from "sonner";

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

export function Testimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [isAutoplay, setIsAutoplay] = useState(true);

  // Form State
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);

  useEffect(() => {
    fetchTestimonials();
  }, []);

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
      })
      .finally(() => setLoading(false));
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
    setActiveIndex((prev) => (prev + 1) % list.length);
  }, [list.length]);

  const prevTestimonial = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + list.length) % list.length);
  }, [list.length]);

  useEffect(() => {
    if (!isAutoplay || list.length <= 1) return;
    const timer = setInterval(() => {
      nextTestimonial();
    }, 5000);
    return () => clearInterval(timer);
  }, [isAutoplay, list.length, nextTestimonial]);

  if (loading) {
    return (
      <section id="testimonials" className="py-20 bg-gray-50 dark:bg-gray-900/50">
        <div className="container mx-auto px-6 text-center text-gray-400">
          <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          Loading testimonials...
        </div>
      </section>
    );
  }

  const current = list[activeIndex] || list[0];

  return (
    <section id="testimonials" className="py-24 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900/50 dark:to-gray-900 transition-colors duration-300 relative overflow-hidden">
      {/* Subtle Background Glows */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-blue-500/10 dark:bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-purple-500/10 dark:bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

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
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800/50 mb-4">
              <MessageSquareQuote className="w-3.5 h-3.5" />
              Client Feedback
            </span>
            <h2
              className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Testimonials
            </h2>
            <p
              className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              What clients and project partners say about working with me.
            </p>
            <div className="mt-8">
              <button
                onClick={() => setIsFormOpen(!isFormOpen)}
                className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-full font-medium transition-all shadow-lg hover:shadow-indigo-500/25 shrink-0 cursor-pointer"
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
                <div className="bg-white dark:bg-gray-800/80 p-8 rounded-3xl border border-gray-100 dark:border-gray-700/60 shadow-xl max-w-2xl mx-auto backdrop-blur-xl">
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
                        className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all dark:text-white"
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
                        className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all resize-none dark:text-white"
                        required
                      />
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl font-medium transition-all shadow-md disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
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
            <div className="min-h-[320px] flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, y: 20, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.98 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="w-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl p-8 md:p-12 rounded-3xl border border-gray-100 dark:border-gray-700/60 shadow-2xl shadow-gray-200/50 dark:shadow-none relative"
                >
                  <Quote className="w-12 h-12 text-indigo-500/20 dark:text-indigo-400/20 absolute top-8 right-8" />

                  {/* Rating */}
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${
                          i < current.rating
                            ? "fill-amber-400 text-amber-400"
                            : "fill-gray-200 text-gray-200 dark:fill-gray-700 dark:text-gray-700"
                        }`}
                      />
                    ))}
                  </div>

                  {/* Review text */}
                  <p
                    className="text-lg md:text-xl text-gray-700 dark:text-gray-200 mb-8 leading-relaxed italic"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    "{current.review}"
                  </p>

                  {/* Project & Platform Tags */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    <span className="text-xs font-semibold px-3 py-1 bg-indigo-50 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-300 rounded-full border border-indigo-100 dark:border-indigo-800/40">
                      {current.projectName}
                    </span>
                    <span className="text-xs font-semibold px-3 py-1 bg-purple-50 dark:bg-purple-900/40 text-purple-600 dark:text-purple-300 rounded-full border border-purple-100 dark:border-purple-800/40">
                      {current.platform}
                    </span>
                  </div>

                  {/* Author info */}
                  <div className="flex items-center gap-4 border-t border-gray-100 dark:border-gray-700/60 pt-6">
                    {current.clientAvatarUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={current.clientAvatarUrl}
                        alt={current.clientName}
                        className="w-14 h-14 rounded-full object-cover border-2 border-indigo-500/30 shadow-md"
                      />
                    ) : (
                      <div className="w-14 h-14 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl shadow-md">
                        {current.clientName.charAt(0).toUpperCase()}
                      </div>
                    )}
                    <div>
                      <h3
                        className="font-bold text-lg text-gray-900 dark:text-white"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        {current.clientName}
                      </h3>
                      <p
                        className="text-gray-500 dark:text-gray-400 text-sm"
                        style={{ fontFamily: "'Inter', sans-serif" }}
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
                    onClick={() => setActiveIndex(index)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      index === activeIndex
                        ? "bg-indigo-600 dark:bg-indigo-400 w-8"
                        : "bg-gray-300 dark:bg-gray-700 hover:bg-gray-400 dark:hover:bg-gray-600 w-2.5"
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>

              <div className="flex gap-3">
                <button
                  onClick={prevTestimonial}
                  className="w-11 h-11 rounded-full bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-gray-700 flex items-center justify-center hover:bg-indigo-600 hover:text-white hover:border-indigo-600 dark:hover:bg-indigo-600 dark:hover:text-white transition-all duration-300 shadow-md hover:scale-105 cursor-pointer"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextTestimonial}
                  className="w-11 h-11 rounded-full bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-gray-700 flex items-center justify-center hover:bg-indigo-600 hover:text-white hover:border-indigo-600 dark:hover:bg-indigo-600 dark:hover:text-white transition-all duration-300 shadow-md hover:scale-105 cursor-pointer"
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

