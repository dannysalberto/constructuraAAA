"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, ShieldCheck } from "lucide-react";
import type { ProcessPhase } from "@/data/types";
import { ArchitecturalRule } from "@/components/ui/ArchitecturalRule";

interface ProcessSectionProps {
  phases: ProcessPhase[];
}

function ArchitecturalPhaseBlueprint({
  highlight,
  axisCode,
  elevation,
  stepNumber,
}: {
  highlight: ProcessPhase["blueprintLayers"]["gridHighlight"];
  axisCode: string;
  elevation: string;
  stepNumber: string;
}) {
  return (
    <div className="relative overflow-hidden border border-structural bg-canvas p-5 sm:p-6">
      <div className="mono-tech mb-4 flex items-center justify-between text-[10px] uppercase tracking-[0.16em]">
        <span className="text-brass">SECCIÓN TÉCNICA // FASE {stepNumber}</span>
        <span className="text-signal">{axisCode}</span>
      </div>

      <svg
        viewBox="0 0 640 300"
        className="h-auto w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={`Esquema constructivo para fase ${stepNumber}: ${elevation}`}
      >
        {/* Structural datum grid */}
        <g stroke="rgba(255,255,255,0.08)" strokeWidth="1">
          <line x1="40" y1="220" x2="600" y2="220" />
          <line x1="40" y1="150" x2="600" y2="150" strokeDasharray="3 5" />
          <line x1="40" y1="80" x2="600" y2="80" strokeDasharray="3 5" />
          <line x1="140" y1="24" x2="140" y2="275" strokeDasharray="3 5" />
          <line x1="320" y1="24" x2="320" y2="275" strokeDasharray="3 5" />
          <line x1="500" y1="24" x2="500" y2="275" strokeDasharray="3 5" />
        </g>

        {/* Subsurface Foundation & Piles (Phase 01 highlight) */}
        <g
          opacity={highlight === "foundation" ? 1 : 0.34}
          stroke={highlight === "foundation" ? "#E85D2A" : "#9CA0A8"}
          strokeWidth={highlight === "foundation" ? 1.8 : 1}
        >
          <rect x="115" y="220" width="410" height="16" fill="#181B20" />
          <rect x="145" y="236" width="18" height="44" fill="#121418" />
          <rect x="311" y="236" width="18" height="44" fill="#121418" />
          <rect x="477" y="236" width="18" height="44" fill="#121418" />
          <line x1="70" y1="220" x2="570" y2="220" strokeDasharray="6 3" />
        </g>

        {/* BIM Digital Wireframe Coordination Layer (Phase 02 highlight) */}
        <g
          opacity={highlight === "bim" ? 1 : 0.28}
          stroke={highlight === "bim" ? "#C9A96E" : "rgba(255,255,255,0.28)"}
          strokeWidth={highlight === "bim" ? 1.6 : 1}
        >
          <rect x="140" y="64" width="360" height="156" strokeDasharray="5 4" />
          <line x1="140" y1="116" x2="500" y2="116" />
          <line x1="140" y1="168" x2="500" y2="168" />
          <line x1="230" y1="64" x2="230" y2="220" />
          <line x1="410" y1="64" x2="410" y2="220" />
          {highlight === "bim" ? (
            <>
              <circle cx="230" cy="116" r="5" fill="#E85D2A" stroke="none" />
              <circle cx="410" cy="168" r="5" fill="#E85D2A" stroke="none" />
              <circle cx="320" cy="116" r="5" fill="#C9A96E" stroke="none" />
            </>
          ) : null}
        </g>

        {/* Main Brutalist Concrete & Steel Structure (Phase 03 highlight) */}
        <g opacity={highlight === "structure" || highlight === "handover" ? 1 : 0.35}>
          {/* Shear Core */}
          <rect
            x="160"
            y="64"
            width="64"
            height="156"
            fill="#1D2128"
            stroke={highlight === "structure" ? "#E85D2A" : "rgba(255,255,255,0.25)"}
            strokeWidth={highlight === "structure" ? 1.8 : 1}
          />
          {/* Cantilevered Floors */}
          <rect
            x="140"
            y="162"
            width="360"
            height="14"
            fill="#252A33"
            stroke={highlight === "structure" ? "#F4F2ED" : "rgba(255,255,255,0.2)"}
          />
          <rect
            x="160"
            y="108"
            width="375"
            height="16"
            fill="#2A303B"
            stroke={highlight === "structure" ? "#E85D2A" : "rgba(255,255,255,0.25)"}
          />
          {/* Roof Structural Truss */}
          <rect
            x="140"
            y="56"
            width="340"
            height="12"
            fill="#181B20"
            stroke="#C9A96E"
          />
        </g>

        {/* Handover Commissioned Warm Glow & Certification Envelope (Phase 04 highlight) */}
        {highlight === "handover" ? (
          <g>
            <rect
              x="224"
              y="124"
              width="256"
              height="38"
              fill="rgba(201, 169, 110, 0.16)"
              stroke="#C9A96E"
              strokeWidth="1.2"
            />
            <rect
              x="224"
              y="176"
              width="256"
              height="44"
              fill="rgba(232, 93, 42, 0.12)"
              stroke="#E85D2A"
              strokeWidth="1.2"
            />
            <circle cx="535" cy="116" r="5" fill="#E85D2A" />
            <line x1="535" y1="116" x2="585" y2="116" stroke="#E85D2A" />
          </g>
        ) : null}

        {/* Datum labels */}
        <g className="mono-tech" fontSize="10" fill="#9CA0A8">
          <text x="44" y="74">
            +34.50 m
          </text>
          <text x="44" y="144">
            +16.20 m
          </text>
          <text x="44" y="214">
            ±0.00 RASANTE
          </text>
          <text x="44" y="274" fill="#C9A96E">
            {elevation}
          </text>
        </g>
      </svg>
    </div>
  );
}

