"use client";

import React, { useState } from "react";
import { Plus, Edit2, Trash2, ExternalLink, ArrowUpDown, X, Award } from "lucide-react";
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

export default function CertificationsTab({ certifications, loading, fetchData, setAlert }: CertificationsTabProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm]           = useState(emptyForm);

  const inputCls = "w-full bg-white dark:bg-[#111827] border border-gray-300 dark:border-gray-600 rounded-xl px-4 py-2.5 text-sm text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 transition-all";
  const labelCls = "block text-xs font-semibold uppercase tracking-wide mb-1.5 text-gray-500 dark:text-gray-400";

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setAlert(null);
    const url    = editingId ? `/api/certifications/${editingId}` : "/api/certifications";
    const method = editingId ? "PUT" : "POST";
    try {
      const res  = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, order: Number(form.order) }),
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
    setForm({ title: c.title, issuer: c.issuer, date: c.date || "", link: c.link, featured: c.featured, order: c.order ?? 0 });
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

  const cancelEdit = () => { setEditingId(null); setForm(emptyForm); };

  const sorted = [...certifications].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  return (
    <div className="w-full space-y-8">

      {/* ── Page header ───────────────────────────────────────────────── */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2.5">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-indigo-100 dark:bg-indigo-950/60">
              <Award className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            </span>
            Certifications
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Manage credentials and certificates shown on your portfolio.
          </p>
        </div>
        {certifications.length > 0 && (
          <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 text-sm font-semibold">
            {certifications.length} {certifications.length === 1 ? "cert" : "certs"}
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
                  {editingId ? "Edit Certification" : "Add Certification"}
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
                <label className={labelCls}>Certification Title *</label>
                <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. AWS Certified Solutions Architect" className={inputCls} />
              </div>

              <div>
                <label className={labelCls}>Issuer *</label>
                <input required value={form.issuer} onChange={(e) => setForm({ ...form, issuer: e.target.value })} placeholder="e.g. Amazon Web Services" className={inputCls} />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>Date (optional)</label>
                  <input value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} placeholder="e.g. Aug 2024" className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Display Order</label>
                  <input type="number" min={0} value={form.order} onChange={(e) => setForm({ ...form, order: Number(e.target.value) })} placeholder="0" className={inputCls} />
                </div>
              </div>

              <div>
                <label className={labelCls}>Credential Link *</label>
                <input required value={form.link} onChange={(e) => setForm({ ...form, link: e.target.value })} placeholder="https://drive.google.com/…" className={inputCls} />
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-1.5">Google Drive URL or direct credential link.</p>
              </div>

              <div className="flex items-center gap-2.5">
                <input type="checkbox" id="cfeat" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} className="w-4 h-4 accent-indigo-600 cursor-pointer rounded" />
                <label htmlFor="cfeat" className="text-sm text-gray-700 dark:text-gray-300 cursor-pointer">Mark as featured</label>
              </div>

              <div className="flex gap-3 pt-1">
                <button type="submit" className="flex-1 inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white font-medium py-2.5 px-4 rounded-xl transition-all cursor-pointer shadow-sm">
                  {editingId ? <Edit2 className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  {editingId ? "Update Certification" : "Save Certification"}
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
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-gray-700 dark:text-gray-300">
              All Certifications
              {certifications.length > 0 && (
                <span className="ml-2 text-sm font-normal text-gray-400 dark:text-gray-500">({certifications.length})</span>
              )}
            </h2>
            {certifications.length > 0 && (
              <span className="flex items-center gap-1 text-xs text-gray-400 dark:text-gray-500 font-medium">
                <ArrowUpDown className="w-3.5 h-3.5" /> Sorted by order
              </span>
            )}
          </div>

          {loading ? (
            <div className="space-y-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-24 rounded-2xl bg-gray-100 dark:bg-gray-800 animate-pulse" />
              ))}
            </div>
          ) : sorted.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-2xl text-center">
              <span className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 mb-4">
                <Award className="w-7 h-7 text-indigo-300 dark:text-indigo-700" />
              </span>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">No certifications yet</p>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">Add your first credential using the form.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {sorted.map((c, idx) => {
                const isEditing = editingId === c._id;
                return (
                  <div key={c._id} className={`border rounded-2xl p-5 transition-all duration-200 ${
                    isEditing
                      ? "border-indigo-300 dark:border-indigo-700 bg-indigo-50/40 dark:bg-indigo-950/20 shadow-md ring-2 ring-indigo-200/40 dark:ring-indigo-800/40"
                      : "border-stone-200 dark:border-gray-700 bg-white dark:bg-[#192231] hover:border-indigo-200 dark:hover:border-indigo-800 hover:shadow-md"
                  }`}>
                    <div className="flex items-start gap-4">
                      {/* Order badge */}
                      <div className="flex-shrink-0 w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 flex items-center justify-center">
                        <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{c.order ?? idx}</span>
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className="font-semibold text-sm text-gray-900 dark:text-white">{c.title}</span>
                          {c.featured && (
                            <span className="text-[10px] font-bold bg-[#426b91]/10 dark:bg-[#426b91]/20 text-[#355875] dark:text-[#9ab0c7] border border-[#9ab0c7]/40 dark:border-[#426b91]/40 px-2 py-0.5 rounded-full">
                              Featured
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-2.5">
                          {c.issuer}
                          {c.date && <span className="ml-1.5 text-gray-400 dark:text-gray-500">· {c.date}</span>}
                        </p>
                        <a href={c.link} target="_blank" rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#426b91] dark:text-[#9ab0c7] hover:text-[#355875] dark:hover:text-white transition-colors">
                          View Credential <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>

                      <div className="flex flex-col gap-1.5 flex-shrink-0">
                        <button onClick={() => handleEdit(c)} title="Edit" className="p-2 rounded-lg text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 transition-all cursor-pointer">
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleDelete(c._id)} title="Delete" className="p-2 rounded-lg text-gray-400 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-all cursor-pointer">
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
