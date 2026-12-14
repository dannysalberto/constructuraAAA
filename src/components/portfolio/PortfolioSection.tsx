"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, MoveHorizontal } from "lucide-react";
import type { ProjectFilter, ProjectItem } from "@/data/types";
import { ArchitecturalRule } from "@/components/ui/ArchitecturalRule";
import { ProjectDrawer } from "./ProjectDrawer";

interface PortfolioSectionProps {
  projects: ProjectItem[];
  onQuoteProject: (project: ProjectItem) => void;
}

const FILTERS: ProjectFilter[] = ["Todas", "Residencial", "Industrial", "Civil"];

export function PortfolioSection({
  projects,
  onQuoteProject,
}: PortfolioSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("Todas");
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const trackRef = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef({
    isPointerDown: false,
    startX: 0,
    startScrollLeft: 0,
    didDrag: false,
  });

  const filteredProjects = useMemo(() => {
    if (activeFilter === "Todas") return projects;
    return projects.filter((p) => p.category === activeFilter);
  }, [projects, activeFilter]);

  useEffect(() => {
    setActiveIndex(0);
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: "auto" });
    }
  }, [activeFilter]);

  const scrollToSlide = (nextIndex: number) => {
    const track = trackRef.current;
    if (!track || filteredProjects.length === 0) return;

    const clamped = Math.max(
      0,
      Math.min(filteredProjects.length - 1, nextIndex)
    );
    setActiveIndex(clamped);

    const card = track.children[clamped] as HTMLElement | undefined;
    if (card) {
      track.scrollTo({
        left: card.offsetLeft,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    }
  };

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track || filteredProjects.length === 0) return;

    const children = Array.from(track.children) as HTMLElement[];
    let closestIdx = 0;
    let closestDistance = Number.POSITIVE_INFINITY;

    children.forEach((child, idx) => {
      const dist = Math.abs(child.offsetLeft - track.scrollLeft);
      if (dist < closestDistance) {
        closestDistance = dist;
        closestIdx = idx;
      }
    });

    setActiveIndex(closestIdx);
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    const track = trackRef.current;
    if (!track) return;
    dragStateRef.current = {
      isPointerDown: true,
      startX: event.clientX,
      startScrollLeft: track.scrollLeft,
      didDrag: false,
    };
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const state = dragStateRef.current;
    const track = trackRef.current;
    if (!state.isPointerDown || !track) return;

    const deltaX = event.clientX - state.startX;
    if (Math.abs(deltaX) > 6) {
      state.didDrag = true;
    }
    track.scrollLeft = state.startScrollLeft - deltaX * 1.15;
  };

  const handlePointerUp = () => {
    dragStateRef.current.isPointerDown = false;
  };

  const handleCardOpen = (project: ProjectItem) => {
    if (dragStateRef.current.didDrag) {
      dragStateRef.current.didDrag = false;
      return;
    }
    setSelectedProject(project);
  };

  const formattedCurrent = String(activeIndex + 1).padStart(2, "0");
  const formattedTotal = String(filteredProjects.length).padStart(2, "0");
  const progressPercent =
    filteredProjects.length > 0
      ? ((activeIndex + 1) / filteredProjects.length) * 100
      : 0;

  return (
    <section
      id="obras"
      aria-label="Portafolio de obras ejecutadas"
      className="border-b border-structural bg-elevated/40 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1680px] px-4 sm:px-6 lg:px-10">
        <ArchitecturalRule
          index="02 / PORTAFOLIO"
          eyebrow="OBRAS EJECUTADAS"
          title="Arquitectura e ingeniería comprobada en campo."
          subtitle="Selecciona cualquier expediente para inspeccionar su sistema estructural, materiales, galería interna y parámetros de ejecución."
          rightMeta={
            <span className="inline-flex items-center gap-2">
              <MoveHorizontal className="h-3.5 w-3.5 text-brass" aria-hidden="true" />
              ARRASTRA O NAVEGA EL CATÁLOGO
            </span>
          }
        />

        {/* Category Filter Tabs (layoutId) + Carousel Controls */}
        <div className="mt-8 flex flex-col justify-between gap-5 border-b border-structural pb-6 md:flex-row md:items-center">
          <div
            role="tablist"
            aria-label="Filtrar obras por categoría"
            className="flex flex-wrap items-center gap-2"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              const count =
                filter === "Todas"
                  ? projects.length
                  : projects.filter((p) => p.category === filter).length;

              return (
                <button
                  key={filter}
                  id={`portfolio-filter-${filter.toLowerCase()}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`relative cursor-pointer px-4 py-2.5 text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
                    isActive ? "text-canvas" : "border border-structural bg-canvas text-ash hover:text-ink"
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="portfolio-filter-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 34,
                      }}
                      className="absolute inset-0 bg-signal"
                      aria-hidden="true"
                    />
                  ) : null}
                  <span className="relative z-10 flex items-center gap-2">
                    <span>{filter}</span>
                    <span
                      className={`mono-tech text-[10px] ${
                        isActive ? "text-canvas/80" : "text-brass"
                      }`}
                    >
                      0{count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Numeric Progress + Prev/Next Buttons */}
          <div className="flex items-center justify-between gap-5 md:justify-end">
            <div className="flex items-center gap-3">
              <span
                className="mono-tech text-sm font-medium text-ink"
                aria-live="polite"
              >
                {formattedCurrent}{" "}
                <span className="text-ash">/ {formattedTotal}</span>
              </span>
              <div
                aria-hidden="true"
                className="h-[2px] w-24 overflow-hidden bg-structural sm:w-32"
              >
                <motion.div
                  className="h-full bg-signal"
                  animate={{ width: `${progressPercent}%` }}
                  transition={{
                    duration: prefersReducedMotion ? 0.01 : 0.3,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                id="portfolio-prev-btn"
                type="button"
                onClick={() => scrollToSlide(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label="Obra anterior"
                className="flex h-10 w-10 cursor-pointer items-center justify-center border border-structural bg-canvas text-ink transition-colors hover:border-signal hover:text-signal disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                id="portfolio-next-btn"
                type="button"
                onClick={() => scrollToSlide(activeIndex + 1)}
                disabled={activeIndex >= filteredProjects.length - 1}
                aria-label="Siguiente obra"
                className="flex h-10 w-10 cursor-pointer items-center justify-center border border-structural bg-canvas text-ink transition-colors hover:border-signal hover:text-signal disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Fluid Draggable Carousel */}
        <div
          ref={trackRef}
          onScroll={handleTrackScroll}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") scrollToSlide(activeIndex + 1);
            if (e.key === "ArrowLeft") scrollToSlide(activeIndex - 1);
          }}
          tabIndex={0}
          aria-label="Carrusel horizontal de obras — usa flechas izquierda o derecha para navegar"
          className="no-scrollbar mt-8 flex cursor-grab snap-x snap-mandatory gap-6 overflow-x-auto pb-4 active:cursor-grabbing"
        >
          {filteredProjects.map((project) => (
            <motion.article
              key={project.id}
              layout={!prefersReducedMotion}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="group relative flex w-[86vw] shrink-0 snap-start flex-col border border-structural bg-canvas transition-colors duration-300 hover:border-ink/30 sm:w-[70vw] md:w-[54vw] lg:w-[44vw] xl:w-[39vw]"
            >
              {/* Image Viewport */}
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-structural bg-elevated">
                <img
                  src={project.coverImage}
                  alt={project.title}
                  loading="eager"
                  decoding="async"
                  draggable={false}
                  className="h-full w-full select-none object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-canvas/80 via-transparent to-canvas/25"
                />

                {/* Technical Overlays */}
                <div className="mono-tech absolute left-4 top-4 flex items-center gap-2">
                  <span className="border border-structural bg-canvas/85 px-2.5 py-1 text-[10px] font-medium text-signal backdrop-blur-sm">
                    {project.code}
                  </span>
                  <span className="border border-structural bg-canvas/85 px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-ink backdrop-blur-sm">
                    {project.category}
                  </span>
                </div>

                <span className="mono-tech absolute right-4 top-4 border border-structural bg-canvas/85 px-2.5 py-1 text-[10px] text-brass backdrop-blur-sm">
                  {project.year}
                </span>
              </div>

              {/* Card Editorial Content */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <p className="mono-tech text-[11px] uppercase tracking-[0.14em] text-ash">
                    {project.location}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold leading-tight tracking-[-0.025em] text-ink transition-colors group-hover:text-signal sm:text-[1.7rem]">
                    {project.title}
                  </h3>
                  <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-ash">
                    {project.summary}
                  </p>
                </div>

                {/* Spec Strip + Open Drawer Action */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-structural pt-5">
                  <div className="mono-tech flex items-center gap-5 text-xs">
                    <div>
                      <span className="block text-[10px] uppercase tracking-[0.12em] text-ash">
                        Superficie
                      </span>
                      <span className="font-medium text-ink">
                        {project.areaM2.toLocaleString("es-ES")} m²
                      </span>
                    </div>
                    <div className="h-6 w-px bg-structural" aria-hidden="true" />
                    <div>
                      <span className="block text-[10px] uppercase tracking-[0.12em] text-ash">
                        Ejecución
                      </span>
                      <span className="font-medium text-brass">
                        {project.durationMonths} meses
                      </span>
                    </div>
                  </div>

                  <button
                    id={`open-project-${project.id}`}
                    type="button"
                    onClick={() => handleCardOpen(project)}
                    className="inline-flex cursor-pointer items-center gap-2 border border-structural bg-elevated px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors group-hover:border-signal group-hover:bg-signal group-hover:text-canvas"
                  >
                    <span>Ver expediente</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Preload secondary drawer gallery images for instant zero-latency drawer inspection */}
        <div
          aria-hidden="true"
          className="pointer-events-none h-0 w-0 overflow-hidden opacity-0"
        >
          {Array.from(
            new Set(
              projects.flatMap((p) =>
                p.gallery
                  .map((g) => g.src)
                  .filter((src) => src !== p.coverImage)
              )
            )
          ).map((src) => (
            <img key={src} src={src} alt="" loading="eager" decoding="async" />
          ))}
        </div>
      </div>

      {/* Slide-over Technical Project Drawer */}
      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onQuoteSimilar={(project) => {
          setSelectedProject(null);
          onQuoteProject(project);
        }}
      />
    </section>
  );
}
