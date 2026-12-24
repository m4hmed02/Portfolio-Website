"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Plus, Edit2, Trash2, X, Cpu } from "lucide-react";
import { formatGoogleDriveUrl } from "@/lib/gdrive";
import { SkillItem, AlertState } from "./types";

interface SkillsTabProps {
  skills: SkillItem[];
  loading: boolean;
  fetchData: () => void;
  setAlert: (alert: AlertState | null) => void;
}

export default function SkillsTab({ skills, loading, fetchData, setAlert }: SkillsTabProps) {
  const [editingSkillId, setEditingSkillId] = useState<string | null>(null);
  const [skillForm, setSkillForm] = useState({ name: "" });

  const inputCls = "w-full bg-white dark:bg-[#111827] border border-gray-300 dark:border-gray-600 rounded-xl px-4 py-2.5 text-sm text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 transition-all";
  const labelCls = "block text-xs font-semibold uppercase tracking-wide mb-1.5 text-gray-500 dark:text-gray-400";

  const handleSaveSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    setAlert(null);
    const url    = editingSkillId ? `/api/skills/${editingSkillId}` : "/api/skills";
    const method = editingSkillId ? "PUT" : "POST";
    try {
      const res  = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: skillForm.name }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      setAlert({ type: "success", text: editingSkillId ? "Skill updated!" : "Skill added!" });
      setSkillForm({ name: "" });
      setEditingSkillId(null);
      fetchData();
    } catch (err: any) {
      setAlert({ type: "error", text: err.message });
    }
  };

  const handleEditSkill = (s: SkillItem) => {
    setEditingSkillId(s._id);
    setSkillForm({ name: s.name });
  };

  const handleDeleteSkill = async (id: string) => {
    if (!confirm("Delete this skill?")) return;
    try {
      const res = await fetch(`/api/skills/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed");
      setAlert({ type: "success", text: "Skill deleted." });
      fetchData();
    } catch (err: any) {
      setAlert({ type: "error", text: err.message });
    }
  };

  const cancelEdit = () => { setEditingSkillId(null); setSkillForm({ name: "" }); };

  return (
    <div className="w-full space-y-8">

      {/* ── Page header ───────────────────────────────────────────────── */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2.5">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-indigo-100 dark:bg-indigo-950/60">
              <Cpu className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            </span>
            Skills
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Manage the technologies and tools shown on your portfolio.
          </p>
        </div>
        {skills.length > 0 && (
          <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 text-sm font-semibold">
            {skills.length} {skills.length === 1 ? "skill" : "skills"}
          </span>
        )}
      </div>

      {/* ── Add / Edit form ───────────────────────────────────────────── */}
      <div className={`w-full rounded-2xl border overflow-hidden shadow-sm ${
        editingSkillId
          ? "border-indigo-200 dark:border-indigo-800 bg-indigo-50/40 dark:bg-indigo-950/20"
          : "border-stone-200 dark:border-gray-700 bg-white dark:bg-[#192231]"
      }`}>
        {/* Card header */}
        <div className={`px-6 py-4 border-b flex items-center justify-between ${
          editingSkillId
            ? "border-indigo-200 dark:border-indigo-800 bg-indigo-100/60 dark:bg-indigo-950/40"
            : "border-stone-200 dark:border-gray-700 bg-stone-50 dark:bg-[#1e2d40]"
        }`}>
          <div className="flex items-center gap-2.5">
            <span className={`inline-flex items-center justify-center w-7 h-7 rounded-lg ${
              editingSkillId ? "bg-indigo-200 dark:bg-indigo-900" : "bg-indigo-100 dark:bg-indigo-950/60"
            }`}>
              {editingSkillId
                ? <Edit2 className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                : <Plus  className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />}
            </span>
            <h2 className="text-sm font-semibold text-gray-800 dark:text-gray-100">
              {editingSkillId ? "Edit Skill" : "Add New Skill"}
            </h2>
          </div>
          {editingSkillId && (
            <button type="button" onClick={cancelEdit} aria-label="Cancel" className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Form body */}
        <form onSubmit={handleSaveSkill} className="px-6 py-5">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1">
              <label className={labelCls}>Skill Name *</label>
              <input
                required
                value={skillForm.name}
                onChange={(e) => setSkillForm({ name: e.target.value })}
                placeholder="e.g. React.js, TypeScript, Node.js…"
                className={inputCls}
              />
            </div>
            <div className="flex items-end gap-2">
              <button type="submit" className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white font-medium py-2.5 px-5 rounded-xl transition-all cursor-pointer shadow-sm whitespace-nowrap">
                {editingSkillId ? <Edit2 className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                {editingSkillId ? "Update Skill" : "Save Skill"}
              </button>
              {editingSkillId && (
                <button type="button" onClick={cancelEdit} className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all cursor-pointer whitespace-nowrap">
                  <X className="w-4 h-4" /> Cancel
                </button>
              )}
            </div>
          </div>
        </form>
      </div>

      {/* ── Skills grid ───────────────────────────────────────────────── */}
      <div>
        <h2 className="text-base font-semibold text-gray-700 dark:text-gray-300 mb-4">
          All Skills
          {skills.length > 0 && (
            <span className="ml-2 text-sm font-normal text-gray-400 dark:text-gray-500">({skills.length})</span>
          )}
        </h2>

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="h-20 rounded-2xl bg-gray-100 dark:bg-gray-800 animate-pulse" />
            ))}
          </div>
        ) : skills.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-2xl text-center">
            <span className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 mb-4">
              <Cpu className="w-7 h-7 text-indigo-300 dark:text-indigo-700" />
            </span>
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">No skills yet</p>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">Add your first skill using the form above.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
            {skills.map((s) => (
              <div
                key={s._id}
                className={`group relative flex flex-col items-center justify-center gap-2.5 p-4 rounded-2xl border transition-all duration-200 cursor-default ${
                  editingSkillId === s._id
                    ? "border-indigo-300 dark:border-indigo-700 bg-indigo-50 dark:bg-indigo-950/30 shadow-md ring-2 ring-indigo-200/40 dark:ring-indigo-800/40"
                    : "border-stone-200 dark:border-gray-700 bg-white dark:bg-[#192231] hover:border-indigo-200 dark:hover:border-indigo-800 hover:shadow-md"
                }`}
              >
                {s.iconUrl ? (
                  <Image src={formatGoogleDriveUrl(s.iconUrl)} alt={s.name} width={40} height={40} sizes="40px" unoptimized className="w-10 h-10 object-contain" />
                ) : (
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-sm">
                    {s.name.substring(0, 2).toUpperCase()}
                  </div>
                )}
                <span className="text-xs font-semibold text-center text-gray-700 dark:text-gray-300 leading-tight line-clamp-2">
                  {s.name}
                </span>
                {/* Hover actions */}
                <div className="absolute inset-x-0 bottom-0 flex justify-center gap-1.5 pb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                  <button onClick={() => handleEditSkill(s)} title="Edit"
                    className="p-1.5 rounded-lg bg-white dark:bg-[#202d3f] border border-gray-200 dark:border-gray-600 text-gray-500 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-300 dark:hover:border-indigo-600 shadow-sm transition-all cursor-pointer">
                    <Edit2 className="w-3 h-3" />
                  </button>
                  <button onClick={() => handleDeleteSkill(s._id)} title="Delete"
                    className="p-1.5 rounded-lg bg-white dark:bg-[#202d3f] border border-gray-200 dark:border-gray-600 text-gray-500 hover:text-red-500 dark:hover:text-red-400 hover:border-red-200 dark:hover:border-red-800 shadow-sm transition-all cursor-pointer">
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
