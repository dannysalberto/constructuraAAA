"use client";

import React, { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import type { SiteConfig } from "@/data/types";
import { MagneticButton } from "@/components/ui/MagneticButton";

interface HeaderProps {
  site: SiteConfig;
}

export function Header({ site }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress, scrollY } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 34,
    restDelta: 0.001,
  });

  useEffect(() => {
    return scrollY.on("change", (latest) => {
      setIsScrolled(latest > 24);
    });
  }, [scrollY]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    if (menuOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    const handleMobileNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    document.body.style.overflow = "";
    setMenuOpen(false);
    if (href.startsWith("#")) {
      event.preventDefault();
      const target = document.getElementById(href.slice(1));
      if (target) {
        requestAnimationFrame(() => {
          target.scrollIntoView({
            behavior: prefersReducedMotion ? "auto" : "smooth",
            block: "start",
          });
        });
      }
    }
  };

  return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const handleMobileNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    document.body.style.overflow = "";
    setMenuOpen(false);
    if (href.startsWith("#")) {
      event.preventDefault();
      const target = document.getElementById(href.slice(1));
      if (target) {
        requestAnimationFrame(() => {
          target.scrollIntoView({
            behavior: prefersReducedMotion ? "auto" : "smooth",
            block: "start",
          });
        });
      }
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          isScrolled || menuOpen
            ? "border-b border-structural bg-canvas/85 backdrop-blur-md"
            : "border-b border-structural/60 bg-canvas/55 backdrop-blur-sm"
        }`}
      >
        {/* Scroll progress indicator along top hairline */}
        <motion.div
          aria-hidden="true"
          style={{
            scaleX: prefersReducedMotion ? scrollYProgress : smoothProgress,
          }}
          className="h-[2px] w-full origin-left bg-signal"
        />

        <div className="mx-auto flex h-16 max-w-[1680px] items-center justify-between px-4 sm:h-[72px] sm:px-6 lg:px-10">
          {/* Brand Monogram */}
          <a
            id="nav-brand-home"
            href="#inicio"
            onClick={() => setMenuOpen(false)}
            className="group flex items-center gap-3 focus-visible:outline-offset-4"
            aria-label={`${site.brandName} — Ir al inicio`}
          >
            <span className="flex h-9 w-11 items-center justify-center border border-structural bg-elevated transition-colors duration-200 group-hover:border-signal">
              <span className="font-display text-sm font-bold tracking-[0.06em] text-ink">
                {site.monogram}
              </span>
            </span>
            <span className="hidden flex-col sm:flex">
              <span className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-ink">
                Constructora
              </span>
              <span className="mono-tech text-[10px] uppercase tracking-[0.16em] text-ash">
                Ing. Estructural
              </span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Navegación principal"
            className="hidden items-center gap-1 lg:flex"
          >
            {site.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative flex items-center gap-2 px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-ash transition-colors duration-200 hover:text-ink"
              >
                <span className="mono-tech text-[10px] text-brass/80 transition-colors group-hover:text-signal">
                  {item.index}
                </span>
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-4 bottom-0 h-px origin-left scale-x-0 bg-signal transition-transform duration-200 group-hover:scale-x-100"
                />
              </a>
            ))}
          </nav>

          {/* Availability Status + Magnetic CTA */}
          <div className="flex items-center gap-3 sm:gap-5">
            <div
              className="hidden items-center gap-2.5 border-l border-structural pl-5 xl:flex"
              aria-label={`Disponibilidad de obra: ${site.availability.quarter}, ${site.availability.status}`}
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 bg-signal"
              />
              <span className="mono-tech text-[11px] uppercase tracking-[0.12em] text-ash">
                <strong className="font-medium text-ink">
                  {site.availability.quarter}
                </strong>{" "}
                · {site.availability.status} ({site.availability.slotsAvailable}{" "}
                cupos)
              </span>
            </div>

            <div className="hidden sm:block">
              <MagneticButton
                id="header-cta-quote"
                href="#contacto"
                className="border border-signal bg-signal px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-canvas hover:bg-signal-hover"
              >
                <span>{site.hero.primaryCta}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </MagneticButton>
            </div>

            {/* Mobile Menu Trigger */}
            <button
              id="mobile-menu-toggle"
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-overlay"
              aria-label={menuOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
              className="inline-flex h-10 items-center gap-2 border border-structural bg-elevated px-3 text-xs font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:border-ink/40 lg:hidden"
            >
              <span className="mono-tech text-[11px]">
                {menuOpen ? "Cerrar" : "Menú"}
              </span>
              {menuOpen ? (
                <X className="h-4 w-4 text-signal" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4 text-ink" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Brutalist Mobile Navigation */}
      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-nav-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Menú principal móvil"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.25 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-canvas px-6 pb-8 pt-24 lg:hidden"
          >
            <div className="border-t border-structural pt-6">
              <p className="mono-tech mb-6 text-[11px] uppercase tracking-[0.18em] text-brass">
                {site.availability.quarter} · {site.availability.status} ·{" "}
                {site.availability.slotsAvailable} frentes disponibles
              </p>

              <nav aria-label="Navegación móvil" className="flex flex-col">
                {site.navigation.map((item, idx) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleMobileNavClick(e, item.href)}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
                    transition={{
                      duration: 0.35,
                      delay: prefersReducedMotion ? 0 : idx * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group flex items-baseline justify-between border-b border-structural py-5"
                  >
                    <span className="font-display text-4xl font-bold uppercase tracking-[-0.03em] text-ink transition-colors group-hover:text-signal sm:text-5xl">
                      {item.label}
                    </span>
                    <span className="mono-tech text-xs text-brass">
                      {item.index}
                    </span>
                  </motion.a>
                ))}
              </nav>
            </div>

            <div className="space-y-4 border-t border-structural pt-6">
              <a
                href="#contacto"
                onClick={(e) => handleMobileNavClick(e, "#contacto")}
                className="flex w-full items-center justify-between bg-signal px-5 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-canvas"
              >
                <span>{site.hero.primaryCta}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <div className="mono-tech flex flex-wrap justify-between gap-2 text-[11px] text-ash">
                <span>{site.contact.phoneDisplay}</span>
                <span>{site.contact.coordinates}</span>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
