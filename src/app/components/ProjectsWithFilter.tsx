"use client";

import { motion } from "motion/react";
import { ExternalLink, Github } from "lucide-react";
import { useState, useEffect } from "react";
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

export function ProjectsWithFilter() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/projects")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch");
        return res.json();
      })
      .then((data: Project[]) => {
        setProjects(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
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

  return (
    <section
      id="projects"
      className="py-20 bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800"
    >
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto"
        >
          <h2
            className="text-4xl md:text-5xl font-bold text-center mb-4 dark:text-white"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Featured Projects
          </h2>
          <p
            className="text-lg text-gray-600 dark:text-gray-400 text-center mb-8"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Showcasing my expertise in building scalable web applications
          </p>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  activeFilter === filter.id
                    ? "bg-gray-900 dark:bg-white text-white dark:text-gray-900 shadow-lg scale-105"
                    : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                }`}
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {loading && (
            <div className="flex justify-center py-20">
              <div className="w-12 h-12 border-4 border-gray-300 dark:border-gray-600 border-t-blue-500 rounded-full animate-spin" />
            </div>
          )}

          {!loading && projects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-500 dark:text-gray-400 text-lg">
                No projects available yet. Check back soon!
              </p>
            </div>
          )}

          {!loading && filteredProjects.length === 0 && projects.length > 0 && (
            <div className="text-center py-20">
              <p className="text-gray-500 dark:text-gray-400 text-lg">
                No projects found in this category.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project._id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                {/* Project Image */}
                <div className="relative h-56 overflow-hidden bg-gray-100 dark:bg-gray-900">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={formatGoogleDriveUrl(project.thumbnailUrl)}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  {project.featured && (
                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1 bg-yellow-500 text-gray-900 rounded-full text-xs font-bold shadow-lg">
                        ⭐ Featured
                      </span>
                    </div>
                  )}
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                      {project.category}
                    </span>
                  </div>

                  <h3
                    className="text-2xl font-bold mb-3 dark:text-white"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {project.title}
                  </h3>

                  <p
                    className="text-gray-600 dark:text-gray-300 mb-4 text-sm leading-relaxed"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {project.description}
                  </p>

                  {/* Technologies */}
                  {project.tags && project.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-full text-xs"
                          style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-xl hover:bg-gray-800 dark:hover:bg-gray-100 transition-all duration-300"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span
                          className="text-sm"
                          style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600 }}
                        >
                          Demo
                        </span>
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-xl hover:bg-gray-50 dark:hover:bg-gray-600 transition-all duration-300 border-2 border-gray-200 dark:border-gray-600"
                      >
                        <Github className="w-4 h-4" />
                        <span
                          className="text-sm"
                          style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600 }}
                        >
                          Code
                        </span>
                      </a>
                    )}
                    {!project.demoUrl && !project.githubUrl && (
                      <div className="flex-1 text-center text-sm text-gray-400 dark:text-gray-500 py-2.5">
                        Links coming soon
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
