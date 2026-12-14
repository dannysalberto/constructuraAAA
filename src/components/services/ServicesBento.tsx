"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { ServiceItem } from "@/data/types";
import { ArchitecturalRule } from "@/components/ui/ArchitecturalRule";

interface ServicesBentoProps {
  services: ServiceItem[];
  onSelectServiceForQuote?: (serviceId: string) => void;
}

const SPAN_CLASSES: Record<string, string> = {
  "obra-civil": "lg:col-span-2 lg:row-span-2",
  "residencial-premium": "lg:col-span-1 lg:row-span-2",
  "remodelacion-estructural": "lg:col-span-1 lg:row-span-1",
  "gestion-bim": "lg:col-span-1 lg:row-span-1",
  "naves-industriales": "lg:col-span-2 lg:row-span-1",
  "llave-en-mano": "lg:col-span-2 lg:row-span-1",
};

export function ServicesBento({
  services,
  onSelectServiceForQuote,
}: ServicesBentoProps) {
  const prefersReducedMotion = useReducedMotion();
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);

  // Explicit architectural ordering so asymmetric cells form a tight 4-column matrix
  const orderedIds = [
    "obra-civil",
    "residencial-premium",
    "remodelacion-estructural",
    "gestion-bim",
    "naves-industriales",
    "llave-en-mano",
  ];

  const orderedServices = orderedIds
    .map((id) => services.find((s) => s.id === id))
    .filter((s): s is ServiceItem => Boolean(s));

  return (
    <section
      id="servicios"
      aria-label="Servicios y capacidades técnicas"
      className="scroll-mt-16 border-b border-structural bg-canvas py-16 sm:scroll-mt-[72px] sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1680px] px-4 sm:px-6 lg:px-10">
        <ArchitecturalRule
          index="01 / CAPACIDADES"
          eyebrow="ESPECIALIZACIÓN ESTRUCTURAL"
          title="Ingeniería integral para obras de alta exigencia."
          subtitle="Seis disciplinas coordinadas bajo una sola dirección técnica, con normativas internacionales y control digital en cada fase."
          rightMeta="6 SISTEMAS DE EJECUCIÓN · ISO 9001 / 19650"
        />

        {/* Exposed 1px Architectural Bento Matrix */}
        <div className="mt-10 grid grid-cols-1 gap-px border border-structural bg-hairline md:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[minmax(275px,auto)]">
          {orderedServices.map((service, index) => {
            const isHeroCell = service.id === "obra-civil";
            const isTallCell = service.id === "residencial-premium";
            const isExpanded = expandedCardId === service.id;

            return (
              <motion.article
                key={service.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: prefersReducedMotion ? 0 : index * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onMouseEnter={() => setExpandedCardId(service.id)}
                onMouseLeave={() => setExpandedCardId(null)}
                onFocus={() => setExpandedCardId(service.id)}
                className={`group relative flex flex-col justify-between overflow-hidden bg-elevated p-6 transition-colors duration-300 hover:bg-surface sm:p-8 ${
                  SPAN_CLASSES[service.id] ?? ""
                }`}
              >
                {/* Hover top structural accent shift */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-[2px] origin-left bg-signal transition-transform duration-300 ${
                    isExpanded ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />

                {/* Top Meta Row */}
                <div>
                  <div className="mb-6 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2.5">
                      <span className="mono-tech text-xs font-medium text-signal">
                        {service.code}
                      </span>
                      <span className="text-structural">/</span>
                      <span className="mono-tech text-[10px] uppercase tracking-[0.16em] text-brass">
                        {service.category}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectServiceForQuote?.(service.id)}
                      aria-label={`Cotizar servicio de ${service.title}`}
                      className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center border border-structural bg-canvas text-ash transition-all duration-200 group-hover:border-signal group-hover:bg-signal group-hover:text-canvas"
                    >
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {/* Title & Editorial Copy */}
                  <h3
                    className={`font-display font-semibold tracking-[-0.03em] text-ink ${
                      isHeroCell
                        ? "text-3xl leading-[1.02] sm:text-4xl lg:text-[2.6rem]"
                        : "text-2xl leading-[1.08]"
                    }`}
                  >
                    {service.title}
                  </h3>

                  <p
                    className={`mt-4 text-sm leading-relaxed text-ash ${
                      isHeroCell ? "max-w-xl sm:text-base" : ""
                    }`}
                  >
                    {service.summary}
                  </p>

                  {/* Deliverables list on larger asymmetric tiles */}
                  {isHeroCell || isTallCell ? (
                    <ul className="mt-6 space-y-2 border-t border-structural pt-5">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-ink/85"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1 w-1 shrink-0 bg-brass"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>

                {/* Bottom Technical Sheet Reveal (JetBrains Mono) */}
                <div className="mt-8 border-t border-structural pt-5">
                  <div className="flex items-baseline justify-between gap-4">
                    <div>
                      <span className="mono-tech block text-lg font-medium text-ink sm:text-xl">
                        {service.accentMetric.value}
                      </span>
                      <span className="text-[11px] text-ash">
                        {service.accentMetric.label}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedCardId((prev) =>
                          prev === service.id ? null : service.id
                        )
                      }
                      aria-expanded={isExpanded}
                      className="mono-tech cursor-pointer text-[10px] uppercase tracking-[0.16em] text-brass transition-colors hover:text-signal"
                    >
                      {isExpanded ? "Ocultar ficha −" : "Ficha técnica +"}
                    </button>
                  </div>

                  {/* Hover / Focus / Click Technical Spec Reveal */}
                  <div
                    className={`grid transition-all duration-300 ${
                      isExpanded
                        ? "mt-4 grid-rows-[1fr] opacity-100"
                        : "mt-0 grid-rows-[0fr] opacity-0 group-hover:mt-4 group-hover:grid-rows-[1fr] group-hover:opacity-100"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <dl className="mono-tech grid grid-cols-1 gap-2 border border-structural bg-canvas/80 p-3.5 text-[11px] sm:grid-cols-2">
                        <div>
                          <dt className="text-[10px] uppercase tracking-[0.14em] text-ash">
                            Normativa
                          </dt>
                          <dd className="mt-0.5 text-ink">
                            {service.technicalSheet.normative}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[10px] uppercase tracking-[0.14em] text-ash">
                            Tolerancia
                          </dt>
                          <dd className="mt-0.5 text-brass">
                            {service.technicalSheet.tolerance}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[10px] uppercase tracking-[0.14em] text-ash">
                            Capacidad
                          </dt>
                          <dd className="mt-0.5 text-ink">
                            {service.technicalSheet.typicalSpan}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[10px] uppercase tracking-[0.14em] text-ash">
                            Modalidad
                          </dt>
                          <dd className="mt-0.5 text-signal">
                            {service.technicalSheet.deliveryModel}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
