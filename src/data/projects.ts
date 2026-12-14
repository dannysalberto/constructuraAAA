import type { ProjectItem } from "./types";

import viaductoSierraImg from "@/assets/projects/viaducto-sierra.jpg";
import casaFarallonImg from "@/assets/projects/casa-farallon.jpg";
import hubLogisticoNorteImg from "@/assets/projects/hub-logistico-norte.jpg";
import torreMonolitoImg from "@/assets/projects/torre-monolito.jpg";
import centralHidraulicaSurImg from "@/assets/projects/central-hidraulica-sur.jpg";
import plantaEnsambleVanguardImg from "@/assets/projects/planta-ensamble-vanguard.jpg";
import detalleHormigonAceroImg from "@/assets/projects/detalle-hormigon-acero.jpg";
import detalleInteriorResidenciaImg from "@/assets/projects/detalle-interior-residencia.jpg";

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "viaducto-sierra-alta",
    code: "AAA-CIV-01",
    title: "Viaducto Atirantado Sierra Alta",
    category: "Civil",
    location: "Corredor Montañoso Norte, Nuevo León",
    coordinates: "25.6866° N, 100.3161° W",
    year: 2025,
    areaM2: 34800,
    durationMonths: 26,
    structuralSystem:
      "Puente atirantado de hormigón visto y acero de alta resistencia diseñado para librar el cañón sin apoyos en el fondo.",
    materials: [
      "Hormigón visto de alta durabilidad",
      "Acero estructural de alta resistencia",
      "Cables tensados con protección anticorrosión",
      "Apoyos sísmicos de última generación",
    ],
    summary:
      "Cruce vial de 640 metros sobre un cañón de 95 metros de profundidad, construido por tramos suspendidos sin invadir el cauce natural.",
    challenge:
      "Terreno montañoso de difícil acceso, vientos fuertes de más de 110 km/h y la exigencia de no afectar el entorno del cañón.",
    solution:
      "Construcción por tramos avanzando desde los extremos con monitoreo constante y control de calidad en cada etapa.",
    coverImage: viaductoSierraImg.src,
    gallery: [
      {
        src: viaductoSierraImg.src,
        alt: "Vista general del Viaducto Atirantado Sierra Alta al anochecer",
        caption:
          "Torres principales en hormigón visto y sistema de tirantes simétricos.",
        code: "FIG.01 / ALZADO",
      },
      {
        src: detalleHormigonAceroImg.src,
        alt: "Detalle de unión entre hormigón visto y viga de acero estructural",
        caption:
          "Acabado de precisión en la unión entre concreto aparente y acero.",
        code: "FIG.02 / NODO",
      },
    ],
    specs: [
      { label: "Longitud libre", value: "210 m" },
      { label: "Vida útil estimada", value: "100 años" },
      { label: "Acero utilizado", value: "4,120 ton" },
      { label: "Profundidad", value: "95 m" },
    ],
  },
  {
    id: "casa-farallon",
    code: "AAA-RES-02",
    title: "Residencia Monolítica Farallón",
    category: "Residencial",
    location: "Acantilado Pacífico, Baja California",
    coordinates: "31.8667° N, 116.5964° W",
    year: 2025,
    areaM2: 1420,
    durationMonths: 18,
    structuralSystem:
      "Residencia anclada directamente al acantilado con terraza en voladizo de 8.4 metros y grandes claros abiertos al océano.",
    materials: [
      "Concreto aparente resistente a la brisa marina",
      "Acero negro con protección anticorrosiva costera",
      "Ventanales acústicos con aislamiento térmico",
      "Piedra travertino y detalles en latón cepillado",
    ],
    summary:
      "Vivienda unifamiliar sobre acantilado rocoso con volumen principal en voladizo hacia el mar y alberca infinita integrada.",
    challenge:
      "Terreno rocoso irregular, exposición directa a la salinidad marina y acabado en concreto visto sin recubrimientos adicionales.",
    solution:
      "Anclaje profundo directo en roca sólida, mezcla especial impermeable para clima costero y diseño modular de acabados.",
    coverImage: casaFarallonImg.src,
    gallery: [
      {
        src: casaFarallonImg.src,
        alt: "Exterior de Residencia Monolítica Farallón sobre acantilado",
        caption:
          "Terraza volada de 8.4 metros en concreto visto y alberca infinita.",
        code: "FIG.01 / VOLUMETRÍA",
      },
      {
        src: detalleInteriorResidenciaImg.src,
        alt: "Interior a doble altura de hormigón y escalera metálica en voladizo",
        caption:
          "Estancia a doble altura con escalera flotante de acero y concreto aparente.",
        code: "FIG.02 / INTERIOR",
      },
      {
        src: detalleHormigonAceroImg.src,
        alt: "Detalle constructivo de concreto encofrado en madera y acero",
        caption:
          "Acabado en concreto texturizado con madera, acero visto y latón.",
        code: "FIG.03 / DETALLE",
      },
    ],
    specs: [
      { label: "Terraza volada", value: "8.4 m" },
      { label: "Certificación", value: "LEED Gold" },
      { label: "Altura interior", value: "6.2 m" },
      { label: "Anclajes en roca", value: "42 puntos" },
    ],
  },
  {
    id: "hub-logistico-norte",
    code: "AAA-IND-03",
    title: "Hub Logístico Intermodal Norte",
    category: "Industrial",
    location: "Parque Aeroindustrial, Querétaro",
    coordinates: "20.5888° N, 100.3899° W",
    year: 2024,
    areaM2: 68500,
    durationMonths: 14,
    structuralSystem:
      "Nave industrial de gran altura libre de columnas intermedias, equipada con pisos de alta resistencia y zona completa de embarque.",
    materials: [
      "Estructura metálica prefabricada de rápida instalación",
      "Paneles térmicos aislantes en fachada y cubierta",
      "Piso industrial reforzado de alta planicidad",
      "Red integral de protección contra incendios",
    ],
    summary:
      "Centro logístico Clase A con 52 andenes de carga, patio de maniobras y oficinas administrativas integradas.",
    challenge:
      "Plazo ajustado de 14 meses incluyendo nivelación del terreno, subestación eléctrica y pisos nivelados para operación automatizada.",
    solution:
      "Fabricación simultánea de la estructura en taller y montaje continuo en obra para cumplir la entrega a tiempo.",
    coverImage: hubLogisticoNorteImg.src,
    gallery: [
      {
        src: hubLogisticoNorteImg.src,
        alt: "Fachada exterior del Hub Logístico Intermodal Norte al anochecer",
        caption:
          "Fachada metálica en tono grafito y zona de andenes de carga.",
        code: "FIG.01 / FACHADA",
      },
      {
        src: plantaEnsambleVanguardImg.src,
        alt: "Nave interior de gran luz con piso pulido y marcos de acero",
        caption:
          "Interior amplio sin columnas intermedias y piso industrial pulido.",
        code: "FIG.02 / NAVE",
      },
    ],
    specs: [
      { label: "Altura libre", value: "14.5 m" },
      { label: "Andenes de carga", value: "52 uds" },
      { label: "Capacidad de piso", value: "8 ton/m²" },
      { label: "Entrega", value: "14 meses" },
    ],
  },
  {
    id: "torre-monolito",
    code: "AAA-RES-04",
    title: "Torre Residencial Monolito 24",
    category: "Residencial",
    location: "Distrito Financiero Poniente, CDMX",
    coordinates: "19.3663° N, 99.2618° W",
    year: 2025,
    areaM2: 29400,
    durationMonths: 28,
    structuralSystem:
      "Edificio vertical con estructura exterior a la vista que libera el interior para lograr departamentos amplios y sin columnas.",
    materials: [
      "Concreto aparente entintado en tono carbón",
      "Balcones y herrería de acero anodizado negro",
      "Detalles exteriores en latón cepillado",
      "Aislamiento acústico entre niveles",
    ],
    summary:
      "Torre residencial de 24 niveles y 5 sótanos de estacionamiento, con diseño contemporáneo y plantas interiores abiertas.",
    challenge:
      "Construir en un terreno urbano compacto rodeado de edificios existentes, garantizando máxima seguridad sísmica.",
    solution:
      "Excavación profunda con muros de contención perimetrales y sistema de amortiguación sísmica de alto desempeño.",
    coverImage: torreMonolitoImg.src,
    gallery: [
      {
        src: torreMonolitoImg.src,
        alt: "Vista contrapicada de la fachada brutalista de Torre Residencial Monolito 24",
        caption:
          "Fachada en concreto carbón con balcones amplios e iluminación cálida.",
        code: "FIG.01 / EXOESQUELETO",
      },
      {
        src: detalleInteriorResidenciaImg.src,
        alt: "Interior penthouse de doble altura en Torre Monolito",
        caption:
          "Penthouse a doble altura con ventanales de acero negro y luz natural.",
        code: "FIG.02 / PENTHOUSE",
      },
    ],
    specs: [
      { label: "Niveles", value: "24 pisos" },
      { label: "Unidades", value: "76 lofts" },
      { label: "Sótanos", value: "5 niveles" },
      { label: "Seguridad", value: "Alta sismicidad" },
    ],
  },
  {
    id: "central-hidraulica-sur",
    code: "AAA-CIV-05",
    title: "Vertedero y Central Hidráulica Sur",
    category: "Civil",
    location: "Cuenca Río Bravo Sur, Jalisco",
    coordinates: "20.6597° N, 103.3496° W",
    year: 2024,
    areaM2: 46200,
    durationMonths: 32,
    structuralSystem:
      "Presa de concreto masivo con cuatro compuertas de control hidráulico y pasarelas de operación.",
    materials: [
      "Concreto de alta durabilidad para obras hidráulicas",
      "Compuertas de acero inoxidable de uso pesado",
      "Pasarelas y barandales de acero galvanizado",
      "Sellado impermeable en cimentación rocosa",
    ],
    summary:
      "Obra hidráulica para control de crecidas y generación de energía limpia con cuatro compuertas principales y área de maniobras.",
    challenge:
      "Trabajar en el cauce del río durante dos temporadas de lluvia manteniendo la calidad del concreto en grandes volúmenes.",
    solution:
      "Desvío temporal controlado del río y enfriamiento del concreto en sitio para evitar grietas durante el fraguado.",
    coverImage: centralHidraulicaSurImg.src,
    gallery: [
      {
        src: centralHidraulicaSurImg.src,
        alt: "Contrafuertes de hormigón y compuertas de Central Hidráulica Sur",
        caption:
          "Cuatro compuertas de vertedero en concreto y pasarelas de acero.",
        code: "FIG.01 / VERTEDERO",
      },
      {
        src: detalleHormigonAceroImg.src,
        alt: "Detalle estructural de muro de hormigón y viga metálica",
        caption:
          "Unión limpia entre muros de concreto y vigas metálicas.",
        code: "FIG.02 / JUNTA",
      },
    ],
    specs: [
      { label: "Altura de presa", value: "58 m" },
      { label: "Capacidad", value: "3,200 m³/s" },
      { label: "Compuertas", value: "4 principales" },
      { label: "Monitoreo", value: "164 sensores" },
    ],
  },
  {
    id: "planta-ensamble-vanguard",
    code: "AAA-IND-06",
    title: "Planta de Ensamble Vanguard Tech",
    category: "Industrial",
    location: "Corredor Automotriz Bajío, Guanajuato",
    coordinates: "21.1250° N, 101.6860° W",
    year: 2026,
    areaM2: 41000,
    durationMonths: 16,
    structuralSystem:
      "Nave industrial con estructura metálica para grúas de carga pesada y cubierta con iluminación natural.",
    materials: [
      "Estructura de acero de alta capacidad",
      "Piso industrial pulido resistente al desgaste",
      "Tragaluces de control solar en cubierta",
      "Mezzanine metálico para áreas operativas",
    ],
    summary:
      "Planta de manufactura de precisión con abundante luz natural y tres líneas de grúas para equipo pesado.",
    challenge:
      "Evitar que las vibraciones de las grúas de 40 toneladas afectaran las áreas de medición de precisión.",
    solution:
      "Cimentaciones independientes con aislamiento antivibración para proteger los equipos sensibles.",
    coverImage: plantaEnsambleVanguardImg.src,
    gallery: [
      {
        src: plantaEnsambleVanguardImg.src,
        alt: "Interior de Planta de Ensamble Vanguard Tech con pórticos oscuros y lucernarios",
        caption:
          "Interior de acero oscuro con iluminación natural y piso pulido.",
        code: "FIG.01 / INTERIOR",
      },
      {
        src: hubLogisticoNorteImg.src,
        alt: "Vista exterior nocturna de nave industrial y patio logístico",
        caption:
          "Fachada de embarque y patio perimetral de concreto.",
        code: "FIG.02 / EXTERIOR",
      },
    ],
    specs: [
      { label: "Capacidad grúas", value: "3 × 40 ton" },
      { label: "Ahorro de luz", value: "+62% natural" },
      { label: "Ancho libre", value: "38 m" },
      { label: "Entrega", value: "16 meses" },
    ],
  },
];
