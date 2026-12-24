"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Plus, Edit2, Trash2, ImageIcon, Sparkles, FolderGit2, X } from "lucide-react";
import { formatGoogleDriveUrl } from "@/lib/gdrive";
import { createProjectSlug } from "@/lib/project-slug";
import { ProjectItem, AlertState } from "./types";

interface ProjectsTabProps {
  projects: ProjectItem[];
  loading: boolean;
  fetchData: () => void;
  setAlert: (alert: AlertState | null) => void;
}

const emptyForm = {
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
};

export default function ProjectsTab({ projects, loading, fetchData, setAlert }: ProjectsTabProps) {
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [projectForm, setProjectForm] = useState(emptyForm);

  const inputCls = "w-full bg-white dark:bg-[#111827] border border-gray-300 dark:border-gray-600 rounded-xl px-4 py-2.5 text-sm text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 transition-all";
  const labelCls = "block text-xs font-semibold uppercase tracking-wide mb-1.5 text-gray-500 dark:text-gray-400";

  const thumbPreview = formatGoogleDriveUrl(projectForm.thumbnailUrl);

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setAlert(null);
    const url    = editingProjectId ? `/api/projects/${editingProjectId}` : "/api/projects";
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
      setProjectForm(emptyForm);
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

  const cancelEdit = () => { setEditingProjectId(null); setProjectForm(emptyForm); };

  return (
    <div className="w-full space-y-8">

      {/* ── Page header ───────────────────────────────────────────────── */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2.5">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-indigo-100 dark:bg-indigo-950/60">
              <FolderGit2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            </span>
            Projects
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Manage the projects displayed on your portfolio.
          </p>
        </div>
        {projects.length > 0 && (
          <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 text-sm font-semibold">
            {projects.length} {projects.length === 1 ? "project" : "projects"}
          </span>
        )}
      </div>

      {/* ── Two-column layout ─────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

        {/* ── Sticky form ─────────────────────────────────────────────── */}
        <div className="lg:col-span-5 lg:sticky lg:top-8">
          <div className={`rounded-2xl border overflow-hidden shadow-sm ${
            editingProjectId
              ? "border-indigo-200 dark:border-indigo-800 bg-indigo-50/40 dark:bg-indigo-950/20"
              : "border-stone-200 dark:border-gray-700 bg-white dark:bg-[#192231]"
          }`}>
            {/* Card header */}
            <div className={`px-6 py-4 border-b flex items-center justify-between ${
              editingProjectId
                ? "border-indigo-200 dark:border-indigo-800 bg-indigo-100/60 dark:bg-indigo-950/40"
                : "border-stone-200 dark:border-gray-700 bg-stone-50 dark:bg-[#1e2d40]"
            }`}>
              <div className="flex items-center gap-2.5">
                <span className={`inline-flex items-center justify-center w-7 h-7 rounded-lg ${
                  editingProjectId ? "bg-indigo-200 dark:bg-indigo-900" : "bg-indigo-100 dark:bg-indigo-950/60"
                }`}>
                  {editingProjectId
                    ? <Edit2 className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                    : <Plus  className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />}
                </span>
                <h2 className="text-sm font-semibold text-gray-800 dark:text-gray-100">
                  {editingProjectId ? "Edit Project" : "Add New Project"}
                </h2>
              </div>
              {editingProjectId && (
                <button type="button" onClick={cancelEdit} aria-label="Cancel" className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors cursor-pointer">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Form */}
            <form onSubmit={handleSaveProject} className="px-6 py-5 space-y-4">
              <div>
                <label className={labelCls}>Title *</label>
                <input required value={projectForm.title} onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })} placeholder="e.g. AI Portfolio Platform" className={inputCls} />
              </div>

              <div>
                <label className={labelCls}>Project Slug</label>
                <input value={projectForm.slug} onChange={(e) => setProjectForm({ ...projectForm, slug: e.target.value })} placeholder="Generated from title if left blank" className={inputCls} />
              </div>

              <div>
                <label className={labelCls}>Thumbnail URL *</label>
                <input required value={projectForm.thumbnailUrl} onChange={(e) => setProjectForm({ ...projectForm, thumbnailUrl: e.target.value })} placeholder="Google Drive or image URL" className={inputCls} />
                <p className="text-xs mt-1 text-gray-400 dark:text-gray-500">Paste a shareable Google Drive link – auto-converts to thumbnail.</p>
              </div>

              {projectForm.thumbnailUrl && (
                <div className="p-3 border border-stone-200 dark:border-gray-700 rounded-xl bg-stone-50 dark:bg-[#1e2d40]">
                  <span className="text-xs font-semibold flex items-center gap-1.5 mb-2 text-gray-500 dark:text-gray-400">
                    <ImageIcon className="w-3.5 h-3.5 text-indigo-500" /> Preview
                  </span>
                  <div className="aspect-video rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800">
                    <Image src={thumbPreview} alt="preview" width={560} height={315} sizes="(max-width: 1024px) 100vw, 560px" unoptimized className="w-full h-full object-cover"
                      onError={(e) => { (e.target as HTMLElement).style.display = "none"; }} />
                  </div>
                </div>
              )}

              <div>
                <label className={labelCls}>Description *</label>
                <textarea required rows={3} value={projectForm.description} onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })} placeholder="Project summary…" className={inputCls} />
              </div>

              {/* Case study */}
              <div className="space-y-4 rounded-xl border border-dashed border-gray-300 dark:border-gray-600 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">Case Study Details</p>
                <div>
                  <label className={labelCls}>Problem</label>
                  <textarea rows={2} value={projectForm.problem} onChange={(e) => setProjectForm({ ...projectForm, problem: e.target.value })} placeholder="What problem did this project solve?" className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Approach</label>
                  <textarea rows={2} value={projectForm.approach} onChange={(e) => setProjectForm({ ...projectForm, approach: e.target.value })} placeholder="Describe the approach you took." className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Result</label>
                  <textarea rows={2} value={projectForm.result} onChange={(e) => setProjectForm({ ...projectForm, result: e.target.value })} placeholder="What was the outcome?" className={inputCls} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>Category</label>
                  <select value={projectForm.category} onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value })} className={inputCls}>
                    <option>Web App</option>
                    <option>Mobile App</option>
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Tags (comma separated)</label>
                  <input value={projectForm.tags} onChange={(e) => setProjectForm({ ...projectForm, tags: e.target.value })} placeholder="React, Node.js" className={inputCls} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>Demo URL</label>
                  <input type="url" value={projectForm.demoUrl} onChange={(e) => setProjectForm({ ...projectForm, demoUrl: e.target.value })} placeholder="https://…" className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>GitHub URL</label>
                  <input type="url" value={projectForm.githubUrl} onChange={(e) => setProjectForm({ ...projectForm, githubUrl: e.target.value })} placeholder="https://github.com/…" className={inputCls} />
                </div>
              </div>

              <div className="flex items-center gap-2.5 pt-1">
                <input type="checkbox" id="pfeat" checked={projectForm.featured} onChange={(e) => setProjectForm({ ...projectForm, featured: e.target.checked })} className="w-4 h-4 accent-indigo-600 cursor-pointer rounded" />
                <label htmlFor="pfeat" className="text-sm text-gray-700 dark:text-gray-300 cursor-pointer">Feature on showcase</label>
              </div>

              <div className="flex gap-3 pt-1">
                <button type="submit" className="flex-1 inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white font-medium py-2.5 px-4 rounded-xl transition-all cursor-pointer shadow-sm">
                  {editingProjectId ? <Edit2 className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  {editingProjectId ? "Update Project" : "Save Project"}
                </button>
                {editingProjectId && (
                  <button type="button" onClick={cancelEdit} className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all cursor-pointer">
                    <X className="w-4 h-4" /> Cancel
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* ── Projects grid ───────────────────────────────────────────── */}
        <div className="lg:col-span-7">
          <h2 className="text-base font-semibold text-gray-700 dark:text-gray-300 mb-4">
            All Projects
            {projects.length > 0 && (
              <span className="ml-2 text-sm font-normal text-gray-400 dark:text-gray-500">({projects.length})</span>
            )}
          </h2>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="rounded-2xl bg-gray-100 dark:bg-gray-800 animate-pulse aspect-[4/3]" />
              ))}
            </div>
          ) : projects.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-2xl text-center">
              <span className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 mb-4">
                <FolderGit2 className="w-7 h-7 text-indigo-300 dark:text-indigo-700" />
              </span>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">No projects yet</p>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">Add your first project using the form.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {projects.map((p) => {
                const isEditing = editingProjectId === p._id;
                return (
                  <div key={p._id} className={`border rounded-2xl overflow-hidden flex flex-col group transition-all duration-200 ${
                    isEditing
                      ? "border-indigo-300 dark:border-indigo-700 shadow-md ring-2 ring-indigo-200/40 dark:ring-indigo-800/40"
                      : "border-stone-200 dark:border-gray-700 bg-white dark:bg-[#192231] hover:border-indigo-200 dark:hover:border-indigo-800 hover:shadow-md"
                  }`}>
                    {/* Thumbnail */}
                    <div className="relative aspect-video bg-gray-100 dark:bg-gray-800 overflow-hidden">
                      <Image
                        src={formatGoogleDriveUrl(p.thumbnailUrl)}
                        alt={p.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        unoptimized
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      {p.featured && (
                        <span className="absolute top-2 right-2 bg-[#426b91] text-white font-bold text-[10px] uppercase px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
                          <Sparkles className="w-3 h-3" /> Featured
                        </span>
                      )}
                    </div>

                    {/* Body */}
                    <div className="p-4 flex-1 flex flex-col justify-between bg-white dark:bg-[#192231]">
                      <div>
                        <h3 className="font-bold text-base text-gray-900 dark:text-white">{p.title}</h3>
                        <p className="text-xs mt-1 line-clamp-2 text-gray-500 dark:text-gray-400">{p.description}</p>
                        <div className="flex flex-wrap gap-1.5 mt-3">
                          {p.tags?.map((t, i) => (
                            <span key={i} className="bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800 text-[10px] font-medium px-2 py-0.5 rounded-md">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-4 mt-4 border-t border-stone-200 dark:border-gray-700">
                        <span className="text-[11px] font-medium text-gray-500 dark:text-gray-400">{p.category}</span>
                        <div className="flex gap-2">
                          <button onClick={() => handleEditProject(p)} title="Edit" className="p-2 rounded-lg text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 transition-all cursor-pointer">
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button onClick={() => handleDeleteProject(p._id)} title="Delete" className="p-2 rounded-lg text-gray-400 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-all cursor-pointer">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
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
