"use client";

import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import {
  Award,
  Calendar,
  X,
  ZoomIn,
  ChevronLeft,
  ChevronRight,
  BadgeCheck,
  Loader2,
} from "lucide-react";
import { useState, useEffect, useCallback, useRef } from "react";
import { getGDriveFileId } from "@/lib/gdrive";

interface Certification {
  _id: string;
  title: string;
  issuer: string;
  date?: string;
  link: string;
  featured: boolean;
  order: number;
}

function getThumbnailUrl(url: string, size = 600): string | null {
  const id = getGDriveFileId(url);
  if (!id) return null;
  return `https://drive.google.com/thumbnail?id=${id}&sz=w${size}`;
}

function getPreviewUrl(url: string): string | null {
  const id = getGDriveFileId(url);
  if (!id) return null;
  return `https://drive.google.com/file/d/${id}/preview`;
}

/* ─── Image with skeleton loader ─────────────────────────── */
function CertImage({ src, alt }: { src: string; alt: string }) {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">("loading");

  return (
    <div className="w-full h-full relative">
      {/* Skeleton shimmer while loading */}
      {status === "loading" && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-gray-800 dark:to-gray-900">
          <div className="w-12 h-12 rounded-2xl bg-indigo-100 dark:bg-indigo-900/40 flex items-center justify-center">
            <Loader2 className="w-6 h-6 text-indigo-500 dark:text-indigo-400 animate-spin" />
          </div>
          <div className="space-y-2 w-24">
            <div className="h-2 bg-indigo-100 dark:bg-gray-700 rounded animate-pulse" />
            <div className="h-2 bg-indigo-100 dark:bg-gray-700 rounded animate-pulse w-3/4 mx-auto" />
          </div>
        </div>
      )}

      {/* Fallback on error */}
      {status === "error" && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-gray-800 dark:to-gray-900">
          <div className="w-14 h-14 rounded-2xl bg-indigo-100 dark:bg-indigo-900/40 flex items-center justify-center">
            <Award className="w-7 h-7 text-indigo-500 dark:text-indigo-400" />
          </div>
          <span className="text-xs text-gray-400 dark:text-gray-500 font-medium">
            Preview unavailable
          </span>
        </div>
      )}

      {/* Actual image */}
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        loading="lazy"
        referrerPolicy="no-referrer"
        className={`w-full h-full object-cover transition-all duration-500 ${
          status === "loaded" ? "opacity-100 scale-100" : "opacity-0 scale-105"
        }`}
        onLoad={() => setStatus("loaded")}
        onError={() => setStatus("error")}
      />
    </div>
  );
}

