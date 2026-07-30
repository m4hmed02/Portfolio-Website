"use client";

import { motion, AnimatePresence } from "motion/react";
import { Award, Calendar, Eye, X, ZoomIn } from "lucide-react";
import { useState, useEffect, useCallback } from "react";
import { getGDriveFileId } from "@/lib/gdrive";

interface Certification {
  _id: string;
  title: string;
  issuer: string;
  date?: string;
  link: string;
  featured: boolean;
}

/** Returns thumbnail URL — works for publicly shared Drive files */
function getThumbnailUrl(url: string, size = 500): string | null {
  const id = getGDriveFileId(url);
  if (!id) return null;
  return `https://drive.google.com/thumbnail?id=${id}&sz=w${size}`;
}

/** Returns the Drive embedded preview URL for the iframe */
function getPreviewUrl(url: string): string | null {
  const id = getGDriveFileId(url);
  if (!id) return null;
  return `https://drive.google.com/file/d/${id}/preview`;
}

/* ─── Lightbox Modal ─────────────────────────────────────── */
function Lightbox({
  cert,
  onClose,
}: {
  cert: Certification;
  onClose: () => void;
}) {
  const previewUrl = getPreviewUrl(cert.link);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [handleKeyDown]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8"
        onClick={onClose}
      >
        {/* Backdrop */}
        <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />

        {/* Modal content */}
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.85, opacity: 0 }}
          transition={{ type: "spring", damping: 22, stiffness: 300 }}
          className="relative z-10 max-w-4xl w-full bg-white dark:bg-gray-900 rounded-3xl overflow-hidden shadow-2xl flex flex-col"
          style={{ maxHeight: "90vh" }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-start justify-between px-6 py-4 border-b border-gray-100 dark:border-gray-800 flex-shrink-0">
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white text-base leading-tight">
                {cert.title}
              </h3>
              <p className="text-sm text-emerald-600 dark:text-emerald-400 font-medium mt-0.5">
                {cert.issuer}
                {cert.date && (
                  <span className="text-gray-400 dark:text-gray-500 font-normal ml-2">
                    · {cert.date}
                  </span>
                )}
              </p>
            </div>
            <button
              onClick={onClose}
              className="ml-4 flex-shrink-0 p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Iframe preview */}
          <div className="flex-1 bg-gray-50 dark:bg-gray-950" style={{ minHeight: "65vh" }}>
            {previewUrl ? (
              <iframe
                src={previewUrl}
                title={cert.title}
                className="w-full h-full border-0"
                style={{ minHeight: "65vh" }}
                allow="autoplay"
              />
            ) : (
              <div className="flex flex-col items-center justify-center h-full gap-3 text-gray-400">
                <Award className="w-16 h-16" />
                <p className="text-sm">Preview not available.</p>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

/* ─── Certificate Card ────────────────────────────────────── */
function CertCard({
  cert,
  index,
  onView,
}: {
  cert: Certification;
  index: number;
  onView: (cert: Certification) => void;
}) {
  const thumbnailUrl = getThumbnailUrl(cert.link, 600);
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-gray-50/50 dark:bg-gray-800/30 backdrop-blur-sm rounded-3xl border border-gray-100 dark:border-gray-700/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col group overflow-hidden cursor-pointer"
      onClick={() => onView(cert)}
    >
      {/* Thumbnail */}
      <div className="relative w-full aspect-[4/3] bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30 overflow-hidden">
        {thumbnailUrl && !imgError ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={thumbnailUrl}
            alt={`${cert.title} certificate`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={() => setImgError(true)}
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-3">
            <div className="w-16 h-16 rounded-2xl bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center">
              <Award className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
            </div>
            <span className="text-xs text-gray-400 dark:text-gray-500">Preview Loading...</span>
          </div>
        )}

        {/* Featured badge */}
        {cert.featured && (
          <span className="absolute top-3 right-3 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider bg-amber-400/90 text-white rounded-full shadow">
            Featured
          </span>
        )}

        {/* Hover zoom hint */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 dark:bg-gray-900/90 rounded-2xl p-3 shadow-lg">
            <ZoomIn className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-col flex-1 p-5">
        <h3 className="text-base font-bold text-gray-900 dark:text-white mb-1 leading-snug">
          {cert.title}
        </h3>

        <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400 mb-2">
          {cert.issuer}
        </p>

        {cert.date && (
          <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 mb-4">
            <Calendar className="w-3.5 h-3.5 flex-shrink-0" />
            <span>{cert.date}</span>
          </div>
        )}

        <button
          onClick={(e) => {
            e.stopPropagation();
            onView(cert);
          }}
          className="mt-auto inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm font-semibold text-gray-900 dark:text-white hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 dark:hover:bg-emerald-900/20 dark:hover:text-emerald-400 dark:hover:border-emerald-800 transition-colors"
        >
          <Eye className="w-4 h-4" />
          View Certificate
        </button>
      </div>
    </motion.div>
  );
}

/* ─── Main Section ────────────────────────────────────────── */
export function Certifications() {
  const [certifications, setCertifications] = useState<Certification[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);

  useEffect(() => {
    fetch("/api/certifications")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setCertifications(data);
      })
      .catch((err) => console.error("Failed to load certifications", err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return null;

  return (
    <>
      <section
        id="certifications"
        className="py-24 bg-white dark:bg-gray-900 transition-colors duration-300 relative overflow-hidden"
      >
        {/* Background Decorators */}
        <div className="absolute top-0 right-1/4 w-72 h-72 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />
        <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-teal-500/5 rounded-full blur-3xl pointer-events-none translate-y-1/2" />

        <div className="container mx-auto px-6 relative z-10 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/50 mb-4">
              <Award className="w-3.5 h-3.5" />
              Qualifications
            </span>
            <h2
              className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Certifications
            </h2>
            <p
              className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Professional credentials and courses I've completed to expand my skill set.
            </p>
          </motion.div>

          {certifications.length === 0 ? (
            <div className="text-center text-gray-500 dark:text-gray-400 py-10">
              No certifications added yet. Check back soon!
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {certifications.map((cert, index) => (
                <CertCard
                  key={cert._id}
                  cert={cert}
                  index={index}
                  onView={setSelectedCert}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {selectedCert && (
        <Lightbox cert={selectedCert} onClose={() => setSelectedCert(null)} />
      )}
    </>
  );
}
