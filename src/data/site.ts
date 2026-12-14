import type { SiteConfig } from "./types";

export const SITE_CONFIG: SiteConfig = {
  brandName: "CONSTRUCTORA AAA",
  monogram: "AAA",
  tagline: "Ingeniería estructural, obra civil y arquitectura de alta permanencia.",
  availability: {
    quarter: "Q1 2027",
    status: "Agenda abierta",
    slotsAvailable: 3,
  },
  navigation: [
    { index: "01", label: "Servicios", href: "#servicios" },
    { index: "02", label: "Obras", href: "#obras" },
    { index: "03", label: "Proceso", href: "#proceso" },
    { index: "04", label: "Contacto", href: "#contacto" },
  ],
  hero: {
    eyebrow: "INGENIERÍA CIVIL · INDUSTRIAL · RESIDENCIAL PREMIUM",
    headlineLines: ["CONSTRUIMOS", "ESTRUCTURAS", "QUE PERDURAN"] as const,
    subcopy:
      "Ejecutamos infraestructura crítica, plantas industriales de gran luz y arquitectura residencial monolítica bajo control BIM 5D y tolerancias milimétricas.",
    primaryCta: "Solicitar cotización",
    secondaryCta: "Explorar obras",
    metrics: [
      {
        id: "area",
        value: "482,400",
        unit: "m²",
        label: "Superficie estructural ejecutada",
        code: "KPI-01",
      },
      {
        id: "years",
        value: "24",
        unit: "AÑOS",
        label: "Trayectoria ininterrumpida en obra",
        code: "KPI-02",
      },
      {
        id: "projects",
        value: "138",
        unit: "OBRAS",
        label: "Proyectos entregados llave en mano",
        code: "KPI-03",
      },
    ],
  },
  contact: {
    isSampleData: true,
    companyLegal: "Constructora AAA Ingeniería & Obras S.A. (Datos de ejemplo)",
    headquarters: "Av. Reforma Estructural 1480, Torre Norte Piso 12",
    cityCountry: "Ciudad de México · Operaciones LATAM",
    coordinates: "19.4326° N, 99.1332° W",
    phoneDisplay: "+52 55 4180 9200",
    whatsappNumber: "525541809200",
    email: "ingenieria@constructora-aaa.example",
    schedule: {
      weekdays: "Lun — Vie · 07:30 a 18:30",
      saturday: "Sáb · 08:30 a 13:00 (Supervisión de obra)",
      emergency: "Guardia técnica 24/7 para contratos activos",
    },
    certifications: [
      "ISO 9001:2015 Calidad",
      "ISO 45001 Seguridad en Obra",
      "ISO 19650 Gestión BIM",
    ],
    socials: [
      { label: "LinkedIn", href: "#contacto" },
      { label: "Instagram", href: "#obras" },
      { label: "ArchDaily", href: "#obras" },
    ],
  },
};
