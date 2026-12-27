import type { Metadata } from "next";
import { AudienceLanding } from "@/components/audience-landing";
import { AUDIENCE_PAGES } from "@/lib/content";

export const metadata: Metadata = {
  title: "Mediação e Arbitragem Empresarial | Camef Brasil",
  description:
    "Sigilo comercial e segurança contratual para empresas e sociedades em Francisco Morato e região.",
  alternates: { canonical: "/empresas" },
};

export default function EmpresasPage() {
  return <AudienceLanding content={AUDIENCE_PAGES.empresas} />;
}
