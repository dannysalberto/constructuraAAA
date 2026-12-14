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
      "Pilonos en H de hormigón postensado con tablero mixto acero-concreto atirantado",
    materials: [
      "Hormigón de alta resistencia f'c 55 MPa",
      "Acero estructural ASTM A572 Gr. 50",
      "Tirantes de torones galvanizados postensados",
      "Apoyos elastoméricos sísmicos de alta amortiguación",
    ],
    summary:
      "Cruce vial de 640 metros de longitud total sobre cañón rocoso de 95 metros de profundidad, ejecutado mediante dovelas sucesivas sin cimbra al fondo del valle.",
    challenge:
      "Acceso topográfico extremo con rachas de viento superiores a 110 km/h y exigencia de impacto cero sobre el cauce natural del cañón.",
    solution:
      "Se diseñó un sistema de carro de avance balanceado con monitoreo topográfico robótico en tiempo real y curado térmico controlado para los pilonos principales.",
    coverImage: viaductoSierraImg.src,
    gallery: [
      {
        src: viaductoSierraImg.src,
        alt: "Vista general del Viaducto Atirantado Sierra Alta al anochecer",
        caption:
          "Pilonos gemelos en hormigón visto y sistema atirantado simétrico.",
        code: "FIG.01 / ALZADO",
      },
      {
        src: detalleHormigonAceroImg.src,
        alt: "Detalle de unión entre hormigón visto y viga de acero estructural",
        caption:
          "Encuentro de acero estructural y concreto arquitectónico con tolerancia milimétrica.",
        code: "FIG.02 / NODO",
      },
    ],
    specs: [
      { label: "Claro principal", value: "210 m" },
      { label: "Volumen de hormigón", value: "28,400 m³" },
      { label: "Acero estructural", value: "4,120 ton" },
      { label: "Vida útil de diseño", value: "100 años" },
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
      "Pórticos rígidos y losas postensadas de concreto aparente con voladizo de 8.4 m",
    materials: [
      "Hormigón arquitectónico pigmentado con inhibidor salino",
      "Acero negro pavonado con protección marina C5-M",
      "Cristal laminado acústico Low-E de 24 mm",
      "Travertino apomazado y latón cepillado interior",
    ],
    summary:
      "Vivienda unifamiliar anclada directamente al macizo rocoso costero, con un volumen principal en voladizo que enmarca el horizonte oceánico y alberca infinita monolítica.",
    challenge:
      "Suelo de basalto fracturado, alta exposición a brisa marina agresiva y requerimiento de acabado en concreto visto sin revestimientos posteriores.",
    solution:
      "Anclajes activos de 14 metros en roca sólida, formulación de concreto con humo de sílice de permeabilidad ultrabaja y modulación completa de encofrados en BIM.",
    coverImage: casaFarallonImg.src,
    gallery: [
      {
        src: casaFarallonImg.src,
        alt: "Exterior de Residencia Monolítica Farallón sobre acantilado",
        caption:
          "Voladizo de 8.4 metros en hormigón visto y espejo de agua estructural.",
        code: "FIG.01 / VOLUMETRÍA",
      },
      {
        src: detalleInteriorResidenciaImg.src,
        alt: "Interior a doble altura de hormigón y escalera metálica en voladizo",
        caption:
          "Estancia a doble altura con escalera flotante de acero negro y concreto aparente.",
        code: "FIG.02 / INTERIOR",
      },
      {
        src: detalleHormigonAceroImg.src,
        alt: "Detalle constructivo de concreto encofrado en madera y acero",
        caption:
          "Detalle de veta encofrada, viga I vista y canaleta de latón cepillado.",
        code: "FIG.03 / DETALLE",
      },
    ],
    specs: [
      { label: "Voladizo máximo", value: "8.4 m" },
      { label: "Anclajes en roca", value: "42 uds" },
      { label: "Altura libre", value: "6.2 m" },
      { label: "Certificación", value: "LEED Gold" },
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
      "Armaduras metálicas espaciales de gran luz sobre columnas compuestas y losa postensada",
    materials: [
      "Acero estructural A992 pintado electrostáticamente",
      "Panel metálico aislado PIR de 100 mm color grafito",
      "Losa industrial superplana con fibra metálica",
      "Sistema integral contra incendio FM Approved",
    ],
    summary:
      "Plataforma logística automatizada Clase A con 52 andenes niveladores, patio de maniobras de hormigón hidráulico y centro de control administrativo integrado.",
    challenge:
      "Cronograma Fast-Track de 14 meses incluyendo terracerías masivas, subestación eléctrica de 8 MVA y planicidad extrema para operación de transelevadores autónomos.",
    solution:
      "Prefabricación simultánea de estructura metálica en tres talleres bajo modelo IFC único y colado nocturno continuo con reglas láser automatizadas.",
    coverImage: hubLogisticoNorteImg.src,
    gallery: [
      {
        src: hubLogisticoNorteImg.src,
        alt: "Fachada exterior del Hub Logístico Intermodal Norte al anochecer",
        caption:
          "Envolvente metálica grafito, cerchas expuestas y zona de andenes.",
        code: "FIG.01 / FACHADA",
      },
      {
        src: plantaEnsambleVanguardImg.src,
        alt: "Nave interior de gran luz con piso pulido y marcos de acero",
        caption:
          "Nave interior libre de columnas intermedias y piso de alta planicidad.",
        code: "FIG.02 / NAVE",
      },
    ],
    specs: [
      { label: "Altura libre interior", value: "14.5 m" },
      { label: "Capacidad de losa", value: "8 ton/m²" },
      { label: "Andenes equipados", value: "52 uds" },
      { label: "Planicidad", value: "FF68 / FL47" },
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
      "Núcleo central rígido de hormigón armado con exoesqueleto perimetral y amortiguadores viscosos",
    materials: [
      "Concreto arquitectónico entintado carbón f'c 45 MPa",
      "Barandales y balcones de acero anodizado negro",
      "Plafones exteriores de latón cepillado arquitectónico",
      "Aislamiento acústico flotante en entrepisos",
    ],
    summary:
      "Edificio residencial de 24 niveles y 5 sótanos de excavación profunda con exoesqueleto portante visto que libera por completo las plantas interiores de columnas.",
    challenge:
      "Zona sísmica de alta exigencia y predio urbano compacto rodeado de edificaciones patrimoniales colindantes.",
    solution:
      "Muro Milán perimetral instrumentado con inclinómetros digitales y sistema dual con disipadores viscosos calibrados mediante análisis sísmico tiempo-historia.",
    coverImage: torreMonolitoImg.src,
    gallery: [
      {
        src: torreMonolitoImg.src,
        alt: "Vista contrapicada de la fachada brutalista de Torre Residencial Monolito 24",
        caption:
          "Exoesqueleto en hormigón carbón y balcones en voladizo con iluminación cálida.",
        code: "FIG.01 / EXOESQUELETO",
      },
      {
        src: detalleInteriorResidenciaImg.src,
        alt: "Interior penthouse de doble altura en Torre Monolito",
        caption:
          "Penthouse en doble altura con carpintería de acero negro y luz rasante.",
        code: "FIG.02 / PENTHOUSE",
      },
    ],
    specs: [
      { label: "Niveles sobre rasante", value: "24 pisos" },
      { label: "Sótanos estructurales", value: "5 niveles" },
      { label: "Unidades residenciales", value: "76 lofts" },
      { label: "Deriva sísmica máx.", value: "< 0.008" },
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
      "Presa de contrafuertes masivos de hormigón compactado con rodillo y compuertas radiales",
    materials: [
      "Hormigón masivo de bajo calor de hidratación",
      "Compuertas de acero inoxidable dúplex 2205",
      "Pasarelas en voladizo de acero galvanizado pesado",
      "Inyecciones de consolidación epóxica en roca",
    ],
    summary:
      "Obra hidráulica de control de avenidas y generación limpia con cuatro vanos de descarga, puente grúa de maniobras y galería interna de auscultación.",
    challenge:
      "Control térmico en colados masivos de concreto para evitar fisuración por retracción y desvío temporal del caudal durante dos temporadas de lluvia.",
    solution:
      "Planta dosificadora con hielo en escamas en sitio, red de serpentines de enfriamiento y modelación CFD validada en laboratorio hidráulico.",
    coverImage: centralHidraulicaSurImg.src,
    gallery: [
      {
        src: centralHidraulicaSurImg.src,
        alt: "Contrafuertes de hormigón y compuertas de Central Hidráulica Sur",
        caption:
          "Cuatro vanos de vertedero en concreto masivo y pasarelas técnicas de acero.",
        code: "FIG.01 / VERTEDERO",
      },
      {
        src: detalleHormigonAceroImg.src,
        alt: "Detalle estructural de muro de hormigón y viga metálica",
        caption:
          "Control de juntas de expansión y anclajes metálicos embebidos.",
        code: "FIG.02 / JUNTA",
      },
    ],
    specs: [
      { label: "Caudal de diseño", value: "3,200 m³/s" },
      { label: "Concreto masivo", value: "94,000 m³" },
      { label: "Altura de cortina", value: "58 m" },
      { label: "Sensores activos", value: "164 pts" },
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
      "Pórticos rígidos de alma llena con puentes grúa de 40 toneladas y lucernarios en diente de sierra",
    materials: [
      "Acero estructural laminado en caliente A572",
      "Piso industrial densificado con litio y cuarzo",
      "Lucernarios de policarbonato celular de control solar",
      "Mezzanine técnico en losacero compuesta",
    ],
    summary:
      "Nave de manufactura de precisión con iluminación cenital natural calibrada, infraestructura de aire comprimido en anillo y tres líneas de puentes grúa de servicio pesado.",
    challenge:
      "Soportar cargas dinámicas de puentes grúa de 40 toneladas manteniendo cero vibración transmitida hacia las celdas de metrología láser adyacentes.",
    solution:
      "Cimentaciones desacopladas con juntas elastoméricas de aislamiento vibratorio y vigas carril calibradas mediante estación total láser.",
    coverImage: plantaEnsambleVanguardImg.src,
    gallery: [
      {
        src: plantaEnsambleVanguardImg.src,
        alt: "Interior de Planta de Ensamble Vanguard Tech con pórticos oscuros y lucernarios",
        caption:
          "Pórticos de acero oscuro, iluminación cenital y losa densificada de alto tránsito.",
        code: "FIG.01 / INTERIOR",
      },
      {
        src: hubLogisticoNorteImg.src,
        alt: "Vista exterior nocturna de nave industrial y patio logístico",
        caption:
          "Fachada de embarque y vialidad perimetral de concreto hidráulico.",
        code: "FIG.02 / EXTERIOR",
      },
    ],
    specs: [
      { label: "Puentes grúa", value: "3 × 40 ton" },
      { label: "Claro transversal", value: "38 m" },
      { label: "Iluminación natural", value: "+62% ahorro" },
      { label: "Subestación", value: "12 MVA" },
    ],
  },
];
