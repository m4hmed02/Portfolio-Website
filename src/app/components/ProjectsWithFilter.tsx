"use client";

import { motion } from "motion/react";
import Image from "next/image";
import {
  ExternalLink,
  Github,
  ChevronDown,
  ChevronUp,
  Loader2,
  Layers,
  Star,
} from "lucide-react";
import { useState } from "react";
import { formatGoogleDriveUrl } from "@/lib/gdrive";
import type { ProjectData } from "@/lib/portfolio-data";
import { ExpandableText } from "./ExpandableText";

type Project = ProjectData;

/* ─── Image with skeleton loader ─────────────────────────── */
function ProjectImage({ src, alt }: { src: string; alt: string }) {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">("loading");
  const formatted = formatGoogleDriveUrl(src);

  return (
    <div className="w-full h-full relative">
      {status === "loading" && (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-stone-100 to-blue-50 dark:from-[#202d3f] dark:to-[#111827]">
        <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950/50 flex items-center justify-center">
          <Loader2 className="w-5 h-5 text-[#426b91] dark:text-[#9ab0c7] animate-spin" />
          </div>
        </div>
      )}
      {status === "error" && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-stone-100 to-blue-50 dark:from-[#202d3f] dark:to-[#111827]">
          <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-950/50 flex items-center justify-center">
            <Layers className="w-6 h-6 text-[#426b91] dark:text-[#9ab0c7]" />
          </div>
          <span className="text-xs text-gray-400 dark:text-gray-500">No preview</span>
        </div>
      )}
      <Image
        src={formatted}
        alt={alt}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
        loading="lazy"
        unoptimized
        className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-105 ${
          status === "loaded" ? "opacity-100" : "opacity-0"
        }`}
        onLoad={() => setStatus("loaded")}
        onError={() => setStatus("error")}
      />
    </div>
  );
}

/* ─── Project Card ────────────────────────────────────────── */
function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="flex flex-col h-full bg-white dark:bg-[#192231] rounded-3xl border border-stone-200 dark:border-gray-700 overflow-hidden group shadow-sm hover:shadow-xl hover:border-[#9ab0c7] dark:hover:border-[#426b91] transition-all duration-200"
    >
      {/* Thumbnail */}
      <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-stone-100 to-blue-50 dark:from-[#202d3f] dark:to-[#111827] flex-shrink-0">
        <ProjectImage src={project.thumbnailUrl} alt={project.title} />

        {/* Featured badge */}
        {project.featured && (
          <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-lg border border-white/70 bg-white/90 px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wide text-[#355875] shadow-md backdrop-blur-sm">
            <Star className="w-3 h-3 fill-current" />
            Featured
          </span>
        )}

        {/* Category pill */}
        <span className="absolute bottom-3 left-3 inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-semibold bg-[#426b91]/95 text-white backdrop-blur-sm">
          {project.category}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-6">
        <h3
          className="text-lg font-bold text-gray-900 dark:text-white mb-2 leading-snug line-clamp-2"
          style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
        >
          <a href={`/projects/${project.slug}`} className="transition-colors hover:text-[#426b91] dark:hover:text-[#9ab0c7]">
            {project.title}
          </a>
        </h3>

        <ExpandableText
          text={project.description}
          lines={3}
          moreBelow
          className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed"
          style={{ fontFamily: "var(--font-manrope), sans-serif" }}
        />

        {/* Tags */}
        {project.tags?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 bg-blue-50 dark:bg-blue-950/40 text-[#355875] dark:text-blue-200 border border-blue-100 dark:border-blue-900 rounded-full text-[11px] font-semibold"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Spacer */}
        <div className="flex-1" />

        {/* Action buttons */}
        <div className="flex gap-2 pt-2 sm:gap-3">
          {project.demoUrl ? (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 min-w-0 flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-xl bg-[#426b91] px-2.5 py-2 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#355875] hover:shadow-lg sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm"
            >
              <ExternalLink className="w-4 h-4" />
              Live Demo
            </a>
          ) : (
            <div className="flex min-h-11 min-w-0 flex-1 items-center justify-center whitespace-nowrap rounded-xl border border-dashed border-stone-200 bg-stone-50 px-2.5 py-2 text-xs font-medium text-gray-400 dark:border-gray-700 dark:bg-[#111827] dark:text-gray-500 sm:px-4 sm:py-2.5 sm:text-sm">
              Demo soon
            </div>
          )}
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 min-w-0 flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-xl border border-stone-200 bg-white px-2.5 py-2 text-xs font-semibold text-gray-900 transition-all duration-200 hover:border-[#9ab0c7] hover:bg-stone-50 dark:border-gray-700 dark:bg-[#202d3f] dark:text-white dark:hover:bg-[#28374b] sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm"
            >
              <Github className="w-4 h-4" />
              Code
            </a>
          ) : (
            <div className="flex min-h-11 min-w-0 flex-1 items-center justify-center whitespace-nowrap rounded-xl border border-dashed border-stone-200 bg-stone-50 px-2.5 py-2 text-xs font-medium text-gray-400 dark:border-gray-700 dark:bg-[#111827] dark:text-gray-500 sm:px-4 sm:py-2.5 sm:text-sm">
              Private
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Main Section ────────────────────────────────────────── */
export function ProjectsWithFilter({
  initialProjects = [],
}: {
  initialProjects?: ProjectData[];
}) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [projects] = useState<Project[]>(initialProjects);
  const [showAll, setShowAll] = useState(false);

  const filters = [
    { id: "all", label: "All Projects" },
    { id: "web app", label: "Web App" },
    { id: "mobile app", label: "Mobile App" },
  ];

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter(
          (p) => p.category?.toLowerCase() === activeFilter.toLowerCase()
        );

  // Collapse the grid when the selected category changes.
  const handleFilter = (id: string) => {
    setActiveFilter(id);
    setShowAll(false);
  };

  const visibleProjects = showAll
    ? filteredProjects
    : filteredProjects.slice(0, 3);

  return (
    <section
      id="projects"
      className="py-24 bg-stone-50 dark:bg-[#111827] relative overflow-hidden"
    >
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-7xl mx-auto"
        >
          {/* Heading */}
          <div className="text-center mb-10">
            <h2
              className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight"
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
            >
              Featured Projects
            </h2>
            <p
              className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
              style={{ fontFamily: "var(--font-manrope), sans-serif" }}
            >
              Showcasing my expertise in building scalable web applications
            </p>
          </div>

          {/* Filter buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => handleFilter(filter.id)}
                aria-pressed={activeFilter === filter.id}
                className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer ${
                  activeFilter === filter.id
                      ? "bg-[#426b91] text-white shadow-sm"
                      : "bg-white dark:bg-[#192231] text-gray-700 dark:text-gray-300 border border-stone-200 dark:border-gray-700 hover:border-[#9ab0c7] dark:hover:border-[#426b91] hover:text-[#355875] dark:hover:text-[#9ab0c7]"
                  } focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#426b91] dark:focus-visible:outline-blue-300`}
                style={{ fontFamily: "var(--font-manrope), sans-serif" }}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* Loading */}
          {/* Empty states */}
          {projects.length === 0 && (
            <div className="max-w-2xl mx-auto text-center py-14 sm:py-16 px-6 flex flex-col items-center gap-3 rounded-3xl border border-dashed border-stone-300 dark:border-gray-700 bg-white/70 dark:bg-[#192231]/70">
              <div className="w-16 h-16 rounded-2xl bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900 flex items-center justify-center">
                <Layers className="w-8 h-8 text-[#426b91] dark:text-[#9ab0c7]" />
              </div>
              <p className="font-semibold text-gray-800 dark:text-gray-100">Projects are on the way</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">I&apos;m preparing a showcase of selected work. Check back soon.</p>
            </div>
          )}

          {projects.length > 0 && filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-500 dark:text-gray-400">No projects found in this category.</p>
            </div>
          )}

          {/* Projects grid */}
          {filteredProjects.length > 0 && (
            <>
              <div
                id="project-grid"
                className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
              >
                {visibleProjects.map((project) => (
                  <ProjectCard key={project._id} project={project} />
                ))}
              </div>

              {filteredProjects.length > 3 && (
                <div className="mt-10 flex justify-center">
                  <button
                    type="button"
                    aria-expanded={showAll}
                    aria-controls="project-grid"
                    onClick={() => setShowAll((current) => !current)}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#426b91] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#355875] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#426b91] dark:focus-visible:outline-blue-300"
                  >
                    {showAll ? "See Less" : "See More"}
                    {showAll ? (
                      <ChevronUp aria-hidden="true" className="h-4 w-4" />
                    ) : (
                      <ChevronDown aria-hidden="true" className="h-4 w-4" />
                    )}
                  </button>
                </div>
              )}
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
}
