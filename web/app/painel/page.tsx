import type { Metadata } from "next";
import { DemoPanelView } from "@/components/demo-panel-view";

export const metadata: Metadata = {
  title: "Painel Interno (Demo) | Camef Brasil",
  description:
    "Demonstração da Fase 2 para organização interna de pré-triagens sem coleta de dados sensíveis.",
  robots: { index: false, follow: false },
};

export default function PainelPage() {
  return <DemoPanelView />;
}
