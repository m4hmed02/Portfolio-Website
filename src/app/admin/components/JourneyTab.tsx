"use client";

import React, { useState } from "react";
import { Plus, Edit2, Trash2, GraduationCap, Briefcase, Award } from "lucide-react";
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
  education: GraduationCap,
  experience: Briefcase,
  achievement: Award,
};

const TYPE_COLORS: Record<string, string> = {
  education: "bg-blue-50 text-blue-700 border-blue-200",
  experience: "bg-purple-50 text-purple-700 border-purple-200",
  achievement: "bg-amber-50 text-amber-700 border-amber-200",
};

interface JourneyTabProps {
  journeyItems: JourneyItemData[];
  loading: boolean;
  fetchData: () => void;
  setAlert: (alert: AlertState | null) => void;
}

export default function JourneyTab({
  journeyItems,
  loading,
  fetchData,
  setAlert,
}: JourneyTabProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);

  const cardBg = "bg-white border-gray-200 shadow-sm";
  const inputCls =
    "w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:border-indigo-500";
  const labelCls = "block text-xs font-semibold uppercase mb-1.5 text-gray-500";
  const textPrimary = "text-gray-900";
  const textMuted = "text-gray-500";
  const emptyBox = "border-gray-300 text-gray-400";

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setAlert(null);
    const url = editingId ? `/api/journey/${editingId}` : "/api/journey";
    const method = editingId ? "PUT" : "POST";
    try {
      const res = await fetch(url, {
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
    setForm({
      type: item.type,
      title: item.title,
      organization: item.organization,
      period: item.period,
      description: item.description,
      order: item.order,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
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

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* ── Form ── */}
      <div className={`lg:col-span-5 border rounded-2xl p-6 h-fit ${cardBg}`}>
        <h2 className={`text-lg font-semibold mb-6 flex items-center gap-2 ${textPrimary}`}>
          {editingId ? <Edit2 className="w-5 h-5 text-indigo-600" /> : <Plus className="w-5 h-5 text-indigo-600" />}
          {editingId ? "Edit Journey Item" : "Add Journey Item"}
        </h2>

        <form onSubmit={handleSave} className="space-y-4">
          {/* Type */}
          <div>
            <label className={labelCls}>Type *</label>
            <select
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value as typeof form.type })}
              className={inputCls}
            >
              <option value="education">🎓 Education</option>
              <option value="experience">💼 Experience</option>
              <option value="achievement">🏆 Achievement</option>
            </select>
          </div>

          {/* Title */}
          <div>
            <label className={labelCls}>Title *</label>
            <input
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="e.g. Bachelor's in Computer Science"
              className={inputCls}
            />
          </div>

          {/* Organization */}
          <div>
            <label className={labelCls}>Organization / Company *</label>
            <input
              required
              value={form.organization}
              onChange={(e) => setForm({ ...form, organization: e.target.value })}
              placeholder="e.g. Air University"
              className={inputCls}
            />
          </div>

          {/* Period & Order */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className={labelCls}>Period *</label>
              <input
                required
                value={form.period}
                onChange={(e) => setForm({ ...form, period: e.target.value })}
                placeholder="e.g. 2023 - 2027"
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Display Order</label>
              <input
                type="number"
                min="0"
                value={form.order}
                onChange={(e) => setForm({ ...form, order: Number(e.target.value) })}
                placeholder="0 = first"
                className={inputCls}
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className={labelCls}>Description *</label>
            <textarea
              required
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Brief description of this milestone..."
              className={inputCls}
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-2.5 px-4 rounded-xl transition-all cursor-pointer shadow-sm"
            >
              {editingId ? "Update Item" : "Save Item"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => { setEditingId(null); setForm(emptyForm); }}
                className="px-4 py-2.5 rounded-xl transition-all cursor-pointer bg-gray-100 text-gray-600 hover:bg-gray-200"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* ── List ── */}
      <div className="lg:col-span-7">
        <h2 className={`text-lg font-semibold mb-4 ${textPrimary}`}>
          Journey Timeline ({journeyItems.length} items)
        </h2>

        {loading ? (
          <p className={textMuted}>Loading...</p>
        ) : journeyItems.length === 0 ? (
          <div className={`p-8 border border-dashed rounded-2xl text-center ${emptyBox}`}>
            No journey items yet. Add your first milestone!
          </div>
        ) : (
          <div className="space-y-3">
            {journeyItems.map((item) => {
              const Icon = TYPE_ICONS[item.type] || GraduationCap;
              return (
                <div
                  key={item._id}
                  className={`border rounded-2xl p-4 flex items-start gap-4 transition-all hover:shadow-md ${cardBg}`}
                >
                  {/* Icon */}
                  <div className="w-10 h-10 rounded-xl bg-gray-900 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-white" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border ${TYPE_COLORS[item.type]}`}>
                        {item.type}
                      </span>
                      <span className="text-[10px] font-semibold px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full">
                        {item.period}
                      </span>
                      <span className="text-[10px] text-gray-400">Order: {item.order}</span>
                    </div>
                    <h3 className={`font-bold text-sm ${textPrimary}`}>{item.title}</h3>
                    <p className="text-xs text-indigo-600 font-medium mb-1">{item.organization}</p>
                    <p className={`text-xs leading-relaxed ${textMuted} line-clamp-2`}>{item.description}</p>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col gap-1.5 flex-shrink-0">
                    <button
                      onClick={() => handleEdit(item)}
                      className="p-2 rounded-lg text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all cursor-pointer"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(item._id)}
                      className="p-2 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-all cursor-pointer"
                    >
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
  );
}
