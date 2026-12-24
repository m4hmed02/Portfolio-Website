"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Plus, Edit2, Trash2, Star, X, MessageSquareQuote } from "lucide-react";
import { TestimonialItem, AlertState } from "./types";

interface TestimonialsTabProps {
  testimonials: TestimonialItem[];
  loading: boolean;
  fetchData: () => void;
  setAlert: (alert: AlertState | null) => void;
}

const emptyForm = {
  clientName: "",
  clientRole: "",
  clientAvatarUrl: "",
  projectName: "",
  platform: "Direct",
  rating: 5,
  review: "",
  featured: false,
};

export default function TestimonialsTab({ testimonials, loading, fetchData, setAlert }: TestimonialsTabProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm]           = useState(emptyForm);

  const inputCls = "w-full bg-white dark:bg-[#111827] border border-gray-300 dark:border-gray-600 rounded-xl px-4 py-2.5 text-sm text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 transition-all";
  const labelCls = "block text-xs font-semibold uppercase tracking-wide mb-1.5 text-gray-500 dark:text-gray-400";

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setAlert(null);
    const url    = editingId ? `/api/testimonials/${editingId}` : "/api/testimonials";
    const method = editingId ? "PUT" : "POST";
    try {
      const res  = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, rating: Number(form.rating) }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      setAlert({ type: "success", text: editingId ? "Testimonial updated!" : "Testimonial added!" });
      setForm(emptyForm);
      setEditingId(null);
      fetchData();
    } catch (err: any) {
      setAlert({ type: "error", text: err.message });
    }
  };

  const handleEdit = (t: TestimonialItem) => {
    setEditingId(t._id);
    setForm({
      clientName: t.clientName,
      clientRole: t.clientRole,
      clientAvatarUrl: t.clientAvatarUrl || "",
      projectName: t.projectName,
      platform: t.platform,
      rating: t.rating,
      review: t.review,
      featured: t.featured,
    });
  };

  const handleDelete = async (id: string) => {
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

  const cancelEdit = () => { setEditingId(null); setForm(emptyForm); };

  return (
    <div className="w-full space-y-8">

      {/* ── Page header ───────────────────────────────────────────────── */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2.5">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-indigo-100 dark:bg-indigo-950/60">
              <MessageSquareQuote className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            </span>
            Testimonials
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Manage client reviews and feedback shown on your portfolio.
          </p>
        </div>
        {testimonials.length > 0 && (
          <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 text-sm font-semibold">
            {testimonials.length} {testimonials.length === 1 ? "review" : "reviews"}
          </span>
        )}
      </div>

      {/* ── Two-column layout ─────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

        {/* ── Sticky form ─────────────────────────────────────────────── */}
        <div className="lg:col-span-5 lg:sticky lg:top-8">
          <div className={`rounded-2xl border overflow-hidden shadow-sm ${
            editingId
              ? "border-indigo-200 dark:border-indigo-800 bg-indigo-50/40 dark:bg-indigo-950/20"
              : "border-stone-200 dark:border-gray-700 bg-white dark:bg-[#192231]"
          }`}>
            <div className={`px-6 py-4 border-b flex items-center justify-between ${
              editingId
                ? "border-indigo-200 dark:border-indigo-800 bg-indigo-100/60 dark:bg-indigo-950/40"
                : "border-stone-200 dark:border-gray-700 bg-stone-50 dark:bg-[#1e2d40]"
            }`}>
              <div className="flex items-center gap-2.5">
                <span className={`inline-flex items-center justify-center w-7 h-7 rounded-lg ${editingId ? "bg-indigo-200 dark:bg-indigo-900" : "bg-indigo-100 dark:bg-indigo-950/60"}`}>
                  {editingId
                    ? <Edit2 className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                    : <Plus  className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />}
                </span>
                <h2 className="text-sm font-semibold text-gray-800 dark:text-gray-100">
                  {editingId ? "Edit Testimonial" : "Add Testimonial"}
                </h2>
              </div>
              {editingId && (
                <button type="button" onClick={cancelEdit} aria-label="Cancel" className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors cursor-pointer">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <form onSubmit={handleSave} className="px-6 py-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>Client Name *</label>
                  <input required value={form.clientName} onChange={(e) => setForm({ ...form, clientName: e.target.value })} placeholder="e.g. Sarah Johnson" className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Client Role *</label>
                  <input required value={form.clientRole} onChange={(e) => setForm({ ...form, clientRole: e.target.value })} placeholder="e.g. CEO, TechStart" className={inputCls} />
                </div>
              </div>

              <div>
                <label className={labelCls}>Avatar URL (optional)</label>
                <input value={form.clientAvatarUrl} onChange={(e) => setForm({ ...form, clientAvatarUrl: e.target.value })} placeholder="https://…" className={inputCls} />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>Project Name *</label>
                  <input required value={form.projectName} onChange={(e) => setForm({ ...form, projectName: e.target.value })} placeholder="e.g. E-Commerce App" className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Platform *</label>
                  <select required value={form.platform} onChange={(e) => setForm({ ...form, platform: e.target.value })} className={inputCls}>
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
                <label className={labelCls}>Rating</label>
                <div className="flex gap-1.5 mt-1">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button key={n} type="button" onClick={() => setForm({ ...form, rating: n })} className="cursor-pointer transition-transform hover:scale-110">
                      <Star className={`w-6 h-6 transition-colors ${n <= form.rating ? "fill-[#426b91] text-[#426b91]" : "text-gray-300 dark:text-gray-600"}`} />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className={labelCls}>Review *</label>
                <textarea required rows={4} value={form.review} onChange={(e) => setForm({ ...form, review: e.target.value })} placeholder="Client's review text…" className={inputCls} />
              </div>

              <div className="flex items-center gap-2.5">
                <input type="checkbox" id="tfeat" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} className="w-4 h-4 accent-indigo-600 cursor-pointer rounded" />
                <label htmlFor="tfeat" className="text-sm text-gray-700 dark:text-gray-300 cursor-pointer">Mark as featured</label>
              </div>

              <div className="flex gap-3 pt-1">
                <button type="submit" className="flex-1 inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white font-medium py-2.5 px-4 rounded-xl transition-all cursor-pointer shadow-sm">
                  {editingId ? <Edit2 className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  {editingId ? "Update Testimonial" : "Save Testimonial"}
                </button>
                {editingId && (
                  <button type="button" onClick={cancelEdit} className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all cursor-pointer">
                    <X className="w-4 h-4" /> Cancel
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* ── List ────────────────────────────────────────────────────── */}
        <div className="lg:col-span-7">
          <h2 className="text-base font-semibold text-gray-700 dark:text-gray-300 mb-4">
            All Testimonials
            {testimonials.length > 0 && (
              <span className="ml-2 text-sm font-normal text-gray-400 dark:text-gray-500">({testimonials.length})</span>
            )}
          </h2>

          {loading ? (
            <div className="space-y-4">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="h-32 rounded-2xl bg-gray-100 dark:bg-gray-800 animate-pulse" />
              ))}
            </div>
          ) : testimonials.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-2xl text-center">
              <span className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 mb-4">
                <MessageSquareQuote className="w-7 h-7 text-indigo-300 dark:text-indigo-700" />
              </span>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">No testimonials yet</p>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">Add your first client review using the form.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {testimonials.map((t) => {
                const isEditing = editingId === t._id;
                return (
                  <div key={t._id} className={`border rounded-2xl p-5 transition-all duration-200 ${
                    isEditing
                      ? "border-indigo-300 dark:border-indigo-700 bg-indigo-50/40 dark:bg-indigo-950/20 shadow-md ring-2 ring-indigo-200/40 dark:ring-indigo-800/40"
                      : "border-stone-200 dark:border-gray-700 bg-white dark:bg-[#192231] hover:border-indigo-200 dark:hover:border-indigo-800 hover:shadow-md"
                  }`}>
                    <div className="flex items-start gap-4">
                      {t.clientAvatarUrl ? (
                        <Image src={t.clientAvatarUrl} alt={t.clientName} width={48} height={48} sizes="48px" unoptimized
                          className="w-12 h-12 rounded-full object-cover flex-shrink-0 border-2 border-indigo-200 dark:border-indigo-800" />
                      ) : (
                        <div className="w-12 h-12 rounded-full bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold text-lg flex-shrink-0">
                          {t.clientName.charAt(0).toUpperCase()}
                        </div>
                      )}

                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className="font-semibold text-sm text-gray-900 dark:text-white">{t.clientName}</span>
                          {t.featured && (
                            <span className="text-[10px] font-bold bg-[#426b91]/10 dark:bg-[#426b91]/20 text-[#355875] dark:text-[#9ab0c7] border border-[#9ab0c7]/40 dark:border-[#426b91]/40 px-2 py-0.5 rounded-full">
                              Featured
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-1.5">{t.clientRole}</p>

                        <div className="flex gap-0.5 mb-2">
                          {[1, 2, 3, 4, 5].map((n) => (
                            <Star key={n} className={`w-3.5 h-3.5 ${n <= t.rating ? "fill-[#426b91] text-[#426b91]" : "text-gray-300 dark:text-gray-600"}`} />
                          ))}
                        </div>

                        <div className="flex flex-wrap gap-1.5 mb-2.5">
                          <span className="text-[10px] font-semibold px-2 py-0.5 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800 rounded-full">
                            {t.projectName}
                          </span>
                          <span className="text-[10px] font-semibold px-2 py-0.5 bg-[#426b91]/10 dark:bg-[#426b91]/20 text-[#355875] dark:text-[#9ab0c7] border border-[#9ab0c7]/40 dark:border-[#426b91]/40 rounded-full">
                            {t.platform}
                          </span>
                        </div>

                        <p className="text-xs italic text-gray-500 dark:text-gray-400 line-clamp-2">&quot;{t.review}&quot;</p>
                      </div>

                      <div className="flex flex-col gap-1.5 flex-shrink-0">
                        <button onClick={() => handleEdit(t)} title="Edit" className="p-2 rounded-lg text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 transition-all cursor-pointer">
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleDelete(t._id)} title="Delete" className="p-2 rounded-lg text-gray-400 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-all cursor-pointer">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
