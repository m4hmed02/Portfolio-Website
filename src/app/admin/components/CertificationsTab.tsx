"use client";

import React, { useState } from "react";
import { Plus, Edit2, Trash2, ExternalLink } from "lucide-react";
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
    const url = editingId ? `/api/certifications/${editingId}` : "/api/certifications";
    const method = editingId ? "PUT" : "POST";
    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      setAlert({ type: "success", text: editingId ? "Certification updated!" : "Certification added!" });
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
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this certification?")) return;
    try {
      const res = await fetch(`/api/certifications/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed");
      setAlert({ type: "success", text: "Certification deleted." });
      fetchData();
    } catch (err: any) {
      setAlert({ type: "error", text: err.message });
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className={`lg:col-span-5 border rounded-2xl p-6 h-fit ${cardBg}`}>
        <h2 className={`text-lg font-semibold mb-6 flex items-center gap-2 ${textPrimary}`}>
          {editingId ? <Edit2 className="w-5 h-5 text-indigo-600" /> : <Plus className="w-5 h-5 text-indigo-600" />}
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
            <label className={labelCls}>Link (Google Drive or Credential URL) *</label>
            <input
              required
              value={form.link}
              onChange={(e) => setForm({ ...form, link: e.target.value })}
              placeholder="https://drive.google.com/..."
              className={inputCls}
            />
          </div>
          <div className="flex items-center gap-2 pt-2">
            <input
              type="checkbox"
              id="cfeat"
              checked={form.featured}
              onChange={(e) => setForm({ ...form, featured: e.target.checked })}
              className="w-4 h-4 accent-indigo-600 cursor-pointer"
            />
            <label htmlFor="cfeat" className={`text-sm ${textPrimary} cursor-pointer`}>
              Mark as featured
            </label>
          </div>
          <div className="flex gap-3 pt-4">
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

      <div className="lg:col-span-7">
        <h2 className={`text-lg font-semibold mb-4 ${textPrimary}`}>Existing Certifications</h2>
        {loading ? (
          <p className={textMuted}>Loading...</p>
        ) : certifications.length === 0 ? (
          <div className={`p-8 border border-dashed rounded-2xl text-center ${emptyBox}`}>No certifications yet. Add your first one!</div>
        ) : (
          <div className="space-y-4">
            {certifications.map((c) => (
              <div key={c._id} className={`border rounded-2xl p-5 transition-all ${cardBg} ${hoverRow}`}>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className={`font-semibold text-base ${textPrimary}`}>{c.title}</span>
                      {c.featured && (
                        <span className="text-[10px] font-bold bg-amber-50 text-amber-600 border border-amber-200 px-2 py-0.5 rounded-full">
                          Featured
                        </span>
                      )}
                    </div>
                    <p className={`text-sm ${textMuted} mb-2`}>{c.issuer} {c.date && `• ${c.date}`}</p>
                    <a
                      href={c.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-indigo-600 hover:text-indigo-800 font-medium"
                    >
                      View Credential <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <div className="flex flex-col gap-2 flex-shrink-0">
                    <button
                      onClick={() => handleEdit(c)}
                      className="p-2 rounded-lg text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all cursor-pointer"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(c._id)}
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
