import type { Metadata } from "next";
import { AgreementCalculator } from "@/components/agreement-calculator";

export const metadata: Metadata = {
  title: "Simulador de Acordo (Interno) | Camef Brasil",
  description:
    "Ferramenta interna de apoio à mesa de mediação para simulação de parcelamento e rascunho de minuta sem coleta de dados pessoais.",
  robots: { index: false, follow: false },
};

export default function AcordoPage() {
  return <AgreementCalculator />;
}
