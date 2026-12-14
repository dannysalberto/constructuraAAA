"use client";

import React, { Suspense, lazy, useEffect, useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowUpRight, Compass } from "lucide-react";
import type { SiteConfig } from "@/data/types";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ArchitecturalBlueprintFallback } from "./ArchitecturalScene3D";

const LazyArchitecturalScene3D = lazy(() => import("./ArchitecturalScene3D"));

interface HeroProps {
  site: SiteConfig;
}

export function Hero({ site }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const scrollProgressRef = useRef(0);
  const prefersReducedMotion = useReducedMotion() ?? false;

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const headlineY = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const sceneOpacity = useTransform(scrollYProgress, [0, 0.92], [1, 0.35]);

  useEffect(() => {
    return scrollYProgress.on("change", (value) => {
      scrollProgressRef.current = value;
    });
  }, [scrollYProgress]);

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || event.pointerType === "touch") return;
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    pointerRef.current = { x: nx, y: ny };
  };

  const handlePointerLeave = () => {
    pointerRef.current = { x: 0, y: 0 };
  };

  return (
    <section
      id="inicio"
      ref={heroRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label="Presentación principal de Constructora AAA"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-x-clip border-b border-structural pt-16 sm:pt-[72px]"
    >
      {/* Interactive 3D Architectural Canvas Layer */}
      <motion.div
        style={prefersReducedMotion ? undefined : { opacity: sceneOpacity }}
        className="pointer-events-none absolute inset-0 z-0"
      >
        <Suspense fallback={<ArchitecturalBlueprintFallback />}>
          <LazyArchitecturalScene3D
            pointerRef={pointerRef}
            scrollProgressRef={scrollProgressRef}
            reducedMotion={prefersReducedMotion}
          />
        </Suspense>

        {/* Directional dark editorial veil ensuring WCAG AAA contrast on headline */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-canvas via-canvas/78 to-canvas/20 lg:via-canvas/62 lg:to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-canvas via-canvas/75 to-transparent"
        />
      </motion.div>

      {/* Main Hero Content Container */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1680px] flex-1 flex-col justify-end px-4 pb-10 pt-14 sm:px-6 sm:pb-14 sm:pt-20 lg:px-10 lg:pb-16">
        {/* Top technical metadata bar inside hero */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-structural pb-4 sm:mb-10">
          <p className="mono-tech text-[11px] uppercase tracking-[0.2em] text-brass">
            {site.hero.eyebrow}
          </p>
          <div className="mono-tech hidden items-center gap-4 text-[11px] uppercase tracking-[0.14em] text-ash md:flex">
            <span className="inline-flex items-center gap-1.5">
              <Compass className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
              <span>{site.contact.coordinates}</span>
            </span>
            <span className="text-structural">|</span>
            <span>MODELO ESTRUCTURAL BIM // INTERACTIVO</span>
          </div>
        </div>

        {/* Choreographed XXL Foreground Headline */}
        <motion.div
          style={prefersReducedMotion ? undefined : { y: headlineY }}
          className="max-w-[1160px]"
        >
          <h1 className="display-xxl uppercase text-ink">
            {site.hero.headlineLines.map((line, index) => (
              <span key={line} className="block overflow-hidden py-[0.04em]">
                <motion.span
                  className={`block ${
                    index === 2 ? "text-ink" : "text-ink"
                  }`}
                  initial={
                    prefersReducedMotion ? false : { y: "108%", opacity: 0.2 }
                  }
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    duration: 0.72,
                    delay: prefersReducedMotion ? 0 : 0.08 + index * 0.11,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {index === 2 ? (
                    <>
                      QUE{" "}
                      <span className="relative inline-block">
                        PERDURAN
                        <span
                          aria-hidden="true"
                          className="absolute -bottom-1 left-0 h-[4px] w-full bg-signal sm:h-[6px]"
                        />
                      </span>
                    </>
                  ) : (
                    line
                  )}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Subcopy + Magnetic Actions */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: prefersReducedMotion ? 0 : 0.44,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-8 grid grid-cols-1 gap-6 lg:mt-10 lg:grid-cols-12 lg:items-end"
          >
            <p className="max-w-xl text-base leading-relaxed text-ash sm:text-lg lg:col-span-6">
              {site.hero.subcopy}
            </p>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4 lg:col-span-6 lg:justify-end">
              <MagneticButton
                id="hero-cta-quote"
                href="#contacto"
                className="border border-signal bg-signal px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-canvas hover:bg-signal-hover sm:px-7"
              >
                <span>{site.hero.primaryCta}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>

              <MagneticButton
                id="hero-cta-portfolio"
                href="#obras"
                className="border border-structural bg-elevated/90 px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-ink backdrop-blur-sm hover:border-ink/40 hover:bg-surface sm:px-7"
              >
                <span>{site.hero.secondaryCta}</span>
              </MagneticButton>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Technical Panel Bar (3 Monospace KPIs + Explore Control) */}
      <div className="relative z-10 border-t border-structural bg-elevated/85 backdrop-blur-md">
        <div className="mx-auto grid max-w-[1680px] grid-cols-1 divide-y divide-structural sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-12">
          {site.hero.metrics.map((metric, idx) => (
            <div
              key={metric.id}
              className={`flex flex-col justify-between px-4 py-5 sm:px-6 lg:col-span-3 lg:px-8 lg:py-6 ${
                idx < site.hero.metrics.length
                  ? "sm:border-r sm:border-structural"
                  : ""
              }`}
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="mono-tech text-[10px] uppercase tracking-[0.18em] text-brass">
                  {metric.code}
                </span>
                <span className="mono-tech text-[10px] uppercase tracking-[0.14em] text-ash">
                  VERIFICADO
                </span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="mono-tech text-2xl font-medium tracking-tight text-ink sm:text-3xl">
                  {metric.value}
                </span>
                <span className="mono-tech text-xs font-medium uppercase tracking-[0.14em] text-signal">
                  {metric.unit}
                </span>
              </div>
              <p className="mt-1 text-xs text-ash">{metric.label}</p>
            </div>
          ))}

          {/* Exploration Cell */}
          <a
            id="hero-explore-services"
            href="#servicios"
            className="group flex items-center justify-between px-4 py-5 transition-colors duration-200 hover:bg-surface sm:px-6 lg:col-span-3 lg:px-8 lg:py-6"
          >
            <div>
              <span className="mono-tech block text-[10px] uppercase tracking-[0.18em] text-ash">
                SIGUIENTE SECCIÓN
              </span>
              <span className="mt-1 block font-display text-sm font-semibold uppercase tracking-[0.1em] text-ink transition-colors group-hover:text-signal">
                Capacidades y Servicios
              </span>
            </div>
            <span className="flex h-10 w-10 items-center justify-center border border-structural bg-canvas transition-colors duration-200 group-hover:border-signal group-hover:bg-signal group-hover:text-canvas">
              <ArrowDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
