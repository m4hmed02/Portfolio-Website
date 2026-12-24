"use client";

import React, { useState } from "react";
import { Plus, Edit2, Trash2, GraduationCap, Briefcase, Award, X, GitBranch } from "lucide-react";
import { AlertState } from "./types";

export interface JourneyItemData {
  _id: string;
  type: "education" | "experience" | "achievement";
  title: string;
  organization: string;
  period: string;
  description: string;
  order: number;
}

const emptyForm = {
  type: "education" as "education" | "experience" | "achievement",
  title: "",
  organization: "",
  period: "",
  description: "",
  order: 0,
};

const TYPE_ICONS = {
  education:   GraduationCap,
  experience:  Briefcase,
  achievement: Award,
};

const TYPE_COLORS: Record<string, string> = {
  education:   "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/40 dark:text-indigo-300 dark:border-indigo-800",
  experience:  "bg-[#426b91]/10 text-[#355875] border-[#9ab0c7]/40 dark:bg-[#426b91]/20 dark:text-[#9ab0c7] dark:border-[#426b91]/40",
  achievement: "bg-indigo-50 text-indigo-600 border-indigo-200 dark:bg-indigo-950/40 dark:text-indigo-400 dark:border-indigo-800",
};

const TYPE_ICON_BG: Record<string, string> = {
  education:   "bg-indigo-600",
  experience:  "bg-[#426b91]",
  achievement: "bg-[#355875]",
};

interface JourneyTabProps {
  journeyItems: JourneyItemData[];
  loading: boolean;
  fetchData: () => void;
  setAlert: (alert: AlertState | null) => void;
}

export default function JourneyTab({ journeyItems, loading, fetchData, setAlert }: JourneyTabProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm]           = useState(emptyForm);

  const inputCls = "w-full bg-white dark:bg-[#111827] border border-gray-300 dark:border-gray-600 rounded-xl px-4 py-2.5 text-sm text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 transition-all";
  const labelCls = "block text-xs font-semibold uppercase tracking-wide mb-1.5 text-gray-500 dark:text-gray-400";

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setAlert(null);
    const url    = editingId ? `/api/journey/${editingId}` : "/api/journey";
    const method = editingId ? "PUT" : "POST";
    try {
      const res  = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, order: Number(form.order) }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      setAlert({ type: "success", text: editingId ? "Journey item updated!" : "Journey item added!" });
      setForm(emptyForm);
      setEditingId(null);
      fetchData();
    } catch (err: any) {
      setAlert({ type: "error", text: err.message });
    }
  };

  const handleEdit = (item: JourneyItemData) => {
    setEditingId(item._id);
    setForm({ type: item.type, title: item.title, organization: item.organization, period: item.period, description: item.description, order: item.order });
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this journey item?")) return;
    try {
      const res = await fetch(`/api/journey/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed");
      setAlert({ type: "success", text: "Journey item deleted." });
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
              <GitBranch className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            </span>
            Journey
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Manage education, experience, and achievements shown on your timeline.
          </p>
        </div>
        {journeyItems.length > 0 && (
          <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 text-sm font-semibold">
            {journeyItems.length} {journeyItems.length === 1 ? "item" : "items"}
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
                  {editingId ? "Edit Journey Item" : "Add Journey Item"}
                </h2>
              </div>
              {editingId && (
                <button type="button" onClick={cancelEdit} aria-label="Cancel" className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors cursor-pointer">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <form onSubmit={handleSave} className="px-6 py-5 space-y-4">
              <div>
                <label className={labelCls}>Type *</label>
                <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as typeof form.type })} className={inputCls}>
                  <option value="education">Education</option>
                  <option value="experience">Experience</option>
                  <option value="achievement">Achievement</option>
                </select>
              </div>

              <div>
                <label className={labelCls}>Title *</label>
                <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Bachelor's in Computer Science" className={inputCls} />
              </div>

              <div>
                <label className={labelCls}>Organization / Company *</label>
                <input required value={form.organization} onChange={(e) => setForm({ ...form, organization: e.target.value })} placeholder="e.g. Air University" className={inputCls} />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>Period *</label>
                  <input required value={form.period} onChange={(e) => setForm({ ...form, period: e.target.value })} placeholder="e.g. 2023 – 2027" className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Display Order</label>
                  <input type="number" min="0" value={form.order} onChange={(e) => setForm({ ...form, order: Number(e.target.value) })} placeholder="0" className={inputCls} />
                </div>
              </div>

              <div>
                <label className={labelCls}>Description *</label>
                <textarea required rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Brief description of this milestone…" className={inputCls} />
              </div>

              <div className="flex gap-3 pt-1">
                <button type="submit" className="flex-1 inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white font-medium py-2.5 px-4 rounded-xl transition-all cursor-pointer shadow-sm">
                  {editingId ? <Edit2 className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  {editingId ? "Update Item" : "Save Item"}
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
            Timeline
            {journeyItems.length > 0 && (
              <span className="ml-2 text-sm font-normal text-gray-400 dark:text-gray-500">({journeyItems.length})</span>
            )}
          </h2>

          {loading ? (
            <div className="space-y-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-24 rounded-2xl bg-gray-100 dark:bg-gray-800 animate-pulse" />
              ))}
            </div>
          ) : journeyItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-2xl text-center">
              <span className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 mb-4">
                <GitBranch className="w-7 h-7 text-indigo-300 dark:text-indigo-700" />
              </span>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">No journey items yet</p>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">Add your first milestone using the form.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {journeyItems.map((item) => {
                const Icon = TYPE_ICONS[item.type] || GraduationCap;
                const isEditing = editingId === item._id;
                return (
                  <div key={item._id} className={`border rounded-2xl p-4 flex items-start gap-4 transition-all duration-200 ${
                    isEditing
                      ? "border-indigo-300 dark:border-indigo-700 bg-indigo-50/40 dark:bg-indigo-950/20 shadow-md ring-2 ring-indigo-200/40 dark:ring-indigo-800/40"
                      : "border-stone-200 dark:border-gray-700 bg-white dark:bg-[#192231] hover:border-indigo-200 dark:hover:border-indigo-800 hover:shadow-md"
                  }`}>
                    <div className={`w-10 h-10 rounded-xl ${TYPE_ICON_BG[item.type]} flex items-center justify-center flex-shrink-0`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border ${TYPE_COLORS[item.type]}`}>
                          {item.type}
                        </span>
                        <span className="text-[10px] font-semibold px-2 py-0.5 bg-gray-100 dark:bg-[#29394e] text-gray-600 dark:text-gray-300 rounded-full">
                          {item.period}
                        </span>
                        <span className="text-[10px] text-gray-400 dark:text-gray-500">Order: {item.order}</span>
                      </div>
                      <h3 className="font-bold text-sm text-gray-900 dark:text-white">{item.title}</h3>
                      <p className="text-xs text-[#426b91] dark:text-[#9ab0c7] font-medium mt-0.5 mb-1">{item.organization}</p>
                      <p className="text-xs leading-relaxed text-gray-500 dark:text-gray-400 line-clamp-2">{item.description}</p>
                    </div>
                    <div className="flex flex-col gap-1.5 flex-shrink-0">
                      <button onClick={() => handleEdit(item)} title="Edit" className="p-2 rounded-lg text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 transition-all cursor-pointer">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(item._id)} title="Delete" className="p-2 rounded-lg text-gray-400 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-all cursor-pointer">
                        <Trash2 className="w-4 h-4" />
                      </button>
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
