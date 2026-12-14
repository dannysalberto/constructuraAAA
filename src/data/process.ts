import type { ProcessPhase } from "./types";

export const PROCESS_PHASES: ProcessPhase[] = [
  {
    id: "diagnostico-suelo",
    stepNumber: "01",
    title: "Diagnóstico y Suelo",
    shortTitle: "Diagnóstico",
    durationShare: "15% del plazo",
    headline: "La certeza estructural comienza bajo la rasante.",
    description:
      "Antes de trazar una sola línea arquitectónica, caracterizamos el terreno con sondeos geotécnicos profundos, topografía LiDAR aérea y auditoría normativa para eliminar sorpresas de cimentación y presupuesto.",
    deliverables: [
      "Estudio de mecánica de suelos y capacidad portante (SPT / CPT)",
      "Nube de puntos topográfica LiDAR con precisión submétrica",
      "Matriz de riesgos geotécnicos, hidráulicos y normativos",
      "Presupuesto paramétrico clase 4 con cronograma maestro preliminar",
    ],
    qualityMilestones: [
      {
        code: "QA-01A",
        label: "Ensayos triaxiales y estratigrafía certificada",
        standard: "ASTM D1586",
      },
      {
        code: "QA-01B",
        label: "Dictamen de factibilidad estructural y uso de suelo",
        standard: "RCDF / IBC",
      },
      {
        code: "QA-01C",
        label: "Validación de accesos de maquinaria y logística de sitio",
        standard: "ISO 45001",
      },
    ],
    telemetry: {
      bimLod: "LOD 200",
      qaCheckpoints: "12 hitos",
      toleranceTarget: "±5 mm topo",
      primaryTeam: "Geotecnia + Dirección Técnica",
    },
    blueprintLayers: {
      axisCode: "EJE Z -18.00 m",
      elevation: "ESTRATO BASÁLTICO / NIVEL FREÁTICO",
      gridHighlight: "foundation",
    },
  },
  {
    id: "ingenieria-bim",
    stepNumber: "02",
    title: "Ingeniería y BIM",
    shortTitle: "Ingeniería BIM",
    durationShare: "25% del plazo",
    headline: "Construimos el edificio dos veces: primero en gemelo digital.",
    description:
      "Nuestro equipo de cálculo estructural e instalaciones federa todas las disciplinas en un modelo BIM LOD 400. Cada colisión se resuelve en escritorio, cerrando cubicaciones exactas y compras críticas antes de movilizar maquinaria.",
    deliverables: [
      "Memoria de cálculo sísmico no lineal y planos de taller estructurales",
      "Modelo BIM federado (Estructura + MEP + Arquitectura) en IFC 4.3",
      "Simulación constructiva 4D y presupuesto cerrado 5D",
      "Plan de procura temprana de aceros, equipos y encofrados especiales",
    ],
    qualityMilestones: [
      {
        code: "QA-02A",
        label: "Auditoría de cero colisiones críticas (Clash Detection)",
        standard: "ISO 19650",
      },
      {
        code: "QA-02B",
        label: "Revisión por pares del diseño sísmico y cimentación",
        standard: "ACI 318 / AISC",
      },
      {
        code: "QA-02C",
        label: "Aprobación de muestras de hormigón arquitectónico y aceros",
        standard: "ACI 303R",
      },
    ],
    telemetry: {
      bimLod: "LOD 400",
      qaCheckpoints: "28 hitos",
      toleranceTarget: "0 colisiones",
      primaryTeam: "Cálculo Estructural + BIM Lab",
    },
    blueprintLayers: {
      axisCode: "MODELO IFC 4.3",
      elevation: "COORDINACIÓN 5D / CLASH FREE",
      gridHighlight: "bim",
    },
  },
  {
    id: "ejecucion-control",
    stepNumber: "03",
    title: "Ejecución y Control",
    shortTitle: "Ejecución",
    durationShare: "50% del plazo",
    headline: "Disciplina industrial en campo, trazabilidad diaria en tablero.",
    description:
      "Desplegamos frentes simultáneos bajo metodología Last Planner System, laboratorio de materiales en sitio y reportes semanales con fotogrametría de dron y curvas S de avance físico-financiero.",
    deliverables: [
      "Ejecución de obra negra, estructura metálica/hormigón e instalaciones",
      "Ensayos diarios de revenimiento, cilindros a 7/14/28 días y soldaduras NDT",
      "Reportes semanales de avance 4D con comparativa dron vs. modelo BIM",
      "Control estricto de seguridad industrial (cero accidentes incapacitantes)",
    ],
    qualityMilestones: [
      {
        code: "QA-03A",
        label: "Pruebas ultrasónicas y radiográficas en uniones soldadas",
        standard: "AWS D1.1",
      },
      {
        code: "QA-03B",
        label: "Verificación láser de plomos, niveles y planicidad de losas",
        standard: "ASTM E1155",
      },
      {
        code: "QA-03C",
        label: "Pruebas hidrostáticas, megado eléctrico y hermeticidad",
        standard: "NFPA / ASHRAE",
      },
    ],
    telemetry: {
      bimLod: "LOD 450",
      qaCheckpoints: "64 hitos",
      toleranceTarget: "±1.5 mm obra",
      primaryTeam: "Residencia de Obra + QA/QC",
    },
    blueprintLayers: {
      axisCode: "COTA +34.50 m",
      elevation: "MONTAJE ESTRUCTURAL / CONTROL QA",
      gridHighlight: "structure",
    },
  },
  {
    id: "entrega-llave-en-mano",
    stepNumber: "04",
    title: "Entrega Llave en Mano",
    shortTitle: "Entrega",
    durationShare: "10% del plazo",
    headline: "Puesta en marcha impecable y garantía estructural documentada.",
    description:
      "Realizamos commissioning integral de todos los sistemas electromecánicos, recorridos de lista cero defectos y entrega del gemelo digital As-Built listo para operación y mantenimiento patrimonial a largo plazo.",
    deliverables: [
      "Commissioning y balanceo de sistemas HVAC, eléctricos e hidráulicos",
      "Dossier digital As-Built (planos finales, garantías y certificados)",
      "Modelo BIM LOD 500 para Facility Management",
      "Póliza de garantía estructural y programa de mantenimiento preventivo",
    ],
    qualityMilestones: [
      {
        code: "QA-04A",
        label: "Inspección final de acabados y cierre de punch-list al 100%",
        standard: "AAA-ZERO",
      },
      {
        code: "QA-04B",
        label: "Capacitación operativa al equipo técnico del cliente",
        standard: "ISO 55001",
      },
      {
        code: "QA-04C",
        label: "Acta de entrega-recepción y liberación de garantía extendida",
        standard: "FIDIC",
      },
    ],
    telemetry: {
      bimLod: "LOD 500",
      qaCheckpoints: "18 hitos",
      toleranceTarget: "0 defectos",
      primaryTeam: "Commissioning + Postventa",
    },
    blueprintLayers: {
      axisCode: "AS-BUILT FINAL",
      elevation: "OPERACIÓN ACTIVA / GARANTÍA 10 AÑOS",
      gridHighlight: "handover",
    },
  },
];
