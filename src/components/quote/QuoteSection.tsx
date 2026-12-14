"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MessageSquare,
  RotateCcw,
} from "lucide-react";
import {
  QUOTE_AREA_PRESETS,
  QUOTE_PROJECT_TYPES,
  QUOTE_TIMELINES,
  buildMailtoUrl,
  buildWhatsAppUrl,
  estimateEngineeringDuration,
  formatQuoteSummaryText,
  generateReferenceCode,
} from "@/data";
import type { QuoteFormValues, SiteConfig } from "@/data/types";
import { ArchitecturalRule } from "@/components/ui/ArchitecturalRule";
import { MagneticButton } from "@/components/ui/MagneticButton";

interface QuoteSectionProps {
  site: SiteConfig;
  preselectedTypeId?: string | null;
  preselectedArea?: number | null;
  preselectedNote?: string | null;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  areaM2?: string;
}

const INITIAL_VALUES: QuoteFormValues = {
  fullName: "",
  company: "",
  email: "",
  phone: "",
  projectTypeId: QUOTE_PROJECT_TYPES[0].id,
  areaM2: QUOTE_PROJECT_TYPES[0].defaultArea,
  location: "",
  timeline: QUOTE_TIMELINES[0],
  notes: "",
};

export function QuoteSection({
  site,
  preselectedTypeId,
  preselectedArea,
  preselectedNote,
}: QuoteSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [values, setValues] = useState<QuoteFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRefCode, setSubmittedRefCode] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Sync external pre-selections from ServicesBento or ProjectDrawer
  useEffect(() => {
    if (!preselectedTypeId && !preselectedArea && !preselectedNote) return;
    setSubmittedRefCode(null);
    setValues((prev) => {
      const matchedType = QUOTE_PROJECT_TYPES.find(
        (t) => t.id === preselectedTypeId
      );
      const nextArea = preselectedArea
        ? Math.min(
            matchedType?.maxArea ?? 100000,
            Math.max(matchedType?.minArea ?? 300, preselectedArea)
          )
        : matchedType
          ? matchedType.defaultArea
          : prev.areaM2;

      return {
        ...prev,
        projectTypeId: matchedType ? matchedType.id : prev.projectTypeId,
        areaM2: nextArea,
        notes: preselectedNote ? preselectedNote : prev.notes,
      };
    });
  }, [preselectedTypeId, preselectedArea, preselectedNote]);

  const activeProjectType = useMemo(() => {
    return (
      QUOTE_PROJECT_TYPES.find((t) => t.id === values.projectTypeId) ??
      QUOTE_PROJECT_TYPES[0]
    );
  }, [values.projectTypeId]);

  const estimatedDuration = useMemo(
    () => estimateEngineeringDuration(activeProjectType, values.areaM2),
    [activeProjectType, values.areaM2]
  );

  const summaryText = useMemo(() => {
    if (!submittedRefCode) return "";
    return formatQuoteSummaryText(values, activeProjectType, submittedRefCode);
  }, [values, activeProjectType, submittedRefCode]);

  const handleTypeSelect = (typeId: string) => {
    const nextType = QUOTE_PROJECT_TYPES.find((t) => t.id === typeId);
    if (!nextType) return;
    setValues((prev) => ({
      ...prev,
      projectTypeId: nextType.id,
      areaM2: Math.min(
        nextType.maxArea,
        Math.max(nextType.minArea, prev.areaM2 || nextType.defaultArea)
      ),
    }));
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (values.fullName.trim().length < 2) {
      nextErrors.fullName = "Ingresa tu nombre completo para emitir el expediente.";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(values.email.trim())) {
      nextErrors.email = "Ingresa un correo electrónico corporativo o personal válido.";
    }
    if (
      Number.isNaN(values.areaM2) ||
      values.areaM2 < activeProjectType.minArea
    ) {
      nextErrors.areaM2 = `La superficie mínima para esta tipología es ${activeProjectType.minArea.toLocaleString("es-ES")} m².`;
    }
    return nextErrors;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const code = generateReferenceCode(activeProjectType.code);
    setSubmittedRefCode(code);
    setCopied(false);
  };

  const handleCopySummary = async () => {
    if (!summaryText) return;
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement("textarea");
      textarea.value = summaryText;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "absolute";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    }
  };

  return (
    <section
      id="contacto"
      aria-label="Solicitud técnica de cotización"
      className="scroll-mt-16 border-b border-structural bg-elevated/45 py-16 sm:scroll-mt-[72px] sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1680px] px-4 sm:px-6 lg:px-10">
        <ArchitecturalRule
          index="04 / COTIZACIÓN"
          eyebrow="INICIO DE EXPEDIENTE TÉCNICO"
          title="Evaluemos la viabilidad y alcance de tu obra."
          subtitle="Configura los parámetros preliminares de tu proyecto. Generamos un resumen técnico inmediato listo para enviar a nuestro equipo por WhatsApp o correo."
          rightMeta={`RESPUESTA DE INGENIERÍA < 24 H · ${site.availability.quarter}`}
        />

        <div className="mt-10 grid grid-cols-1 gap-px border border-structural bg-hairline lg:grid-cols-12">
          {/* Left Column: Interactive Form or Animated Confirmation */}
          <div className="bg-canvas p-6 sm:p-8 lg:col-span-8 lg:p-10">
            <AnimatePresence mode="wait">
              {submittedRefCode ? (
                <motion.div
                  key="quote-confirmation"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-6"
                  aria-live="polite"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-structural pb-6">
                    <div className="flex items-start gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-signal bg-signal/15 text-signal">
                        <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <span className="mono-tech block text-[11px] uppercase tracking-[0.16em] text-brass">
                          EXPEDIENTE PRELIMINAR GENERADO · SIN ENVÍO A SERVIDOR
                        </span>
                        <h3 className="mt-1 font-display text-2xl font-semibold text-ink sm:text-3xl">
                          Resumen listo para canal directo
                        </h3>
                      </div>
                    </div>

                    <span className="mono-tech border border-structural bg-elevated px-3 py-1.5 text-xs font-medium text-signal">
                      {submittedRefCode}
                    </span>
                  </div>

                  {/* Preformatted Technical Summary Box */}
                  <div className="border border-structural bg-elevated p-5">
                    <div className="mono-tech mb-3 flex items-center justify-between text-[10px] uppercase tracking-[0.16em] text-ash">
                      <span>MEMORIA PRELIMINAR DE SOLICITUD</span>
                      <span className="text-brass">FORMATO TEXTO PLANO</span>
                    </div>
                    <pre className="mono-tech overflow-x-auto whitespace-pre-wrap text-xs leading-relaxed text-ink/90">
                      {summaryText}
                    </pre>
                  </div>

                  {/* Actionable Handoff Buttons (Copy, WhatsApp, Mailto) */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <button
                      id="quote-copy-summary"
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex cursor-pointer items-center justify-center gap-2 border border-structural bg-elevated px-4 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:border-ink/40 hover:bg-surface"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-signal" aria-hidden="true" />
                          <span>Resumen copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4 text-brass" aria-hidden="true" />
                          <span>Copiar resumen</span>
                        </>
                      )}
                    </button>

                    <a
                      id="quote-open-whatsapp"
                      href={buildWhatsAppUrl(summaryText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 border border-signal bg-signal px-4 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-canvas transition-colors hover:bg-signal-hover"
                    >
                      <MessageSquare className="h-4 w-4" aria-hidden="true" />
                      <span>Enviar por WhatsApp</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>

                    <a
                      id="quote-open-email"
                      href={buildMailtoUrl(
                        summaryText,
                        submittedRefCode,
                        activeProjectType.label
                      )}
                      className="inline-flex items-center justify-center gap-2 border border-brass/50 bg-elevated px-4 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-brass transition-colors hover:border-brass hover:bg-surface"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Abrir correo</span>
                    </a>
                  </div>

                  <div className="border-t border-structural pt-5">
                    <button
                      id="quote-reset-btn"
                      type="button"
                      onClick={() => setSubmittedRefCode(null)}
                      className="mono-tech inline-flex cursor-pointer items-center gap-2 text-xs uppercase tracking-[0.14em] text-ash transition-colors hover:text-ink"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Editar parámetros o iniciar nueva consulta</span>
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="quote-form"
                  onSubmit={handleSubmit}
                  noValidate
                  initial={prefersReducedMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                  className="space-y-8"
                >
                  {/* Step 01: Project Type Selector */}
                  <fieldset>
                    <legend className="mono-tech mb-4 block text-[11px] uppercase tracking-[0.16em] text-brass">
                      01 · Selecciona la tipología de obra
                    </legend>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {QUOTE_PROJECT_TYPES.map((type) => {
                        const isSelected = values.projectTypeId === type.id;
                        return (
                          <button
                            key={type.id}
                            id={`quote-type-${type.id}`}
                            type="button"
                            onClick={() => handleTypeSelect(type.id)}
                            aria-pressed={isSelected}
                            className={`relative flex cursor-pointer flex-col border p-4 text-left transition-colors ${
                              isSelected
                                ? "border-signal bg-surface"
                                : "border-structural bg-elevated/60 hover:border-ink/30 hover:bg-elevated"
                            }`}
                          >
                            <div className="flex w-full items-center justify-between">
                              <span className="mono-tech text-[10px] uppercase tracking-[0.14em] text-brass">
                                {type.code}
                              </span>
                              <span
                                className={`h-2.5 w-2.5 border ${
                                  isSelected
                                    ? "border-signal bg-signal"
                                    : "border-structural bg-transparent"
                                }`}
                                aria-hidden="true"
                              />
                            </div>
                            <span className="mt-2 font-display text-base font-semibold text-ink">
                              {type.label}
                            </span>
                            <span className="mt-1 text-xs leading-relaxed text-ash">
                              {type.description}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  {/* Step 02: Estimated Area m² Range & Presets */}
                  <div className="border-t border-structural pt-7">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <label
                        htmlFor="quote-area-slider"
                        className="mono-tech text-[11px] uppercase tracking-[0.16em] text-brass"
                      >
                        02 · Rango estimado de superficie (m²)
                      </label>
                      <span className="mono-tech text-2xl font-medium text-ink">
                        {values.areaM2.toLocaleString("es-ES")}{" "}
                        <span className="text-sm text-signal">m²</span>
                      </span>
                    </div>

                    <div className="mt-5">
                      <input
                        id="quote-area-slider"
                        type="range"
                        min={activeProjectType.minArea}
                        max={activeProjectType.maxArea}
                        step={activeProjectType.maxArea >= 25000 ? 500 : 100}
                        value={values.areaM2}
                        onChange={(e) => {
                          setValues((prev) => ({
                            ...prev,
                            areaM2: Number(e.target.value),
                          }));
                          setErrors((prev) => ({ ...prev, areaM2: undefined }));
                        }}
                        aria-invalid={Boolean(errors.areaM2)}
                        className="aaa-range w-full"
                      />
                      <div className="mono-tech mt-2 flex justify-between text-[10px] text-ash">
                        <span>
                          Mín. {activeProjectType.minArea.toLocaleString("es-ES")}{" "}
                          m²
                        </span>
                        <span>
                          Máx. {activeProjectType.maxArea.toLocaleString("es-ES")}{" "}
                          m²
                        </span>
                      </div>
                    </div>

                    {/* Quick Area Presets */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      {QUOTE_AREA_PRESETS.filter(
                        (preset) =>
                          preset.m2 >= activeProjectType.minArea &&
                          preset.m2 <= activeProjectType.maxArea
                      ).map((preset) => {
                        const isActive = values.areaM2 === preset.m2;
                        return (
                          <button
                            key={preset.label}
                            type="button"
                            onClick={() =>
                              setValues((prev) => ({
                                ...prev,
                                areaM2: preset.m2,
                              }))
                            }
                            className={`mono-tech cursor-pointer border px-3 py-1.5 text-[11px] transition-colors ${
                              isActive
                                ? "border-signal bg-signal/15 text-signal"
                                : "border-structural bg-elevated text-ash hover:border-ink/30 hover:text-ink"
                            }`}
                          >
                            {preset.label} · {preset.tier}
                          </button>
                        );
                      })}
                    </div>

                    {errors.areaM2 ? (
                      <p role="alert" className="mt-2 text-xs text-signal">
                        {errors.areaM2}
                      </p>
                    ) : null}
                  </div>

                  {/* Step 03: Contact & Technical Details */}
                  <div className="border-t border-structural pt-7">
                    <p className="mono-tech mb-4 text-[11px] uppercase tracking-[0.16em] text-brass">
                      03 · Datos de contacto y ubicación del predio
                    </p>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="quote-fullName"
                          className="mono-tech mb-1.5 block text-[11px] uppercase tracking-[0.12em] text-ash"
                        >
                          Nombre completo <span className="text-signal">*</span>
                        </label>
                        <input
                          id="quote-fullName"
                          name="fullName"
                          type="text"
                          required
                          autoComplete="name"
                          placeholder="Arq. / Ing. Sofía Mendoza"
                          value={values.fullName}
                          onChange={(e) => {
                            setValues((prev) => ({
                              ...prev,
                              fullName: e.target.value,
                            }));
                            setErrors((prev) => ({
                              ...prev,
                              fullName: undefined,
                            }));
                          }}
                          aria-invalid={Boolean(errors.fullName)}
                          aria-describedby={
                            errors.fullName ? "quote-fullName-error" : undefined
                          }
                          className={`w-full border bg-elevated px-3.5 py-3 text-sm text-ink placeholder:text-ash/55 transition-colors focus:border-signal focus:outline-none ${
                            errors.fullName
                              ? "border-signal"
                              : "border-structural"
                          }`}
                        />
                        {errors.fullName ? (
                          <p
                            id="quote-fullName-error"
                            role="alert"
                            className="mt-1.5 text-xs text-signal"
                          >
                            {errors.fullName}
                          </p>
                        ) : null}
                      </div>

                      <div>
                        <label
                          htmlFor="quote-company"
                          className="mono-tech mb-1.5 block text-[11px] uppercase tracking-[0.12em] text-ash"
                        >
                          Empresa / Desarrolladora
                        </label>
                        <input
                          id="quote-company"
                          name="company"
                          type="text"
                          autoComplete="organization"
                          placeholder="Grupo Inmobiliario Norte"
                          value={values.company}
                          onChange={(e) =>
                            setValues((prev) => ({
                              ...prev,
                              company: e.target.value,
                            }))
                          }
                          className="w-full border border-structural bg-elevated px-3.5 py-3 text-sm text-ink placeholder:text-ash/55 transition-colors focus:border-signal focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="quote-email"
                          className="mono-tech mb-1.5 block text-[11px] uppercase tracking-[0.12em] text-ash"
                        >
                          Correo electrónico <span className="text-signal">*</span>
                        </label>
                        <input
                          id="quote-email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          placeholder="direccion@empresa.com"
                          value={values.email}
                          onChange={(e) => {
                            setValues((prev) => ({
                              ...prev,
                              email: e.target.value,
                            }));
                            setErrors((prev) => ({
                              ...prev,
                              email: undefined,
                            }));
                          }}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={
                            errors.email ? "quote-email-error" : undefined
                          }
                          className={`w-full border bg-elevated px-3.5 py-3 text-sm text-ink placeholder:text-ash/55 transition-colors focus:border-signal focus:outline-none ${
                            errors.email ? "border-signal" : "border-structural"
                          }`}
                        />
                        {errors.email ? (
                          <p
                            id="quote-email-error"
                            role="alert"
                            className="mt-1.5 text-xs text-signal"
                          >
                            {errors.email}
                          </p>
                        ) : null}
                      </div>

                      <div>
                        <label
                          htmlFor="quote-phone"
                          className="mono-tech mb-1.5 block text-[11px] uppercase tracking-[0.12em] text-ash"
                        >
                          Teléfono / WhatsApp
                        </label>
                        <input
                          id="quote-phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          placeholder="+52 55 0000 0000"
                          value={values.phone}
                          onChange={(e) =>
                            setValues((prev) => ({
                              ...prev,
                              phone: e.target.value,
                            }))
                          }
                          className="w-full border border-structural bg-elevated px-3.5 py-3 text-sm text-ink placeholder:text-ash/55 transition-colors focus:border-signal focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="quote-location"
                          className="mono-tech mb-1.5 block text-[11px] uppercase tracking-[0.12em] text-ash"
                        >
                          Ciudad o ubicación de obra
                        </label>
                        <input
                          id="quote-location"
                          name="location"
                          type="text"
                          placeholder="Monterrey, Querétaro, CDMX..."
                          value={values.location}
                          onChange={(e) =>
                            setValues((prev) => ({
                              ...prev,
                              location: e.target.value,
                            }))
                          }
                          className="w-full border border-structural bg-elevated px-3.5 py-3 text-sm text-ink placeholder:text-ash/55 transition-colors focus:border-signal focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="quote-timeline"
                          className="mono-tech mb-1.5 block text-[11px] uppercase tracking-[0.12em] text-ash"
                        >
                          Horizonte de inicio
                        </label>
                        <select
                          id="quote-timeline"
                          name="timeline"
                          value={values.timeline}
                          onChange={(e) =>
                            setValues((prev) => ({
                              ...prev,
                              timeline: e.target
                                .value as QuoteFormValues["timeline"],
                            }))
                          }
                          className="w-full border border-structural bg-elevated px-3.5 py-3 text-sm text-ink transition-colors focus:border-signal focus:outline-none"
                        >
                          {QUOTE_TIMELINES.map((item) => (
                            <option key={item} value={item}>
                              {item}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="mt-4">
                      <label
                        htmlFor="quote-notes"
                        className="mono-tech mb-1.5 block text-[11px] uppercase tracking-[0.12em] text-ash"
                      >
                        Requerimientos estructurales o comentarios
                      </label>
                      <textarea
                        id="quote-notes"
                        name="notes"
                        rows={3}
                        placeholder="Indica si ya cuentas con anteproyecto arquitectónico, mecánica de suelos, terreno en pendiente o requisitos de carga..."
                        value={values.notes}
                        onChange={(e) =>
                          setValues((prev) => ({
                            ...prev,
                            notes: e.target.value,
                          }))
                        }
                        className="w-full resize-y border border-structural bg-elevated px-3.5 py-3 text-sm text-ink placeholder:text-ash/55 transition-colors focus:border-signal focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Submit Action */}
                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-structural pt-6">
                    <p className="mono-tech max-w-md text-[11px] leading-relaxed text-ash">
                      Validación local inmediata: no almacenamos datos en bases
                      externas; podrás copiar el resumen o enviarlo por canal
                      directo.
                    </p>

                    <MagneticButton
                      id="quote-submit-btn"
                      type="submit"
                      className="border border-signal bg-signal px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-canvas hover:bg-signal-hover"
                    >
                      <span>Generar expediente técnico</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </MagneticButton>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Right Column: Live Preliminary Technical Readout */}
          <aside
            aria-label="Resumen técnico en vivo"
            className="flex flex-col justify-between bg-elevated p-6 sm:p-8 lg:col-span-4"
          >
            <div>
              <div className="flex items-center justify-between border-b border-structural pb-4">
                <span className="mono-tech text-[11px] uppercase tracking-[0.16em] text-brass">
                  LECTURA TÉCNICA EN VIVO
                </span>
                <span className="mono-tech text-[11px] text-signal">
                  {activeProjectType.code}
                </span>
              </div>

              <dl className="mt-6 space-y-5">
                <div className="border-b border-structural pb-4">
                  <dt className="mono-tech text-[10px] uppercase tracking-[0.16em] text-ash">
                    Tipología seleccionada
                  </dt>
                  <dd className="mt-1 font-display text-xl font-semibold text-ink">
                    {activeProjectType.label}
                  </dd>
                </div>

                <div className="border-b border-structural pb-4">
                  <dt className="mono-tech text-[10px] uppercase tracking-[0.16em] text-ash">
                    Superficie objetivo
                  </dt>
                  <dd className="mono-tech mt-1 text-2xl font-medium text-ink">
                    {values.areaM2.toLocaleString("es-ES")}{" "}
                    <span className="text-sm text-signal">m²</span>
                  </dd>
                </div>

                <div className="border-b border-structural pb-4">
                  <dt className="mono-tech text-[10px] uppercase tracking-[0.16em] text-ash">
                    Plazo referencial estimado
                  </dt>
                  <dd className="mono-tech mt-1 text-lg font-medium text-brass">
                    {estimatedDuration}
                  </dd>
                </div>

                <div>
                  <dt className="mono-tech text-[10px] uppercase tracking-[0.16em] text-ash">
                    Metodología recomendada
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-ink/90">
                    {activeProjectType.methodology}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Direct Contact Reference Block */}
            <div className="mt-10 border border-structural bg-canvas p-5">
              <p className="mono-tech text-[10px] uppercase tracking-[0.16em] text-brass">
                MESA DE INGENIERÍA DIRECTA
              </p>
              <p className="mono-tech mt-2 text-sm text-ink">
                {site.contact.phoneDisplay}
              </p>
              <p className="mono-tech mt-1 break-all text-xs text-ash">
                {site.contact.email}
              </p>
              <p className="mt-3 border-t border-structural pt-3 text-[11px] text-ash">
                {site.contact.schedule.weekdays}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
