"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Plus, Edit2, Trash2, ImageIcon, Sparkles } from "lucide-react";
import { formatGoogleDriveUrl } from "@/lib/gdrive";
import { createProjectSlug } from "@/lib/project-slug";
import { ProjectItem, AlertState } from "./types";

interface ProjectsTabProps {
  projects: ProjectItem[];
  loading: boolean;
  fetchData: () => void;
  setAlert: (alert: AlertState | null) => void;
}

export default function ProjectsTab({
  projects,
  loading,
  fetchData,
  setAlert,
}: ProjectsTabProps) {
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [projectForm, setProjectForm] = useState({
    title: "",
    slug: "",
    description: "",
    thumbnailUrl: "",
    tags: "",
    category: "Web App",
    demoUrl: "",
    githubUrl: "",
    featured: false,
    problem: "",
    approach: "",
    result: "",
  });

  const cardBg = "bg-white border-gray-200 shadow-sm";
  const inputCls =
    "w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:border-indigo-500";
  const labelCls = "block text-xs font-semibold uppercase mb-1.5 text-gray-500";
  const textPrimary = "text-gray-900";
  const textMuted = "text-gray-500";
  const divider = "border-gray-200";
  const emptyBox = "border-gray-300 text-gray-400";
  const hoverRow = "hover:border-gray-300 hover:shadow-md";

  const thumbPreview = formatGoogleDriveUrl(projectForm.thumbnailUrl);

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setAlert(null);
    const url = editingProjectId ? `/api/projects/${editingProjectId}` : "/api/projects";
    const method = editingProjectId ? "PUT" : "POST";
    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...projectForm,
          slug: projectForm.slug || createProjectSlug(projectForm.title),
          tags: projectForm.tags.split(",").map((t) => t.trim()).filter(Boolean),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      setAlert({ type: "success", text: editingProjectId ? "Project updated!" : "Project created!" });
      setProjectForm({
        title: "",
        slug: "",
        description: "",
        thumbnailUrl: "",
        tags: "",
        category: "Web App",
        demoUrl: "",
        githubUrl: "",
        featured: false,
        problem: "",
        approach: "",
        result: "",
      });
      setEditingProjectId(null);
      fetchData();
    } catch (err: any) {
      setAlert({ type: "error", text: err.message });
    }
  };

  const handleEditProject = (p: ProjectItem) => {
    setEditingProjectId(p._id);
    setProjectForm({
      title: p.title,
      slug: p.slug || createProjectSlug(p.title),
      description: p.description,
      thumbnailUrl: p.thumbnailUrl,
      tags: p.tags?.join(", ") || "",
      category: p.category || "Web App",
      demoUrl: p.demoUrl || "",
      githubUrl: p.githubUrl || "",
      featured: p.featured || false,
      problem: p.problem || "",
      approach: p.approach || "",
      result: p.result || "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDeleteProject = async (id: string) => {
    if (!confirm("Delete this project?")) return;
    try {
      const res = await fetch(`/api/projects/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed");
      setAlert({ type: "success", text: "Project deleted." });
      fetchData();
    } catch (err: any) {
      setAlert({ type: "error", text: err.message });
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className={`lg:col-span-5 border rounded-2xl p-6 h-fit ${cardBg}`}>
        <h2 className={`text-lg font-semibold mb-6 flex items-center gap-2 ${textPrimary}`}>
          {editingProjectId ? <Edit2 className="w-5 h-5 text-indigo-600" /> : <Plus className="w-5 h-5 text-indigo-600" />}
          {editingProjectId ? "Edit Project" : "Add New Project"}
        </h2>
        <form onSubmit={handleSaveProject} className="space-y-4">
          <div>
            <label className={labelCls}>Title *</label>
            <input
              required
              value={projectForm.title}
              onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
              placeholder="e.g. AI Portfolio Platform"
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Project slug</label>
            <input
              value={projectForm.slug}
              onChange={(e) => setProjectForm({ ...projectForm, slug: e.target.value })}
              placeholder="Generated from title if left blank"
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Thumbnail URL *</label>
            <input
              required
              value={projectForm.thumbnailUrl}
              onChange={(e) => setProjectForm({ ...projectForm, thumbnailUrl: e.target.value })}
              placeholder="Google Drive or image URL"
              className={inputCls}
            />
            <p className={`text-xs mt-1 ${textMuted}`}>Paste a shareable Google Drive link – auto-converts to thumbnail.</p>
          </div>
          {projectForm.thumbnailUrl && (
            <div className="p-3 border rounded-xl bg-gray-50 border-gray-200">
              <span className={`text-xs font-semibold flex items-center gap-1.5 mb-2 ${textMuted}`}>
                <ImageIcon className="w-3.5 h-3.5 text-indigo-600" /> Preview
              </span>
              <div className="aspect-video rounded-lg overflow-hidden bg-gray-100">
                <Image
                  src={thumbPreview}
                  alt="preview"
                  width={560}
                  height={315}
                  sizes="(max-width: 1024px) 100vw, 560px"
                  unoptimized
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = "none";
                  }}
                />
              </div>
            </div>
          )}
          <div>
            <label className={labelCls}>Description *</label>
            <textarea
              required
              rows={3}
              value={projectForm.description}
              onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
              placeholder="Project summary..."
              className={inputCls}
            />
          </div>
          <div className="space-y-4 rounded-xl border border-dashed border-gray-300 p-4">
            <p className={`text-xs font-semibold uppercase ${textMuted}`}>Case study details</p>
            <div>
              <label className={labelCls}>Problem</label>
              <textarea
                rows={2}
                value={projectForm.problem}
                onChange={(e) => setProjectForm({ ...projectForm, problem: e.target.value })}
                placeholder="Add the verified problem this project addressed."
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Approach</label>
              <textarea
                rows={2}
                value={projectForm.approach}
                onChange={(e) => setProjectForm({ ...projectForm, approach: e.target.value })}
                placeholder="Describe the actual approach you took."
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Result</label>
              <textarea
                rows={2}
                value={projectForm.result}
                onChange={(e) => setProjectForm({ ...projectForm, result: e.target.value })}
                placeholder="Add a result you can substantiate."
                className={inputCls}
              />
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className={labelCls}>Category</label>
              <select
                value={projectForm.category}
                onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value })}
                className={inputCls}
              >
                <option>Web App</option>
                <option>Mobile App</option>
              </select>
            </div>
            <div>
              <label className={labelCls}>Tags (comma separated)</label>
              <input
                value={projectForm.tags}
                onChange={(e) => setProjectForm({ ...projectForm, tags: e.target.value })}
                placeholder="React, Node.js"
                className={inputCls}
              />
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className={labelCls}>Demo URL</label>
              <input
                type="url"
                value={projectForm.demoUrl}
                onChange={(e) => setProjectForm({ ...projectForm, demoUrl: e.target.value })}
                placeholder="https://..."
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>GitHub URL</label>
              <input
                type="url"
                value={projectForm.githubUrl}
                onChange={(e) => setProjectForm({ ...projectForm, githubUrl: e.target.value })}
                placeholder="https://github.com/..."
                className={inputCls}
              />
            </div>
          </div>
          <div className="flex items-center gap-2 pt-1">
            <input
              type="checkbox"
              id="pfeat"
              checked={projectForm.featured}
              onChange={(e) => setProjectForm({ ...projectForm, featured: e.target.checked })}
              className="w-4 h-4 accent-indigo-600 cursor-pointer"
            />
            <label htmlFor="pfeat" className={`text-sm ${textPrimary} cursor-pointer`}>
              Feature on showcase
            </label>
          </div>
          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-2.5 px-4 rounded-xl transition-all cursor-pointer shadow-sm"
            >
              {editingProjectId ? "Update Project" : "Save Project"}
            </button>
            {editingProjectId && (
              <button
                type="button"
                onClick={() => {
                  setEditingProjectId(null);
                  setProjectForm({
                    title: "",
                    slug: "",
                    description: "",
                    thumbnailUrl: "",
                    tags: "",
                    category: "Web App",
                    demoUrl: "",
                    githubUrl: "",
                    featured: false,
                    problem: "",
                    approach: "",
                    result: "",
                  });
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
        <h2 className={`text-lg font-semibold mb-4 ${textPrimary}`}>Existing Projects</h2>
        {loading ? (
          <p className={textMuted}>Loading...</p>
        ) : projects.length === 0 ? (
          <div className={`p-8 border border-dashed rounded-2xl text-center ${emptyBox}`}>No projects yet.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {projects.map((p) => (
              <div key={p._id} className={`border rounded-2xl overflow-hidden flex flex-col group transition-all ${cardBg} ${hoverRow}`}>
                <div className="relative aspect-video bg-gray-100 overflow-hidden">
                  <Image
                    src={formatGoogleDriveUrl(p.thumbnailUrl)}
                    alt={p.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    unoptimized
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {p.featured && (
                    <span className="absolute top-2 right-2 bg-amber-500 text-white font-bold text-[10px] uppercase px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
                      <Sparkles className="w-3 h-3" /> Featured
                    </span>
                  )}
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className={`font-bold text-base ${textPrimary}`}>{p.title}</h3>
                    <p className={`text-xs mt-1 line-clamp-2 ${textMuted}`}>{p.description}</p>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {p.tags?.map((t, i) => (
                        <span key={i} className="bg-indigo-50 text-indigo-600 border border-indigo-200 text-[10px] font-medium px-2 py-0.5 rounded-md">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className={`flex items-center justify-between pt-4 mt-4 border-t ${divider}`}>
                    <span className={`text-[11px] font-medium ${textMuted}`}>{p.category}</span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditProject(p)}
                        className="p-2 rounded-lg text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all cursor-pointer"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteProject(p._id)}
                        className="p-2 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-all cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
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
