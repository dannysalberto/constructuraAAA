import type { ServiceItem } from "./types";

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "obra-civil",
    code: "SRV-01",
    title: "Obra Civil e Infraestructura",
    shortTitle: "Obra Civil",
    category: "INFRAESTRUCTURA MAYOR",
    summary:
      "Puentes atirantados, viaductos postensados, obras hidráulicas y cimentaciones profundas sobre geologías complejas con monitoreo geotécnico continuo.",
    span: "2x2",
    technicalSheet: {
      normative: "AASHTO LRFD / ACI 318-19",
      tolerance: "±2.5 mm en ejes principales",
      typicalSpan: "Luces libres hasta 180 m",
      deliveryModel: "EPC / Precio Alzado",
    },
    deliverables: [
      "Pilotes perforados y pantallas de contención",
      "Hormigón de alta resistencia (f'c ≥ 50 MPa)",
      "Instrumentación sísmica y pruebas de carga",
    ],
    accentMetric: {
      value: "50+ MPa",
      label: "Hormigón estructural de alto desempeño",
    },
  },
  {
    id: "residencial-premium",
    code: "SRV-02",
    title: "Edificación Residencial Premium",
    shortTitle: "Residencial",
    category: "ARQUITECTURA MONOLÍTICA",
    summary:
      "Residencias de autor y torres boutique en hormigón arquitectónico visto, grandes voladizos postensados y envolventes térmicas de precisión museográfica.",
    span: "1x2",
    technicalSheet: {
      normative: "ACI 303R Concreto Arquitectónico",
      tolerance: "±1.5 mm en plomos y juntas",
      typicalSpan: "Voladizos hasta 9.5 m",
      deliveryModel: "Administración / Llave en Mano",
    },
    deliverables: [
      "Encofrado fenolizado y tabla cepillada vista",
      "Carpintería metálica minimalista con RPT",
      "Integración domótica y acústica certificada",
    ],
    accentMetric: {
      value: "±1.5 mm",
      label: "Precisión de acabado arquitectónico",
    },
  },
  {
    id: "naves-industriales",
    code: "SRV-03",
    title: "Naves Industriales y Logística",
    shortTitle: "Industrial",
    category: "GRAN LUZ Y ALTA CARGA",
    summary:
      "Plantas de manufactura avanzada y centros logísticos Clase A con losas superplanas láser, marcos rígidos de acero y operación rápida en obra.",
    span: "2x1",
    technicalSheet: {
      normative: "AISC 360 / FM Global / ASTM E1155",
      tolerance: "Pisos FF65 / FL45 Laser Screed",
      typicalSpan: "Módulos libres de 36 × 18 m",
      deliveryModel: "Fast-Track / Design-Build",
    },
    deliverables: [
      "Pisos industriales postensados sin juntas",
      "Estructuras metálicas certificadas AWS D1.1",
      "Muelles niveladores y redes contra incendio NFPA",
    ],
    accentMetric: {
      value: "FF65 / FL45",
      label: "Planicidad certificada en losas",
    },
  },
  {
    id: "remodelacion-estructural",
    code: "SRV-04",
    title: "Remodelación Estructural",
    shortTitle: "Refuerzo",
    category: "REHABILITACIÓN SÍSMICA",
    summary:
      "Intervención de activos existentes mediante encamisados metálicos, fibra de carbono CFRP, recalces de cimentación y reconversión de uso sin demolición.",
    span: "1x1",
    technicalSheet: {
      normative: "ACI 440.2R / FEMA 356",
      tolerance: "Monitoreo láser 0.2 mm",
      typicalSpan: "Obras en edificios en operación",
      deliveryModel: "Intervención por Fases",
    },
    deliverables: [
      "Escaneo LiDAR y patología estructural",
      "Refuerzo con fibras de carbono y disipadores",
    ],
    accentMetric: {
      value: "100%",
      label: "Trazabilidad estructural previa y final",
    },
  },
  {
    id: "gestion-bim",
    code: "SRV-05",
    title: "Gestión BIM 5D",
    shortTitle: "BIM 5D",
    category: "COORDINACIÓN DIGITAL",
    summary:
      "Gemelo digital federado en LOD 400 que elimina interferencias MEP/estructurales antes de excavar, vinculando cantidades, costos y secuencia 4D en tiempo real.",
    span: "1x1",
    technicalSheet: {
      normative: "ISO 19650-1 / OpenBIM IFC 4.3",
      tolerance: "0 colisiones críticas en obra",
      typicalSpan: "Modelado LOD 350 — LOD 450",
      deliveryModel: "CDE Colaborativo en Nube",
    },
    deliverables: [
      "Detección automatizada de interferencias",
      "Control de avance 4D y cubicación 5D",
    ],
    accentMetric: {
      value: "-18%",
      label: "Reducción media de sobrecostos en campo",
    },
  },
  {
    id: "llave-en-mano",
    code: "SRV-06",
    title: "Ejecución Llave en Mano",
    shortTitle: "Llave en Mano",
    category: "CONTRATO INTEGRAL EPC",
    summary:
      "Un solo interlocutor técnico y financiero desde estudios de suelo y permisos hasta puesta en marcha, con precio cerrado y garantía estructural extendida.",
    span: "1x1",
    technicalSheet: {
      normative: "PMI / Contratos FIDIC",
      tolerance: "Desviación presupuestaria ≤ 1.5%",
      typicalSpan: "Cobertura integral 360°",
      deliveryModel: "Precio y Plazo Garantizado",
    },
    deliverables: [
      "Gestión de licencias y procura global",
      "Dossier As-Built y manual de mantenimiento",
    ],
    accentMetric: {
      value: "98.6%",
      label: "Entregas en fecha contractual pactada",
    },
  },
];
