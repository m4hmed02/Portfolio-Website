"use client";

import React, { useState } from "react";
import { Plus, Edit2, Trash2, ExternalLink, ArrowUpDown } from "lucide-react";
import { CertificationItem, AlertState } from "./types";

interface CertificationsTabProps {
  certifications: CertificationItem[];
  loading: boolean;
  fetchData: () => void;
  setAlert: (alert: AlertState | null) => void;
}

const emptyForm = {
  title: "",
  issuer: "",
  date: "",
  link: "",
  featured: false,
  order: 0,
};

export default function CertificationsTab({
  certifications,
  loading,
  fetchData,
  setAlert,
}: CertificationsTabProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);

  const cardBg = "bg-white border-gray-200 shadow-sm";
  const inputCls =
    "w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:border-indigo-500";
  const labelCls = "block text-xs font-semibold uppercase mb-1.5 text-gray-500";
  const textPrimary = "text-gray-900";
  const textMuted = "text-gray-500";
  const emptyBox = "border-gray-300 text-gray-400";
  const hoverRow = "hover:border-gray-300 hover:shadow-md";

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setAlert(null);
    const url = editingId
      ? `/api/certifications/${editingId}`
      : "/api/certifications";
    const method = editingId ? "PUT" : "POST";
    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, order: Number(form.order) }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      setAlert({
        type: "success",
        text: editingId ? "Certification updated!" : "Certification added!",
      });
      setForm(emptyForm);
      setEditingId(null);
      fetchData();
    } catch (err: any) {
      setAlert({ type: "error", text: err.message });
    }
  };

  const handleEdit = (c: CertificationItem) => {
    setEditingId(c._id);
    setForm({
      title: c.title,
      issuer: c.issuer,
      date: c.date || "",
      link: c.link,
      featured: c.featured,
      order: c.order ?? 0,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this certification?")) return;
    try {
      const res = await fetch(`/api/certifications/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed");
      setAlert({ type: "success", text: "Certification deleted." });
      fetchData();
    } catch (err: any) {
      setAlert({ type: "error", text: err.message });
    }
  };

  // Sort by order for display in admin list too
  const sorted = [...certifications].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* ── Form ── */}
      <div className={`lg:col-span-5 border rounded-2xl p-6 h-fit ${cardBg}`}>
        <h2
          className={`text-lg font-semibold mb-6 flex items-center gap-2 ${textPrimary}`}
        >
          {editingId ? (
            <Edit2 className="w-5 h-5 text-indigo-600" />
          ) : (
            <Plus className="w-5 h-5 text-indigo-600" />
          )}
          {editingId ? "Edit Certification" : "Add Certification"}
        </h2>

        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className={labelCls}>Certification Title *</label>
            <input
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="e.g. AWS Certified Solutions Architect"
              className={inputCls}
            />
          </div>

          <div>
            <label className={labelCls}>Issuer *</label>
            <input
              required
              value={form.issuer}
              onChange={(e) => setForm({ ...form, issuer: e.target.value })}
              placeholder="e.g. Amazon Web Services"
              className={inputCls}
            />
          </div>

          <div>
            <label className={labelCls}>Date (Optional)</label>
            <input
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              placeholder="e.g. Aug 2024"
              className={inputCls}
            />
          </div>

          <div>
            <label className={labelCls}>
              Link (Google Drive or Credential URL) *
            </label>
            <input
              required
              value={form.link}
              onChange={(e) => setForm({ ...form, link: e.target.value })}
              placeholder="https://drive.google.com/..."
              className={inputCls}
            />
          </div>

          {/* Order field */}
          <div>
            <label className={labelCls}>
              <span className="flex items-center gap-1.5">
                <ArrowUpDown className="w-3.5 h-3.5 text-indigo-500" />
                Display Order
              </span>
            </label>
            <input
              type="number"
              min={0}
              value={form.order}
              onChange={(e) => setForm({ ...form, order: Number(e.target.value) })}
              placeholder="0"
              className={inputCls}
            />
            <p className="text-xs text-gray-400 mt-1.5">
              Lower number = shown first.{" "}
              <span className="font-medium text-gray-500">0</span> is highest
              priority.
            </p>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <input
              type="checkbox"
              id="cfeat"
              checked={form.featured}
              onChange={(e) => setForm({ ...form, featured: e.target.checked })}
              className="w-4 h-4 accent-indigo-600 cursor-pointer"
            />
            <label
              htmlFor="cfeat"
              className={`text-sm ${textPrimary} cursor-pointer`}
            >
              Mark as featured
            </label>
          </div>

          <div className="flex gap-3 pt-3">
            <button
              type="submit"
              className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-2.5 px-4 rounded-xl transition-all cursor-pointer shadow-sm"
            >
              {editingId ? "Update Certification" : "Save Certification"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setForm(emptyForm);
                }}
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
        <div className="flex items-center justify-between mb-4">
          <h2 className={`text-lg font-semibold ${textPrimary}`}>
            Existing Certifications
          </h2>
          {certifications.length > 0 && (
            <span className="flex items-center gap-1.5 text-xs text-gray-400 font-medium">
              <ArrowUpDown className="w-3.5 h-3.5" />
              Sorted by order
            </span>
          )}
        </div>

        {loading ? (
          <p className={textMuted}>Loading...</p>
        ) : sorted.length === 0 ? (
          <div
            className={`p-8 border border-dashed rounded-2xl text-center ${emptyBox}`}
          >
            No certifications yet. Add your first one!
          </div>
        ) : (
          <div className="space-y-3">
            {sorted.map((c, idx) => (
              <div
                key={c._id}
                className={`border rounded-2xl p-5 transition-all ${cardBg} ${hoverRow}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    {/* Order badge */}
                    <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center">
                      <span className="text-xs font-bold text-indigo-600">
                        {c.order ?? idx}
                      </span>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span
                          className={`font-semibold text-sm ${textPrimary}`}
                        >
                          {c.title}
                        </span>
                        {c.featured && (
                          <span className="text-[10px] font-bold bg-amber-50 text-amber-600 border border-amber-200 px-2 py-0.5 rounded-full">
                            Featured
                          </span>
                        )}
                      </div>
                      <p className={`text-xs ${textMuted} mb-2`}>
                        {c.issuer}
                        {c.date && ` • ${c.date}`}
                      </p>
                      <a
                        href={c.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-indigo-600 hover:text-indigo-800 font-medium"
                      >
                        View Credential <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 flex-shrink-0">
                    <button
                      onClick={() => handleEdit(c)}
                      className="p-2 rounded-lg text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all cursor-pointer"
                      title="Edit"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(c._id)}
                      className="p-2 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-all cursor-pointer"
                      title="Delete"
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
