import type { Metadata } from "next";
import { VerifyView } from "@/components/verify-view";

export const metadata: Metadata = {
  title: "Verificar Autenticidade | Camef Brasil",
  description:
    "Consulte a autenticidade de cartas-convite, termos e declarações da Camef Brasil sem expor nomes, CPF ou relatos sigilosos (LGPD).",
  alternates: { canonical: "/verificar" },
};

export default function VerificarPage() {
  return <VerifyView />;
}
