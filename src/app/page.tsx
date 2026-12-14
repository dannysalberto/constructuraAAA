import {
  PROCESS_PHASES,
  PROJECTS_DATA,
  SERVICES_DATA,
  SITE_CONFIG,
} from "@/data";
import { ConstructoraPageClient } from "@/components/ConstructoraPageClient";

export default function HomePage() {
  return (
    <ConstructoraPageClient
      site={SITE_CONFIG}
      services={SERVICES_DATA}
      projects={PROJECTS_DATA}
      phases={PROCESS_PHASES}
    />
  );
}
