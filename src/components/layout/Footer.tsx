"use client";

import React from "react";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import type { SiteConfig } from "@/data/types";

interface FooterProps {
  site: SiteConfig;
}

export function Footer({ site }: FooterProps) {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      aria-label="Pie de página corporativo de Constructora AAA"
      className="bg-canvas pt-16 sm:pt-20"
    >
      {/* Structured Architectural Information Grid */}
      <div className="mx-auto max-w-[1680px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-px border border-structural bg-hairline md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary & Certifications */}
          <div className="flex flex-col justify-between bg-canvas p-6 sm:p-8 lg:col-span-4">
            <div>
              <span className="mono-tech text-[11px] uppercase tracking-[0.18em] text-brass">
                SEDE CORPORATIVA · CONFIGURACIÓN ESTÁTICA
              </span>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-ash">
                {site.tagline}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {site.contact.certifications.map((cert) => (
                <span
                  key={cert}
                  className="mono-tech border border-structural bg-elevated px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] text-ink/85"
                >
                  {cert}
                </span>
              ))}
            </div>
          </div>

          {/* Navigation Index */}
          <div className="bg-canvas p-6 sm:p-8 lg:col-span-2">
            <h2 className="mono-tech text-[11px] uppercase tracking-[0.16em] text-brass">
              Navegación
            </h2>
            <ul className="mt-5 space-y-3">
              {site.navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-sm text-ash transition-colors hover:text-ink"
                  >
                    <span className="mono-tech text-[10px] text-brass/80 group-hover:text-signal">
                      {item.index}
                    </span>
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Schedules */}
          <div className="bg-canvas p-6 sm:p-8 lg:col-span-3">
            <h2 className="mono-tech text-[11px] uppercase tracking-[0.16em] text-brass">
              Horarios operativos
            </h2>
            <ul className="mono-tech mt-5 space-y-3 text-xs leading-relaxed text-ash">
              <li className="text-ink">{site.contact.schedule.weekdays}</li>
              <li>{site.contact.schedule.saturday}</li>
              <li className="text-signal">{site.contact.schedule.emergency}</li>
            </ul>
          </div>

          {/* Fictional / Configurable Headquarters Contact */}
          <div className="flex flex-col justify-between bg-canvas p-6 sm:p-8 lg:col-span-3">
            <div>
              <h2 className="mono-tech text-[11px] uppercase tracking-[0.16em] text-brass">
                Contacto y oficina central
              </h2>
              <address className="mt-5 space-y-2 not-italic text-xs leading-relaxed text-ash">
                <p className="text-ink">{site.contact.headquarters}</p>
                <p>{site.contact.cityCountry}</p>
                <p className="mono-tech text-[11px] text-brass">
                  {site.contact.coordinates}
                </p>
                <p className="mono-tech pt-2 text-ink">
                  {site.contact.phoneDisplay}
                </p>
                <p className="mono-tech break-all">{site.contact.email}</p>
              </address>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-structural pt-4">
              <div className="flex items-center gap-4">
                {site.contact.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className="mono-tech inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.12em] text-ash transition-colors hover:text-signal"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Sub-bar + Back to Top */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-6">
          <div className="mono-tech flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-ash">
            <span>© 2026 {site.contact.companyLegal}</span>
            <span className="hidden text-structural sm:inline">|</span>
            <span>DATOS DE CONTACTO CONFIGURABLES EN src/data/site.ts</span>
          </div>

          <button
            id="footer-back-to-top"
            type="button"
            onClick={handleScrollTop}
            className="group inline-flex cursor-pointer items-center gap-2.5 border border-structural bg-elevated px-4 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:border-signal hover:bg-signal hover:text-canvas"
          >
            <span className="mono-tech text-[11px]">Volver al inicio</span>
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {/* Monumental Edge-to-Edge Wordmark */}
      <div className="overflow-hidden border-t border-structural bg-elevated/40 px-2 pb-4 pt-6 sm:px-4 sm:pb-6 sm:pt-8">
        <p
          aria-hidden="true"
          className="display-footer select-none whitespace-nowrap text-center uppercase text-ink/95"
        >
          {site.brandName}
        </p>
      </div>
    </footer>
  );
}
