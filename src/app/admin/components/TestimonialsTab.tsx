"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Plus, Edit2, Trash2, Star } from "lucide-react";
import { TestimonialItem, AlertState } from "./types";

interface TestimonialsTabProps {
  testimonials: TestimonialItem[];
  loading: boolean;
  fetchData: () => void;
  setAlert: (alert: AlertState | null) => void;
}

const emptyTestimonialForm = {
  clientName: "",
  clientRole: "",
  clientAvatarUrl: "",
  projectName: "",
  platform: "Direct",
  rating: 5,
  review: "",
  featured: false,
};

export default function TestimonialsTab({
  testimonials,
  loading,
  fetchData,
  setAlert,
}: TestimonialsTabProps) {
  const [editingTestimonialId, setEditingTestimonialId] = useState<string | null>(null);
  const [testimonialForm, setTestimonialForm] = useState(emptyTestimonialForm);

  const cardBg = "bg-white border-gray-200 shadow-sm";
  const inputCls =
    "w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:border-indigo-500";
  const labelCls = "block text-xs font-semibold uppercase mb-1.5 text-gray-500";
  const textPrimary = "text-gray-900";
  const textMuted = "text-gray-500";
  const emptyBox = "border-gray-300 text-gray-400";
  const hoverRow = "hover:border-gray-300 hover:shadow-md";

  const handleSaveTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    setAlert(null);
    const url = editingTestimonialId ? `/api/testimonials/${editingTestimonialId}` : "/api/testimonials";
    const method = editingTestimonialId ? "PUT" : "POST";
    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...testimonialForm, rating: Number(testimonialForm.rating) }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      setAlert({ type: "success", text: editingTestimonialId ? "Testimonial updated!" : "Testimonial added!" });
      setTestimonialForm(emptyTestimonialForm);
      setEditingTestimonialId(null);
      fetchData();
    } catch (err: any) {
      setAlert({ type: "error", text: err.message });
    }
  };

  const handleEditTestimonial = (t: TestimonialItem) => {
    setEditingTestimonialId(t._id);
    setTestimonialForm({
      clientName: t.clientName,
      clientRole: t.clientRole,
      clientAvatarUrl: t.clientAvatarUrl || "",
      projectName: t.projectName,
      platform: t.platform,
      rating: t.rating,
      review: t.review,
      featured: t.featured,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDeleteTestimonial = async (id: string) => {
    if (!confirm("Delete this testimonial?")) return;
    try {
      const res = await fetch(`/api/testimonials/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed");
      setAlert({ type: "success", text: "Testimonial deleted." });
      fetchData();
    } catch (err: any) {
      setAlert({ type: "error", text: err.message });
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className={`lg:col-span-5 border rounded-2xl p-6 h-fit ${cardBg}`}>
        <h2 className={`text-lg font-semibold mb-6 flex items-center gap-2 ${textPrimary}`}>
          {editingTestimonialId ? <Edit2 className="w-5 h-5 text-indigo-600" /> : <Plus className="w-5 h-5 text-indigo-600" />}
          {editingTestimonialId ? "Edit Testimonial" : "Add Testimonial"}
        </h2>
        <form onSubmit={handleSaveTestimonial} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className={labelCls}>Client Name *</label>
              <input
                required
                value={testimonialForm.clientName}
                onChange={(e) => setTestimonialForm({ ...testimonialForm, clientName: e.target.value })}
                placeholder="e.g. Sarah Johnson"
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Client Role *</label>
              <input
                required
                value={testimonialForm.clientRole}
                onChange={(e) => setTestimonialForm({ ...testimonialForm, clientRole: e.target.value })}
                placeholder="e.g. CEO, TechStart"
                className={inputCls}
              />
            </div>
          </div>
          <div>
            <label className={labelCls}>Avatar URL (optional)</label>
            <input
              value={testimonialForm.clientAvatarUrl}
              onChange={(e) => setTestimonialForm({ ...testimonialForm, clientAvatarUrl: e.target.value })}
              placeholder="https://..."
              className={inputCls}
            />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className={labelCls}>Project Name *</label>
              <input
                required
                value={testimonialForm.projectName}
                onChange={(e) => setTestimonialForm({ ...testimonialForm, projectName: e.target.value })}
                placeholder="e.g. E-Commerce Platform"
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Platform *</label>
              <select
                required
                value={testimonialForm.platform}
                onChange={(e) => setTestimonialForm({ ...testimonialForm, platform: e.target.value })}
                className={inputCls}
              >
                <option>Direct</option>
                <option>Fiverr</option>
                <option>Upwork</option>
                <option>LinkedIn</option>
                <option>Email</option>
                <option>Other</option>
              </select>
            </div>
          </div>
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className={labelCls.replace("mb-1.5", "")}>Rating</label>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button key={n} type="button" onClick={() => setTestimonialForm({ ...testimonialForm, rating: n })}>
                    <Star
                      className={`w-5 h-5 transition-colors ${
                        n <= testimonialForm.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div>
            <label className={labelCls}>Review *</label>
            <textarea
              required
              rows={4}
              value={testimonialForm.review}
              onChange={(e) => setTestimonialForm({ ...testimonialForm, review: e.target.value })}
              placeholder="Client's review text..."
              className={inputCls}
            />
          </div>
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="tfeat"
              checked={testimonialForm.featured}
              onChange={(e) => setTestimonialForm({ ...testimonialForm, featured: e.target.checked })}
              className="w-4 h-4 accent-indigo-600 cursor-pointer"
            />
            <label htmlFor="tfeat" className={`text-sm ${textPrimary} cursor-pointer`}>
              Mark as featured
            </label>
          </div>
          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-2.5 px-4 rounded-xl transition-all cursor-pointer shadow-sm"
            >
              {editingTestimonialId ? "Update Testimonial" : "Save Testimonial"}
            </button>
            {editingTestimonialId && (
              <button
                type="button"
                onClick={() => {
                  setEditingTestimonialId(null);
                  setTestimonialForm(emptyTestimonialForm);
                }}
                className="px-4 py-2.5 rounded-xl transition-all cursor-pointer bg-gray-100 text-gray-600 hover:bg-gray-200"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="lg:col-span-7">
        <h2 className={`text-lg font-semibold mb-4 ${textPrimary}`}>Existing Testimonials</h2>
        {loading ? (
          <p className={textMuted}>Loading...</p>
        ) : testimonials.length === 0 ? (
          <div className={`p-8 border border-dashed rounded-2xl text-center ${emptyBox}`}>No testimonials yet. Add your first one!</div>
        ) : (
          <div className="space-y-4">
            {testimonials.map((t) => (
              <div key={t._id} className={`border rounded-2xl p-5 transition-all ${cardBg} ${hoverRow}`}>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    {t.clientAvatarUrl ? (
                      <Image
                        src={t.clientAvatarUrl}
                        alt={t.clientName}
                        width={48}
                        height={48}
                        sizes="48px"
                        unoptimized
                        className="w-12 h-12 rounded-full object-cover flex-shrink-0 border-2 border-indigo-200"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 font-bold flex-shrink-0">
                        {t.clientName.charAt(0).toUpperCase()}
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className={`font-semibold text-sm ${textPrimary}`}>{t.clientName}</span>
                        {t.featured && (
                          <span className="text-[10px] font-bold bg-amber-50 text-amber-600 border border-amber-200 px-2 py-0.5 rounded-full">
                            Featured
                          </span>
                        )}
                      </div>
                      <p className={`text-xs ${textMuted} mb-1`}>{t.clientRole}</p>
                      <div className="flex gap-1 mb-2">
                        {[1, 2, 3, 4, 5].map((n) => (
                          <Star
                            key={n}
                            className={`w-3.5 h-3.5 ${
                              n <= t.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-1.5 mb-2">
                        <span className="text-[10px] font-semibold px-2 py-0.5 bg-blue-50 text-blue-600 border border-blue-200 rounded-full">
                          {t.projectName}
                        </span>
                        <span className="text-[10px] font-semibold px-2 py-0.5 bg-purple-50 text-purple-600 border border-purple-200 rounded-full">
                          {t.platform}
                        </span>
                      </div>
                      <p className={`text-xs italic line-clamp-2 ${textMuted}`}>&quot;{t.review}&quot;</p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 flex-shrink-0">
                    <button
                      onClick={() => handleEditTestimonial(t)}
                      className="p-2 rounded-lg text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all cursor-pointer"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteTestimonial(t._id)}
                      className="p-2 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-all cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
