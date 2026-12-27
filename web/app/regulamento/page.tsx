import type { Metadata } from "next";
import { RegulationView } from "@/components/regulation-view";

export const metadata: Metadata = {
  title: "Regulamento e Simulador de Custas | Camef Brasil",
  description:
    "Área institucional para regulamentos, código de ética e estimativa ilustrativa de custas da Camef Brasil.",
  alternates: { canonical: "/regulamento" },
};

export default function RegulamentoPage() {
  return <RegulationView />;
}
