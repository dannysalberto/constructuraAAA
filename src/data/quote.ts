import type {
  QuoteAreaPreset,
  QuoteFormValues,
  QuoteProjectTypeOption,
} from "./types";
import { SITE_CONFIG } from "./site";

export const QUOTE_PROJECT_TYPES: QuoteProjectTypeOption[] = [
  {
    id: "residencial-premium",
    label: "Residencial Premium",
    category: "Residencial",
    code: "TYP-RES",
    description: "Vivienda de autor, torre boutique o conjunto habitacional en hormigón visto.",
    minArea: 450,
    maxArea: 25000,
    defaultArea: 1800,
    estimatedMonthsBase: 14,
    methodology: "BIM LOD 400 + Acabado Arquitectónico Llave en Mano",
  },
  {
    id: "nave-industrial",
    label: "Nave Industrial / Logística",
    category: "Industrial",
    code: "TYP-IND",
    description: "Planta de manufactura, centro de distribución Clase A o cámara frigorífica.",
    minArea: 1500,
    maxArea: 80000,
    defaultArea: 12000,
    estimatedMonthsBase: 11,
    methodology: "Fast-Track Design-Build + Losa Laser Screed FF65",
  },
  {
    id: "obra-civil",
    label: "Obra Civil e Infraestructura",
    category: "Civil",
    code: "TYP-CIV",
    description: "Puentes, viaductos, cimentaciones profundas, obras hidráulicas y vialidades.",
    minArea: 2000,
    maxArea: 100000,
    defaultArea: 18000,
    estimatedMonthsBase: 18,
    methodology: "EPC Geotécnico + Control Estructural AASHTO / ACI",
  },
  {
    id: "remodelacion-estructural",
    label: "Remodelación / Refuerzo",
    category: "Remodelación",
    code: "TYP-REF",
    description: "Rehabilitación sísmica, ampliación estructural o reconversión industrial.",
    minArea: 300,
    maxArea: 15000,
    defaultArea: 2200,
    estimatedMonthsBase: 8,
    methodology: "Escaneo LiDAR + Intervención Estructural por Fases",
  },
];

export const QUOTE_AREA_PRESETS: QuoteAreaPreset[] = [
  { label: "800 m²", m2: 800, tier: "Boutique" },
  { label: "2,500 m²", m2: 2500, tier: "Mediana escala" },
  { label: "10,000 m²", m2: 10000, tier: "Gran formato" },
  { label: "35,000 m²", m2: 35000, tier: "Infraestructura" },
];

export const QUOTE_TIMELINES: QuoteFormValues["timeline"][] = [
  "Inmediato (0-3 meses)",
  "Mediano plazo (3-6 meses)",
  "Planificación (6+ meses)",
];

export function estimateEngineeringDuration(
  projectType: QuoteProjectTypeOption,
  areaM2: number
): string {
  const scaleFactor = Math.log10(Math.max(areaM2, 300) / 500 + 1);
  const minMonths = Math.max(6, Math.round(projectType.estimatedMonthsBase * (0.72 + scaleFactor * 0.42)));
  const maxMonths = minMonths + Math.max(3, Math.round(minMonths * 0.22));
  return `${minMonths} — ${maxMonths} meses`;
}

export function generateReferenceCode(projectTypeCode: string): string {
  const year = new Date().getFullYear();
  const suffix = Math.floor(1000 + Math.random() * 9000);
  return `AAA-${projectTypeCode.replace("TYP-", "")}-${year}-${suffix}`;
}

export function formatQuoteSummaryText(
  values: QuoteFormValues,
  projectType: QuoteProjectTypeOption,
  referenceCode: string
): string {
  const duration = estimateEngineeringDuration(projectType, values.areaM2);
  return [
    `SOLICITUD TÉCNICA DE COTIZACIÓN — ${SITE_CONFIG.brandName}`,
    `Referencia: ${referenceCode}`,
    `--------------------------------------------------`,
    `Solicitante: ${values.fullName}${values.company ? ` (${values.company})` : ""}`,
    `Correo: ${values.email}`,
    `Teléfono: ${values.phone || "No especificado"}`,
    `Tipología: ${projectType.label} [${projectType.code}]`,
    `Superficie estimada: ${values.areaM2.toLocaleString("es-ES")} m²`,
    `Ubicación de obra: ${values.location || "Por definir"}`,
    `Horizonte de inicio: ${values.timeline}`,
    `Metodología sugerida: ${projectType.methodology}`,
    `Plazo referencial: ${duration}`,
    values.notes.trim() ? `Notas técnicas: ${values.notes.trim()}` : null,
  ]
    .filter(Boolean)
    .join("\n");
}

export function buildWhatsAppUrl(summaryText: string): string {
  const encoded = encodeURIComponent(summaryText);
  return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encoded}`;
}

export function buildMailtoUrl(
  summaryText: string,
  referenceCode: string,
  projectLabel: string
): string {
  const subject = encodeURIComponent(
    `[${referenceCode}] Solicitud de cotización — ${projectLabel}`
  );
  const body = encodeURIComponent(summaryText);
  return `mailto:${SITE_CONFIG.contact.email}?subject=${subject}&body=${body}`;
}
