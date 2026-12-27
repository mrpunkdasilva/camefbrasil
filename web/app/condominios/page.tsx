import type { Metadata } from "next";
import { AudienceLanding } from "@/components/audience-landing";
import { AUDIENCE_PAGES } from "@/lib/content";

export const metadata: Metadata = {
  title: "Mediação para Condomínios e Locações | Camef Brasil",
  description:
    "Resolução reservada de conflitos condominiais, inadimplência e locações em Francisco Morato - SP.",
  alternates: { canonical: "/condominios" },
};

export default function CondominiosPage() {
  return <AudienceLanding content={AUDIENCE_PAGES.condominios} />;
}
