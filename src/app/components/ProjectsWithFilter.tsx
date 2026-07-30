"use client";

import { motion } from "motion/react";
import {
  ExternalLink,
  Github,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Layers,
  Star,
} from "lucide-react";
import { useState, useEffect, useCallback, useRef } from "react";
import { formatGoogleDriveUrl } from "@/lib/gdrive";

interface Project {
  _id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  tags: string[];
  category: string;
  demoUrl?: string;
  githubUrl?: string;
  featured: boolean;
  order: number;
}

/* ─── Image with skeleton loader ─────────────────────────── */
function ProjectImage({ src, alt }: { src: string; alt: string }) {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">("loading");
  const formatted = formatGoogleDriveUrl(src);

  return (
    <div className="w-full h-full relative">
      {status === "loading" && (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-gray-800 dark:to-gray-900">
          <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-900/40 flex items-center justify-center">
            <Loader2 className="w-5 h-5 text-indigo-500 dark:text-indigo-400 animate-spin" />
          </div>
        </div>
      )}
      {status === "error" && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-gray-800 dark:to-gray-900">
          <div className="w-12 h-12 rounded-xl bg-indigo-100 dark:bg-indigo-900/40 flex items-center justify-center">
            <Layers className="w-6 h-6 text-indigo-400 dark:text-indigo-500" />
          </div>
          <span className="text-xs text-gray-400 dark:text-gray-500">No preview</span>
        </div>
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={formatted}
        alt={alt}
        className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-105 ${
          status === "loaded" ? "opacity-100" : "opacity-0"
        }`}
        onLoad={() => setStatus("loaded")}
        onError={() => setStatus("error")}
      />
    </div>
  );
}

/* ─── Skeleton card ───────────────────────────────────────── */
function SkeletonCard() {
  return (
    <div className="flex flex-col bg-white dark:bg-gray-800/60 rounded-3xl border border-gray-100 dark:border-gray-700/50 overflow-hidden">
      <div className="h-52 bg-gradient-to-br from-indigo-50/60 to-purple-50/60 dark:from-gray-800 dark:to-gray-900 animate-pulse" />
      <div className="p-6 space-y-3">
        <div className="h-4 bg-gray-100 dark:bg-gray-700 rounded-lg animate-pulse w-1/3" />
        <div className="h-5 bg-gray-100 dark:bg-gray-700 rounded-lg animate-pulse" />
        <div className="h-4 bg-gray-100 dark:bg-gray-700 rounded-lg animate-pulse w-4/5" />
        <div className="flex gap-2 pt-1">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-6 w-16 bg-gray-100 dark:bg-gray-700 rounded-full animate-pulse" />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── Project Card ────────────────────────────────────────── */
function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="flex flex-col h-full bg-white dark:bg-gray-800/60 backdrop-blur-sm rounded-3xl border border-gray-100 dark:border-gray-700/50 overflow-hidden group transition-all duration-300 hover:border-indigo-200 dark:hover:border-indigo-700/50 hover:shadow-xl hover:shadow-indigo-50 dark:hover:shadow-none">
      {/* Thumbnail */}
      <div className="relative h-52 overflow-hidden bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-gray-800 dark:to-gray-900 flex-shrink-0">
        <ProjectImage src={project.thumbnailUrl} alt={project.title} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />

        {/* Featured badge */}
        {project.featured && (
          <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider bg-amber-400/95 text-white rounded-full shadow-sm">
            <Star className="w-3 h-3" />
            Featured
          </span>
        )}

        {/* Category pill */}
        <span className="absolute bottom-3 left-3 inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-semibold bg-indigo-600/90 text-white backdrop-blur-sm">
          {project.category}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-6">
        <h3
          className="text-lg font-bold text-gray-900 dark:text-white mb-2 leading-snug line-clamp-2"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {project.title}
        </h3>

        <p
          className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed line-clamp-3 mb-4"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {project.description}
        </p>

        {/* Tags */}
        {project.tags?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-0.5 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-full text-[11px] font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Spacer */}
        <div className="flex-1" />

        {/* Action buttons */}
        <div className="flex gap-3 pt-2">
          {project.demoUrl ? (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold transition-all duration-200 shadow-sm hover:shadow-indigo-200 dark:hover:shadow-indigo-900/30"
            >
              <ExternalLink className="w-4 h-4" />
              Live Demo
            </a>
          ) : (
            <div className="flex-1 flex items-center justify-center px-4 py-2.5 bg-gray-50 dark:bg-gray-700/50 text-gray-400 dark:text-gray-500 rounded-xl text-sm font-medium border border-dashed border-gray-200 dark:border-gray-700">
              Demo soon
            </div>
          )}
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-xl text-sm font-semibold border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-600 hover:border-gray-300 transition-all duration-200"
            >
              <Github className="w-4 h-4" />
              Code
            </a>
          ) : (
            <div className="flex-1 flex items-center justify-center px-4 py-2.5 bg-gray-50 dark:bg-gray-700/50 text-gray-400 dark:text-gray-500 rounded-xl text-sm font-medium border border-dashed border-gray-200 dark:border-gray-700">
              Private
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─── Main Section ────────────────────────────────────────── */
export function ProjectsWithFilter() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [dragStart, setDragStart] = useState(0);
  const hasDragged = useRef(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const [visibleCount, setVisibleCount] = useState(2);

  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 640) setVisibleCount(1);
      else if (window.innerWidth < 1280) setVisibleCount(2);
      else setVisibleCount(3);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    fetch("/api/projects")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch");
        return res.json();
      })
      .then((data: Project[]) => setProjects(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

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

  // Reset carousel when filter changes
  const handleFilter = (id: string) => {
    setActiveFilter(id);
    setCurrentIndex(0);
  };

  const maxIndex = Math.max(0, filteredProjects.length - visibleCount);

  const goPrev = useCallback(() => setCurrentIndex((i) => Math.max(0, i - 1)), []);
  const goNext = useCallback(
    () => setCurrentIndex((i) => Math.min(maxIndex, i + 1)),
    [maxIndex]
  );

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [goPrev, goNext]);

  const handlePointerDown = (e: React.PointerEvent) => {
    setDragStart(e.clientX);
    hasDragged.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (e.buttons === 0) return;
    if (Math.abs(e.clientX - dragStart) > 8) {
      hasDragged.current = true;
    }
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!hasDragged.current) return;
    const delta = dragStart - e.clientX;
    if (Math.abs(delta) > 40) {
      if (delta > 0) goNext();
      else goPrev();
    }
    hasDragged.current = false;
  };

  const handleClick = (e: React.MouseEvent) => {
    if (hasDragged.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  return (
    <section
      id="projects"
      className="py-24 bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800 relative overflow-hidden"
    >
      {/* Background glows */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-indigo-500/5 dark:bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-purple-500/5 dark:bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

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
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Featured Projects
            </h2>
            <p
              className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
              style={{ fontFamily: "'Inter', sans-serif" }}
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
                className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer ${
                  activeFilter === filter.id
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200 dark:shadow-indigo-900/30 scale-105"
                    : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-700 hover:text-indigo-600 dark:hover:text-indigo-400"
                }`}
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* Loading */}
          {loading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {[0, 1, 2].map((i) => <SkeletonCard key={i} />)}
            </div>
          )}

          {/* Empty states */}
          {!loading && projects.length === 0 && (
            <div className="text-center py-20 flex flex-col items-center gap-3">
              <div className="w-16 h-16 rounded-2xl bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/40 flex items-center justify-center">
                <Layers className="w-8 h-8 text-indigo-400 dark:text-indigo-500" />
              </div>
              <p className="font-medium text-gray-500 dark:text-gray-400">No projects yet. Check back soon!</p>
            </div>
          )}

          {!loading && projects.length > 0 && filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-500 dark:text-gray-400">No projects found in this category.</p>
            </div>
          )}

          {/* Carousel */}
          {!loading && filteredProjects.length > 0 && (
            <>
              {/* Track */}
              <div className="overflow-hidden rounded-2xl">
                <div
                  ref={trackRef}
                  className="flex gap-6 transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] select-none cursor-grab active:cursor-grabbing"
                  style={{
                    transform: `translateX(calc(-${currentIndex} * (100% / ${visibleCount}) - ${currentIndex} * (24px / ${visibleCount})))`,
                  }}
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={() => { hasDragged.current = false; }}
                  onClick={handleClick}
                >
                  {filteredProjects.map((project) => (
                    <div
                      key={project._id}
                      className="flex-shrink-0"
                      style={{
                        width: `calc((100% - ${visibleCount - 1} * 24px) / ${visibleCount})`,
                      }}
                    >
                      <ProjectCard project={project} />
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom row — dots centered, arrows right */}
              <div className="flex items-center justify-between mt-10">
                {/* Left spacer to balance arrows width */}
                <div className="w-24 flex-shrink-0" />

                {/* Dots */}
                <div className="flex items-center gap-2">
                  {filteredProjects.length > visibleCount &&
                    Array.from({ length: maxIndex + 1 }).map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setCurrentIndex(i)}
                        aria-label={`Go to slide ${i + 1}`}
                        className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                          i === currentIndex
                            ? "bg-indigo-600 dark:bg-indigo-400 w-8"
                            : "w-2.5 bg-gray-300 dark:bg-gray-700 hover:bg-gray-400 dark:hover:bg-gray-600"
                        }`}
                      />
                    ))}
                </div>

                {/* Arrows */}
                <div className="w-24 flex-shrink-0 flex items-center justify-end gap-2">
                  <button
                    onClick={goPrev}
                    disabled={currentIndex === 0}
                    aria-label="Previous project"
                    className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all duration-300 shadow-sm ${
                      currentIndex === 0
                        ? "border-gray-200 dark:border-gray-800 text-gray-300 dark:text-gray-700 cursor-not-allowed bg-white dark:bg-gray-800"
                        : "border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200 bg-white dark:bg-gray-800 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 dark:hover:bg-indigo-600 dark:hover:text-white hover:scale-105 cursor-pointer"
                    }`}
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={goNext}
                    disabled={currentIndex >= maxIndex}
                    aria-label="Next project"
                    className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all duration-300 shadow-sm ${
                      currentIndex >= maxIndex
                        ? "border-gray-200 dark:border-gray-800 text-gray-300 dark:text-gray-700 cursor-not-allowed bg-white dark:bg-gray-800"
                        : "border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200 bg-white dark:bg-gray-800 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 dark:hover:bg-indigo-600 dark:hover:text-white hover:scale-105 cursor-pointer"
                    }`}
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
}
