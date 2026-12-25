"use client";

import { motion } from "motion/react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import { useState } from "react";
import { CONTACT_REASONS } from "@/lib/contact-reasons";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    reason: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to send message.");

      setStatus("success");
      setFormData({ name: "", email: "", reason: "", message: "" });
    } catch (err: any) {
      setStatus("error");
      setErrorMsg(err.message);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    if (status !== "idle") setStatus("idle");
  };

  return (
    <section id="contact" className="scroll-mt-16 pt-6 pb-12 md:py-10 lg:py-8 bg-stone-50 dark:bg-[#111827]">
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto"
        >
          <h2 className="text-[2rem] sm:text-4xl md:text-5xl font-bold text-center text-gray-900 dark:text-white mb-3 md:mb-4 text-balance" style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}>
            Ready to bring your idea to life?
          </h2>
          <p className="text-base md:text-lg text-center text-gray-600 dark:text-gray-400 mb-7 md:mb-8 max-w-2xl mx-auto" style={{ fontFamily: "var(--font-manrope), sans-serif" }}>
            Tell me what you&apos;re working toward, and let&apos;s plan a solution that fits.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="max-w-3xl mx-auto"
          >
              <form onSubmit={handleSubmit} className="space-y-4 rounded-3xl border border-stone-200 dark:border-gray-700 bg-white dark:bg-[#192231] p-5 sm:p-7 md:p-8 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.3)]">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2" style={{ fontFamily: "var(--font-manrope), sans-serif" }}>
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      autoComplete="name"
                      required
                      className="w-full h-12 px-4 bg-stone-50 dark:bg-[#111827] text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 border border-stone-200 dark:border-gray-700 rounded-xl shadow-sm outline-none transition-all focus:border-[#426b91] focus:ring-4 focus:ring-[#426b91]/10"
                      style={{ fontFamily: "var(--font-manrope), sans-serif" }}
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2" style={{ fontFamily: "var(--font-manrope), sans-serif" }}>
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      autoComplete="email"
                      required
                      className="w-full h-12 px-4 bg-stone-50 dark:bg-[#111827] text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 border border-stone-200 dark:border-gray-700 rounded-xl shadow-sm outline-none transition-all focus:border-[#426b91] focus:ring-4 focus:ring-[#426b91]/10"
                      style={{ fontFamily: "var(--font-manrope), sans-serif" }}
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="reason" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2" style={{ fontFamily: "var(--font-manrope), sans-serif" }}>
                    What would you like to discuss?
                  </label>
                  <Select
                    name="reason"
                    value={formData.reason}
                    onValueChange={(reason) => {
                      setFormData((current) => ({ ...current, reason }));
                      if (status !== "idle") setStatus("idle");
                    }}
                    required
                  >
                    <SelectTrigger
                      id="reason"
                      className="h-12 data-[size=default]:h-12 rounded-xl border-stone-200 bg-stone-50 px-4 text-gray-900 shadow-sm transition-all focus-visible:border-[#426b91] focus-visible:ring-4 focus-visible:ring-[#426b91]/10 dark:border-gray-700 dark:bg-[#111827] dark:text-white"
                      style={{ fontFamily: "var(--font-manrope), sans-serif" }}
                    >
                      <SelectValue placeholder="Select a reason" />
                    </SelectTrigger>
                    <SelectContent
                      position="popper"
                      align="start"
                      sideOffset={8}
                      className="w-[var(--radix-select-trigger-width)] min-w-[var(--radix-select-trigger-width)] rounded-2xl border border-stone-200 bg-white p-1.5 text-gray-900 shadow-xl shadow-slate-900/15 dark:border-gray-700 dark:bg-[#192231] dark:text-white dark:shadow-black/40"
                    >
                      {CONTACT_REASONS.map((reason) => (
                        <SelectItem
                          key={reason}
                          value={reason}
                          className="cursor-pointer rounded-xl px-3 py-2.5 text-sm text-gray-700 focus:bg-blue-50 focus:text-[#355875] dark:text-gray-200 dark:focus:bg-[#202d3f] dark:focus:text-white"
                        >
                          {reason}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2" style={{ fontFamily: "var(--font-manrope), sans-serif" }}>
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full min-h-32 px-4 py-3 bg-stone-50 dark:bg-[#111827] text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 border border-stone-200 dark:border-gray-700 rounded-xl shadow-sm outline-none transition-all focus:border-[#426b91] focus:ring-4 focus:ring-[#426b91]/10 resize-y"
                    style={{ fontFamily: "var(--font-manrope), sans-serif" }}
                    placeholder="Tell me about your project..."
                  />
                </div>

                {/* Status feedback */}
                {status === "success" && (
                  <div role="status" aria-live="polite" className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 text-sm font-medium bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-700 rounded-xl px-4 py-3">
                    <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                    Message sent! I&apos;ll get back to you soon.
                  </div>
                )}
                {status === "error" && (
                  <div role="alert" className="flex items-center gap-2 text-red-600 dark:text-red-400 text-sm font-medium bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 rounded-xl px-4 py-3">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    {errorMsg || "Something went wrong. Please try again."}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full h-12 flex items-center justify-center gap-2 px-6 bg-[#426b91] text-white rounded-xl hover:bg-[#355875] transition-all duration-200 shadow-[0_8px_20px_-8px_rgba(66,107,145,0.55)] hover:shadow-[0_10px_24px_-8px_rgba(66,107,145,0.65)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#426b91] disabled:opacity-60 disabled:cursor-not-allowed"
                  style={{ fontFamily: "var(--font-manrope), sans-serif", fontWeight: 600 }}
                >
                  {status === "loading" ? (
                    <>
                      <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}