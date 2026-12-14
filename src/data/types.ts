export type ProjectCategory = "Residencial" | "Industrial" | "Civil";

export type ProjectFilter = "Todas" | ProjectCategory;

export interface NavItem {
  label: string;
  href: string;
  index: string;
}

export interface HeroMetric {
  id: string;
  value: string;
  unit: string;
  label: string;
  code: string;
}

export interface SiteConfig {
  brandName: string;
  monogram: string;
  tagline: string;
  availability: {
    quarter: string;
    status: string;
    slotsAvailable: number;
  };
  navigation: NavItem[];
  hero: {
    eyebrow: string;
    headlineLines: readonly [string, string, string];
    subcopy: string;
    primaryCta: string;
    secondaryCta: string;
    metrics: HeroMetric[];
  };
  contact: {
    /** Datos ficticios centralizados para futura integración con CRM/API */
    isSampleData: boolean;
    companyLegal: string;
    headquarters: string;
    cityCountry: string;
    coordinates: string;
    phoneDisplay: string;
    whatsappNumber: string;
    email: string;
    schedule: {
      weekdays: string;
      saturday: string;
      emergency: string;
    };
    certifications: string[];
    socials: Array<{ label: string; href: string }>;
  };
}

export type BentoSpan = "2x2" | "1x2" | "2x1" | "1x1";

export interface ServiceItem {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  category: string;
  summary: string;
  span: BentoSpan;
  technicalSheet: {
    normative: string;
    tolerance: string;
    typicalSpan: string;
    deliveryModel: string;
  };
  deliverables: string[];
  accentMetric: {
    value: string;
    label: string;
  };
}

export interface ProjectGalleryImage {
  src: string;
  alt: string;
  caption: string;
  code: string;
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  category: ProjectCategory;
  location: string;
  coordinates: string;
  year: number;
  areaM2: number;
  durationMonths: number;
  structuralSystem: string;
  materials: string[];
  summary: string;
  challenge: string;
  solution: string;
  coverImage: string;
  gallery: ProjectGalleryImage[];
  specs: Array<{ label: string; value: string }>;
}

export interface ProcessPhase {
  id: string;
  stepNumber: string;
  title: string;
  shortTitle: string;
  durationShare: string;
  headline: string;
  description: string;
  deliverables: string[];
  qualityMilestones: Array<{
    code: string;
    label: string;
    standard: string;
  }>;
  telemetry: {
    bimLod: string;
    qaCheckpoints: string;
    toleranceTarget: string;
    primaryTeam: string;
  };
  blueprintLayers: {
    axisCode: string;
    elevation: string;
    gridHighlight: "foundation" | "bim" | "structure" | "handover";
  };
}

export interface QuoteProjectTypeOption {
  id: string;
  label: string;
  category: ProjectCategory | "Remodelación";
  code: string;
  description: string;
  minArea: number;
  maxArea: number;
  defaultArea: number;
  estimatedMonthsBase: number;
  methodology: string;
}

export interface QuoteAreaPreset {
  label: string;
  m2: number;
  tier: string;
}

export interface QuoteFormValues {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  projectTypeId: string;
  areaM2: number;
  location: string;
  timeline: "Inmediato (0-3 meses)" | "Mediano plazo (3-6 meses)" | "Planificación (6+ meses)";
  notes: string;
}