/* ─── Lightbox Modal ─────────────────────────────────────── */
function Lightbox({
  cert,
  onClose,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
}: {
  cert: Certification;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  hasPrev: boolean;
  hasNext: boolean;
}) {
  const previewUrl = getPreviewUrl(cert.link);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && hasPrev) onPrev();
      if (e.key === "ArrowRight" && hasNext) onNext();
    },
    [onClose, onPrev, onNext, hasPrev, hasNext]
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
        <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />

        {/* Prev / Next arrows outside modal */}
        {hasPrev && (
          <button
            onClick={(e) => { e.stopPropagation(); onPrev(); }}
            className="absolute left-3 md:left-6 z-20 p-3 rounded-full bg-white/10 hover:bg-indigo-600/80 border border-white/20 hover:border-indigo-500 text-white backdrop-blur-sm transition-all cursor-pointer"
            aria-label="Previous certificate"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}
        {hasNext && (
          <button
            onClick={(e) => { e.stopPropagation(); onNext(); }}
            className="absolute right-3 md:right-6 z-20 p-3 rounded-full bg-white/10 hover:bg-indigo-600/80 border border-white/20 hover:border-indigo-500 text-white backdrop-blur-sm transition-all cursor-pointer"
            aria-label="Next certificate"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        )}

        <motion.div
          key={cert._id}
          initial={{ scale: 0.88, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.88, opacity: 0 }}
          transition={{ type: "spring", damping: 22, stiffness: 300 }}
          className="relative z-10 max-w-4xl w-full bg-white dark:bg-gray-900 rounded-3xl overflow-hidden shadow-2xl flex flex-col"
          style={{ maxHeight: "90vh" }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-start justify-between px-6 py-4 border-b border-gray-100 dark:border-gray-800 flex-shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center flex-shrink-0 border border-indigo-100 dark:border-indigo-800/50">
                <BadgeCheck className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              </div>
              <div className="min-w-0">
                <h3 className="font-bold text-gray-900 dark:text-white text-base leading-tight truncate">
                  {cert.title}
                </h3>
                <div className="flex items-center gap-2 flex-wrap mt-0.5">
                  <p className="text-sm text-indigo-600 dark:text-indigo-400 font-medium">
                    {cert.issuer}
                  </p>
                  {cert.date && (
                    <span className="text-gray-400 dark:text-gray-500 text-xs font-normal flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {cert.date}
                    </span>
                  )}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 ml-4 flex-shrink-0">
              {(hasPrev || hasNext) && (
                <span className="text-xs font-medium text-gray-400 dark:text-gray-500 bg-gray-100 dark:bg-gray-800 px-2.5 py-1 rounded-lg border border-gray-200 dark:border-gray-700">
                  {cert.order !== undefined ? cert.order + 1 : "–"}
                </span>
              )}
              <button
                onClick={onClose}
                className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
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
  isActive,
  onView,
}: {
  cert: Certification;
  isActive: boolean;
  onView: () => void;
}) {
  const thumbnailUrl = getThumbnailUrl(cert.link, 700);

  return (
    <div
      className={`relative flex flex-col bg-white dark:bg-gray-800/60 backdrop-blur-sm rounded-3xl border overflow-hidden cursor-pointer transition-all duration-300 group h-full
        ${
          isActive
            ? "border-indigo-300 dark:border-indigo-600/50 shadow-xl shadow-indigo-100/60 dark:shadow-indigo-900/20"
            : "border-gray-100 dark:border-gray-700/50 hover:border-indigo-200 dark:hover:border-indigo-700/50 hover:shadow-lg hover:shadow-indigo-50 dark:hover:shadow-none"
        }`}
      onClick={onView}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onView()}
      aria-label={`View ${cert.title} certificate`}
    >
      {/* Thumbnail */}
      <div className="relative w-full aspect-[4/3] bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-gray-800 dark:to-gray-900 overflow-hidden flex-shrink-0">
        {thumbnailUrl ? (
          <CertImage src={thumbnailUrl} alt={`${cert.title} certificate`} />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-3">
            <div className="w-16 h-16 rounded-2xl bg-indigo-100 dark:bg-indigo-900/40 flex items-center justify-center">
              <Award className="w-8 h-8 text-indigo-500 dark:text-indigo-400" />
            </div>
          </div>
        )}

        {/* Featured badge */}
        {cert.featured && (
          <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider bg-amber-400/95 text-white rounded-full shadow-sm">
            <BadgeCheck className="w-3 h-3" />
            Featured
          </span>
        )}

        {/* Hover zoom overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-all duration-300 flex items-center justify-center pointer-events-none">
          <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 scale-90 group-hover:scale-100 bg-white/90 dark:bg-gray-900/90 rounded-2xl p-3 shadow-lg border border-indigo-100 dark:border-indigo-900/50">
            <ZoomIn className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          </div>
        </div>
      </div>

      {/* Card body */}
      <div className="flex flex-col flex-1 p-5">
        {/* Title */}
        <h3 className="text-sm font-bold text-gray-900 dark:text-white leading-snug line-clamp-2 mb-2">
          {cert.title}
        </h3>

        {/* Issuer pill */}
        <span className="self-start inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-800/50 mb-3">
          <BadgeCheck className="w-3 h-3 flex-shrink-0" />
          {cert.issuer}
        </span>

        {/* Date */}
        {cert.date && (
          <div className="flex items-center gap-1.5 text-[11px] text-gray-400 dark:text-gray-500 mb-4">
            <Calendar className="w-3 h-3 flex-shrink-0" />
            <span>{cert.date}</span>
          </div>
        )}

        {/* Spacer */}
        <div className="flex-1" />

        {/* View button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onView();
          }}
          className="mt-3 w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-indigo-100 dark:border-indigo-800/50 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 text-xs font-semibold hover:bg-indigo-600 hover:text-white hover:border-indigo-600 dark:hover:bg-indigo-600 dark:hover:text-white dark:hover:border-indigo-600 transition-all duration-200 cursor-pointer"
        >
          <ZoomIn className="w-3.5 h-3.5" />
          View Certificate
        </button>
      </div>
    </div>
  );
}

/* ─── Skeleton loader cards ───────────────────────────────── */
function SkeletonCard() {
  return (
    <div className="flex flex-col bg-white dark:bg-gray-800/60 rounded-3xl border border-gray-100 dark:border-gray-700/50 overflow-hidden">
      <div className="w-full aspect-[4/3] bg-gradient-to-br from-indigo-50/60 to-purple-50/60 dark:from-gray-800 dark:to-gray-900 animate-pulse" />
      <div className="p-5 space-y-2.5">
        <div className="h-3.5 bg-gray-100 dark:bg-gray-700 rounded-lg animate-pulse" />
        <div className="h-3.5 bg-gray-100 dark:bg-gray-700 rounded-lg w-2/3 animate-pulse" />
        <div className="h-3 bg-gray-100 dark:bg-gray-700 rounded-lg w-1/3 animate-pulse" />
      </div>
    </div>
  );
}

/* ─── Main Carousel Section ───────────────────────────────── */
export function Certifications() {
  const [certifications, setCertifications] = useState<Certification[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);
  const [selectedCertIndex, setSelectedCertIndex] = useState(0);
  const [dragStart, setDragStart] = useState(0);
  const hasDragged = useRef(false);
  const trackRef = useRef<HTMLDivElement>(null);

  const [visibleCount, setVisibleCount] = useState(3);

  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 640) setVisibleCount(1);
      else if (window.innerWidth < 1024) setVisibleCount(2);
      else setVisibleCount(3);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    fetch("/api/certifications")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setCertifications(data);
      })
      .catch((err) => console.error("Failed to load certifications", err))
      .finally(() => setLoading(false));
  }, []);

  const maxIndex = Math.max(0, certifications.length - visibleCount);

  const goPrev = useCallback(() => {
    setCurrentIndex((i) => Math.max(0, i - 1));
  }, []);

  const goNext = useCallback(() => {
    setCurrentIndex((i) => Math.min(maxIndex, i + 1));
  }, [maxIndex]);

  useEffect(() => {
    if (selectedCert) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [goPrev, goNext, selectedCert]);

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
    // Suppress click on the track itself if user dragged
    if (hasDragged.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  const openLightbox = (cert: Certification, index: number) => {
    setSelectedCert(cert);
    setSelectedCertIndex(index);
  };

  const lightboxPrev = () => {
    const ni = Math.max(0, selectedCertIndex - 1);
    setSelectedCertIndex(ni);
    setSelectedCert(certifications[ni]);
  };

  const lightboxNext = () => {
    const ni = Math.min(certifications.length - 1, selectedCertIndex + 1);
    setSelectedCertIndex(ni);
    setSelectedCert(certifications[ni]);
  };

  return (
    <>
      <section
        id="certifications"
        className="py-24 bg-gray-50 dark:bg-gray-900/50 transition-colors duration-300 relative overflow-hidden"
      >
        {/* Background glows — match testimonials section */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-blue-500/10 dark:bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-purple-500/10 dark:bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10 max-w-7xl">
          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <h2
              className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight"
              style={{ fontFamily: "var(--font-playfair), serif" }}
            >
              Certifications
            </h2>
            <p
              className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
              style={{ fontFamily: "var(--font-inter), sans-serif" }}
            >
              Professional credentials and courses I&apos;ve completed to expand
              my skill set.
            </p>
          </motion.div>

          {/* Loading skeletons */}
          {loading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[0, 1, 2].map((i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          )}

          {/* Empty state */}
          {!loading && certifications.length === 0 && (
            <div className="text-center text-gray-500 dark:text-gray-400 py-16 flex flex-col items-center gap-3">
              <div className="w-16 h-16 rounded-2xl bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/40 flex items-center justify-center">
                <Award className="w-8 h-8 text-indigo-400 dark:text-indigo-500" />
              </div>
              <p className="font-medium">No certifications added yet.</p>
              <p className="text-sm text-gray-400">Check back soon!</p>
            </div>
          )}

          {/* Carousel */}
          {!loading && certifications.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              {/* Carousel track */}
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
                  {certifications.map((cert, index) => (
                    <div
                      key={cert._id}
                      className="flex-shrink-0"
                      style={{
                        width: `calc((100% - ${visibleCount - 1} * 24px) / ${visibleCount})`,
                      }}
                    >
                      <CertCard
                        cert={cert}
                        isActive={
                          index >= currentIndex &&
                          index < currentIndex + visibleCount
                        }
                        onView={() => openLightbox(cert, index)}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom row — dots centered, arrows right, mt-10 gap from cards */}
              <div className="flex items-center justify-between mt-10">
                {/* Left spacer so dots sit truly centered */}
                <div className="w-24 flex-shrink-0" />

                {/* Dot indicators */}
                <div className="flex items-center gap-2">
                  {certifications.length > visibleCount &&
                    Array.from({ length: maxIndex + 1 }).map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setCurrentIndex(i)}
                        aria-label={`Go to slide ${i + 1}`}
                        className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer
                          ${
                            i === currentIndex
                              ? "bg-indigo-600 dark:bg-indigo-400 w-8"
                              : "w-2.5 bg-gray-300 dark:bg-gray-700 hover:bg-gray-400 dark:hover:bg-gray-600"
                          }`}
                      />
                    ))}
                </div>

                {/* Arrow buttons */}
                <div className="w-24 flex-shrink-0 flex items-center justify-end gap-2">
                  <button
                    onClick={goPrev}
                    disabled={currentIndex === 0}
                    aria-label="Previous"
                    className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all duration-300 shadow-sm
                      ${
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
                    aria-label="Next"
                    className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all duration-300 shadow-sm
                      ${
                        currentIndex >= maxIndex
                          ? "border-gray-200 dark:border-gray-800 text-gray-300 dark:text-gray-700 cursor-not-allowed bg-white dark:bg-gray-800"
                          : "border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200 bg-white dark:bg-gray-800 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 dark:hover:bg-indigo-600 dark:hover:text-white hover:scale-105 cursor-pointer"
                      }`}
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {selectedCert && (
        <Lightbox
          cert={selectedCert}
          onClose={() => setSelectedCert(null)}
          onPrev={lightboxPrev}
          onNext={lightboxNext}
          hasPrev={selectedCertIndex > 0}
          hasNext={selectedCertIndex < certifications.length - 1}
        />
      )}
    </>
  );
}
