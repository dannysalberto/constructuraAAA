"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Calendar, Layers, MapPin, Ruler, X } from "lucide-react";
import type { ProjectItem } from "@/data/types";

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
  onQuoteSimilar: (project: ProjectItem) => void;
}

export function ProjectDrawer({
  project,
  onClose,
  onQuoteSimilar,
}: ProjectDrawerProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    setActiveImageIndex(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  const activeImage =
    project?.gallery[activeImageIndex] ?? project?.gallery[0] ?? null;

  return (
    <AnimatePresence>
      {project ? (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-project-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-canvas/80 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Slide-over Architectural Dossier Panel */}
          <motion.aside
            initial={prefersReducedMotion ? { opacity: 0 } : { x: "100%" }}
            animate={prefersReducedMotion ? { opacity: 1 } : { x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: "100%" }}
            transition={{
              duration: prefersReducedMotion ? 0.01 : 0.38,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l border-structural bg-elevated shadow-2xl"
          >
            {/* Top Sticky Header */}
            <div className="flex items-center justify-between border-b border-structural bg-canvas/90 px-5 py-4 backdrop-blur-md sm:px-7">
              <div className="flex items-center gap-3">
                <span className="mono-tech border border-structural bg-elevated px-2.5 py-1 text-[11px] font-medium text-signal">
                  {project.code}
                </span>
                <span className="mono-tech text-[11px] uppercase tracking-[0.16em] text-brass">
                  {project.category} · {project.year}
                </span>
              </div>

              <button
                id="drawer-close-button"
                type="button"
                onClick={onClose}
                aria-label="Cerrar ficha de obra"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-structural bg-elevated text-ink transition-colors hover:border-signal hover:text-signal"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7 sm:py-8">
              <h3
                id="drawer-project-title"
                className="font-display text-3xl font-bold leading-[1.02] tracking-[-0.03em] text-ink sm:text-4xl"
              >
                {project.title}
              </h3>

              <div className="mono-tech mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ash">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-brass" aria-hidden="true" />
                  {project.location}
                </span>
                <span className="text-structural">|</span>
                <span>{project.coordinates}</span>
              </div>

              {/* Internal Interactive Gallery */}
              {activeImage ? (
                <div className="mt-6 border border-structural bg-canvas">
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={activeImage.src}
                      alt={activeImage.alt}
                      className="h-full w-full object-cover"
                    />
                    <div className="mono-tech absolute bottom-3 left-3 border border-structural bg-canvas/85 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-brass backdrop-blur-sm">
                      {activeImage.code}
                    </div>
                  </div>
                  <div className="border-t border-structural px-4 py-3 text-xs text-ash">
                    {activeImage.caption}
                  </div>

                  {project.gallery.length > 1 ? (
                    <div
                      className="grid grid-cols-3 gap-px border-t border-structural bg-hairline"
                      role="tablist"
                      aria-label="Galería fotográfica de la obra"
                    >
                      {project.gallery.map((img, idx) => {
                        const isSelected = idx === activeImageIndex;
                        return (
                          <button
                            key={img.code}
                            type="button"
                            role="tab"
                            aria-selected={isSelected}
                            onClick={() => setActiveImageIndex(idx)}
                            className={`group relative aspect-[16/10] cursor-pointer overflow-hidden bg-canvas transition-opacity ${
                              isSelected
                                ? "opacity-100 ring-2 ring-inset ring-signal"
                                : "opacity-60 hover:opacity-95"
                            }`}
                          >
                            <img
                              src={img.src}
                              alt={img.alt}
                              loading="eager"
                              decoding="async"
                              className="h-full w-full object-cover"
                            />
                            <span className="mono-tech absolute bottom-1.5 left-1.5 bg-canvas/85 px-1.5 py-0.5 text-[9px] text-ink">
                              0{idx + 1}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  ) : null}
                </div>
              ) : null}

              {/* Key Quantitative Telemetry */}
              <div className="mt-6 grid grid-cols-2 gap-px border border-structural bg-hairline sm:grid-cols-4">
                <div className="bg-canvas p-4">
                  <span className="mono-tech flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-ash">
                    <Ruler className="h-3 w-3 text-brass" aria-hidden="true" />
                    Superficie
                  </span>
                  <span className="mono-tech mt-1.5 block text-lg font-medium text-ink">
                    {project.areaM2.toLocaleString("es-ES")} m²
                  </span>
                </div>
                <div className="bg-canvas p-4">
                  <span className="mono-tech flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-ash">
                    <Calendar className="h-3 w-3 text-brass" aria-hidden="true" />
                    Plazo
                  </span>
                  <span className="mono-tech mt-1.5 block text-lg font-medium text-ink">
                    {project.durationMonths} meses
                  </span>
                </div>
                {project.specs.slice(0, 2).map((spec) => (
                  <div key={spec.label} className="bg-canvas p-4">
                    <span className="mono-tech block text-[10px] uppercase tracking-[0.14em] text-ash">
                      {spec.label}
                    </span>
                    <span className="mono-tech mt-1.5 block text-lg font-medium text-brass">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Structural System */}
              <div className="mt-6 border border-structural bg-canvas p-5">
                <div className="mono-tech mb-2 flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-brass">
                  <Layers className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
                  Sistema Estructural
                </div>
                <p className="text-sm leading-relaxed text-ink">
                  {project.structuralSystem}
                </p>
              </div>

              {/* Challenge & Engineering Solution */}
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="border border-structural bg-canvas/60 p-4">
                  <h4 className="mono-tech text-[10px] uppercase tracking-[0.16em] text-ash">
                    Reto de ingeniería
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-ink/90">
                    {project.challenge}
                  </p>
                </div>
                <div className="border border-structural bg-canvas/60 p-4">
                  <h4 className="mono-tech text-[10px] uppercase tracking-[0.16em] text-signal">
                    Solución constructiva
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-ink/90">
                    {project.solution}
                  </p>
                </div>
              </div>

              {/* Materials Specification */}
              <div className="mt-6">
                <h4 className="mono-tech mb-3 text-[11px] uppercase tracking-[0.16em] text-brass">
                  Materiales y especificaciones principales
                </h4>
                <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {project.materials.map((material) => (
                    <li
                      key={material}
                      className="flex items-start gap-2.5 border border-structural bg-canvas/70 px-3.5 py-2.5 text-xs text-ink/90"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-signal"
                      />
                      <span>{material}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Remaining technical specs */}
              <div className="mt-6 grid grid-cols-2 gap-px border border-structural bg-hairline">
                {project.specs.slice(2).map((spec) => (
                  <div key={spec.label} className="bg-canvas px-4 py-3">
                    <span className="mono-tech block text-[10px] uppercase tracking-[0.14em] text-ash">
                      {spec.label}
                    </span>
                    <span className="mono-tech mt-1 block text-sm font-medium text-ink">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Sticky Bottom CTA */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-structural bg-canvas px-5 py-4 sm:px-7">
              <span className="mono-tech text-[11px] uppercase tracking-[0.14em] text-ash">
                ¿Proyecto de escala similar?
              </span>
              <button
                id="drawer-quote-similar"
                type="button"
                onClick={() => onQuoteSimilar(project)}
                className="inline-flex cursor-pointer items-center gap-2 bg-signal px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-canvas transition-colors hover:bg-signal-hover"
              >
                <span>Cotizar obra similar</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