export function ProcessSection({ phases }: ProcessSectionProps) {
  const [activePhaseId, setActivePhaseId] = useState(phases[0]?.id ?? "");
  const prefersReducedMotion = useReducedMotion();

  const activePhase =
    phases.find((phase) => phase.id === activePhaseId) ?? phases[0];

  if (!activePhase) return null;

  return (
    <section
      id="proceso"
      aria-label="Proceso constructivo por fases"
      className="scroll-mt-16 border-b border-structural bg-canvas py-16 sm:scroll-mt-[72px] sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1680px] px-4 sm:px-6 lg:px-10">
        <ArchitecturalRule
          index="03 / METODOLOGÍA"
          eyebrow="PROCESO CONSTRUCTIVO"
          title="Cuatro fases auditables, cero improvisación en obra."
          subtitle="Cada etapa integra hitos obligatorios de control de calidad y trazabilidad digital antes de liberar la siguiente fase."
          rightMeta="LAST PLANNER SYSTEM · BIM 5D · ISO 19650"
        />

        <div className="mt-10 grid grid-cols-1 gap-px border border-structural bg-hairline lg:grid-cols-12">
          {/* Brutalist Phase Selector Rail (Tabs on Desktop, Accordion-ready Buttons on Mobile) */}
          <div
            role="tablist"
            aria-label="Fases del proceso constructivo"
            aria-orientation="vertical"
            className="flex flex-col divide-y divide-structural bg-elevated lg:col-span-4"
          >
            {phases.map((phase) => {
              const isSelected = phase.id === activePhase.id;
              return (
                <button
                  key={phase.id}
                  id={`process-tab-${phase.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`process-panel-${phase.id}`}
                  onClick={() => setActivePhaseId(phase.id)}
                  className={`group relative flex w-full cursor-pointer flex-col justify-between p-6 text-left transition-colors duration-200 sm:p-7 ${
                    isSelected
                      ? "bg-surface text-ink"
                      : "bg-elevated text-ash hover:bg-surface/60 hover:text-ink"
                  }`}
                >
                  {isSelected ? (
                    <motion.span
                      layoutId="process-active-bar"
                      transition={{
                        type: "spring",
                        stiffness: 360,
                        damping: 32,
                      }}
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 w-[3px] bg-signal"
                    />
                  ) : null}

                  <div className="flex w-full items-center justify-between gap-4">
                    <span
                      className={`mono-tech text-xs font-medium ${
                        isSelected ? "text-signal" : "text-brass"
                      }`}
                    >
                      FASE {phase.stepNumber}
                    </span>
                    <span className="mono-tech text-[10px] uppercase tracking-[0.14em] text-ash">
                      {phase.durationShare}
                    </span>
                  </div>

                  <span className="mt-3 font-display text-xl font-semibold tracking-[-0.02em] sm:text-2xl">
                    {phase.title}
                  </span>

                  <span className="mono-tech mt-2 text-[11px] text-ash">
                    {phase.telemetry.bimLod} · {phase.telemetry.qaCheckpoints}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Dynamic Phase Inspection Panel */}
          <div className="bg-elevated p-6 sm:p-8 lg:col-span-8 lg:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePhase.id}
                id={`process-panel-${activePhase.id}`}
                role="tabpanel"
                aria-labelledby={`process-tab-${activePhase.id}`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{
                  duration: prefersReducedMotion ? 0.01 : 0.28,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {/* Live Blueprint Visualization */}
                <ArchitecturalPhaseBlueprint
                  highlight={activePhase.blueprintLayers.gridHighlight}
                  axisCode={activePhase.blueprintLayers.axisCode}
                  elevation={activePhase.blueprintLayers.elevation}
                  stepNumber={activePhase.stepNumber}
                />

                {/* Phase Telemetry Strip */}
                <div className="mt-6 grid grid-cols-2 gap-px border border-structural bg-hairline sm:grid-cols-4">
                  <div className="bg-canvas p-3.5">
                    <span className="mono-tech block text-[10px] uppercase tracking-[0.14em] text-ash">
                      Nivel BIM
                    </span>
                    <span className="mono-tech mt-1 block text-sm font-medium text-ink">
                      {activePhase.telemetry.bimLod}
                    </span>
                  </div>
                  <div className="bg-canvas p-3.5">
                    <span className="mono-tech block text-[10px] uppercase tracking-[0.14em] text-ash">
                      Auditoría QA
                    </span>
                    <span className="mono-tech mt-1 block text-sm font-medium text-brass">
                      {activePhase.telemetry.qaCheckpoints}
                    </span>
                  </div>
                  <div className="bg-canvas p-3.5">
                    <span className="mono-tech block text-[10px] uppercase tracking-[0.14em] text-ash">
                      Tolerancia
                    </span>
                    <span className="mono-tech mt-1 block text-sm font-medium text-signal">
                      {activePhase.telemetry.toleranceTarget}
                    </span>
                  </div>
                  <div className="bg-canvas p-3.5">
                    <span className="mono-tech block text-[10px] uppercase tracking-[0.14em] text-ash">
                      Frente líder
                    </span>
                    <span className="mono-tech mt-1 block text-xs font-medium text-ink">
                      {activePhase.telemetry.primaryTeam}
                    </span>
                  </div>
                </div>

                {/* Narrative Headline & Description */}
                <div className="mt-7">
                  <h3 className="font-display text-2xl font-semibold leading-tight tracking-[-0.025em] text-ink sm:text-3xl">
                    {activePhase.headline}
                  </h3>
                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ash sm:text-base">
                    {activePhase.description}
                  </p>
                </div>

                {/* Deliverables + Quality Milestones Split */}
                <div className="mt-8 grid grid-cols-1 gap-6 border-t border-structural pt-7 md:grid-cols-2">
                  <div>
                    <h4 className="mono-tech mb-4 text-[11px] uppercase tracking-[0.16em] text-brass">
                      Entregables contractuales
                    </h4>
                    <ul className="space-y-3">
                      {activePhase.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm leading-relaxed text-ink/90"
                        >
                          <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center border border-structural bg-canvas text-signal">
                            <Check className="h-3 w-3" aria-hidden="true" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="mono-tech mb-4 flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-signal">
                      <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      Hitos de control de calidad
                    </h4>
                    <div className="divide-y divide-structural border border-structural bg-canvas">
                      {activePhase.qualityMilestones.map((milestone) => (
                        <div
                          key={milestone.code}
                          className="flex items-start justify-between gap-3 p-3.5"
                        >
                          <div>
                            <span className="mono-tech block text-[10px] text-brass">
                              {milestone.code}
                            </span>
                            <p className="mt-0.5 text-xs leading-relaxed text-ink/90">
                              {milestone.label}
                            </p>
                          </div>
                          <span className="mono-tech shrink-0 border border-structural bg-elevated px-2 py-0.5 text-[10px] text-ash">
                            {milestone.standard}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
