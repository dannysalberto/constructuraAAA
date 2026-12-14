"use client";

import React, { useState } from "react";
import type {
  ProcessPhase,
  ProjectItem,
  ServiceItem,
  SiteConfig,
} from "@/data/types";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/hero/Hero";
import { ServicesBento } from "@/components/services/ServicesBento";
import { PortfolioSection } from "@/components/portfolio/PortfolioSection";
import { ProcessSection } from "@/components/process/ProcessSection";
import { QuoteSection } from "@/components/quote/QuoteSection";

interface ConstructoraPageClientProps {
  site: SiteConfig;
  services: ServiceItem[];
  projects: ProjectItem[];
  phases: ProcessPhase[];
}

const SERVICE_TO_QUOTE_TYPE: Record<string, string> = {
  "obra-civil": "obra-civil",
  "residencial-premium": "residencial-premium",
  "naves-industriales": "nave-industrial",
  "remodelacion-estructural": "remodelacion-estructural",
  "gestion-bim": "obra-civil",
  "llave-en-mano": "residencial-premium",
};

const CATEGORY_TO_QUOTE_TYPE: Record<ProjectItem["category"], string> = {
  Civil: "obra-civil",
  Residencial: "residencial-premium",
  Industrial: "nave-industrial",
};

export function ConstructoraPageClient({
  site,
  services,
  projects,
  phases,
}: ConstructoraPageClientProps) {
  const [quoteIntent, setQuoteIntent] = useState<{
    typeId: string | null;
    area: number | null;
    note: string | null;
    nonce: number;
  }>({
    typeId: null,
    area: null,
    note: null,
    nonce: 0,
  });

  const scrollToQuote = () => {
    const el = document.getElementById("contacto");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSelectServiceForQuote = (serviceId: string) => {
    const service = services.find((s) => s.id === serviceId);
    setQuoteIntent((prev) => ({
      typeId: SERVICE_TO_QUOTE_TYPE[serviceId] ?? "residencial-premium",
      area: null,
      note: service
        ? `Interés inicial en servicio: ${service.title} (${service.code}).`
        : null,
      nonce: prev.nonce + 1,
    }));
    scrollToQuote();
  };

  const handleQuoteSimilarProject = (project: ProjectItem) => {
    setQuoteIntent((prev) => ({
      typeId: CATEGORY_TO_QUOTE_TYPE[project.category],
      area: project.areaM2,
      note: `Referencia de escala similar a ${project.title} (${project.code}, ${project.areaM2.toLocaleString("es-ES")} m²).`,
      nonce: prev.nonce + 1,
    }));
    scrollToQuote();
  };

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Header site={site} />

      <main id="contenido-principal">
        <Hero site={site} />

        <ServicesBento
          services={services}
          onSelectServiceForQuote={handleSelectServiceForQuote}
        />

        <PortfolioSection
          projects={projects}
          onQuoteProject={handleQuoteSimilarProject}
        />

        <ProcessSection phases={phases} />

        <QuoteSection
          key={quoteIntent.nonce}
          site={site}
          preselectedTypeId={quoteIntent.typeId}
          preselectedArea={quoteIntent.area}
          preselectedNote={quoteIntent.note}
        />
      </main>

      <Footer site={site} />
    </div>
  );
}
