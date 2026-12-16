"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Plus, Edit2, Trash2 } from "lucide-react";
import { formatGoogleDriveUrl } from "@/lib/gdrive";
import { SkillItem, AlertState } from "./types";

interface SkillsTabProps {
  skills: SkillItem[];
  loading: boolean;
  fetchData: () => void;
  setAlert: (alert: AlertState | null) => void;
}

export default function SkillsTab({
  skills,
  loading,
  fetchData,
  setAlert,
}: SkillsTabProps) {
  const [editingSkillId, setEditingSkillId] = useState<string | null>(null);
  const [skillForm, setSkillForm] = useState({ name: "" });

  const cardBg = "bg-white border-gray-200 shadow-sm";
  const inputCls =
    "w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:border-indigo-500";
  const labelCls = "block text-xs font-semibold uppercase mb-1.5 text-gray-500";
  const textPrimary = "text-gray-900";
  const textMuted = "text-gray-500";
  const emptyBox = "border-gray-300 text-gray-400";

  const handleSaveSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    setAlert(null);
    const url = editingSkillId ? `/api/skills/${editingSkillId}` : "/api/skills";
    const method = editingSkillId ? "PUT" : "POST";
    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: skillForm.name }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      setAlert({ type: "success", text: editingSkillId ? "Skill updated!" : "Skill created!" });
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

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className={`lg:col-span-5 border rounded-2xl p-6 h-fit ${cardBg}`}>
        <h2 className={`text-lg font-semibold mb-6 flex items-center gap-2 ${textPrimary}`}>
          {editingSkillId ? <Edit2 className="w-5 h-5 text-indigo-600" /> : <Plus className="w-5 h-5 text-indigo-600" />}
          {editingSkillId ? "Edit Skill" : "Add New Skill"}
        </h2>
        <form onSubmit={handleSaveSkill} className="space-y-4">
          <div>
            <label className={labelCls}>Skill Name *</label>
            <input
              required
              value={skillForm.name}
              onChange={(e) => setSkillForm({ name: e.target.value })}
              placeholder="e.g. React.js"
              className={inputCls}
            />
          </div>
          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-2.5 px-4 rounded-xl transition-all cursor-pointer shadow-sm"
            >
              {editingSkillId ? "Update Skill" : "Save Skill"}
            </button>
            {editingSkillId && (
              <button
                type="button"
                onClick={() => {
                  setEditingSkillId(null);
                  setSkillForm({ name: "" });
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
        <h2 className={`text-lg font-semibold mb-4 ${textPrimary}`}>Existing Skills</h2>
        {loading ? (
          <p className={textMuted}>Loading...</p>
        ) : skills.length === 0 ? (
          <div className={`p-8 border border-dashed rounded-2xl text-center ${emptyBox}`}>No skills yet.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {skills.map((s) => (
              <div key={s._id} className={`border rounded-xl p-4 flex items-center justify-between ${cardBg}`}>
                <div className="flex items-center gap-3">
                  {s.iconUrl ? (
                    <Image
                      src={formatGoogleDriveUrl(s.iconUrl)}
                      alt={s.name}
                      width={40}
                      height={40}
                      sizes="40px"
                      unoptimized
                      className="w-10 h-10 object-contain rounded-lg border p-1"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-lg bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-sm">
                      {s.name.substring(0, 2).toUpperCase()}
                    </div>
                  )}
                  <div>
                    <h3 className={`font-semibold text-sm ${textPrimary}`}>{s.name}</h3>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEditSkill(s)}
                    className="p-2 rounded-lg text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all cursor-pointer"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteSkill(s._id)}
                    className="p-2 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-all cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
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
