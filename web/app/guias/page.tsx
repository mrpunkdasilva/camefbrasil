import type { Metadata } from "next";
import { GuidesView } from "@/components/guides-view";

export const metadata: Metadata = {
  title: "Guias Educativos | Camef Brasil",
  description:
    "Artigos diretos sobre mediação, conciliação, arbitragem, cláusula arbitral e LGPD.",
  alternates: { canonical: "/guias" },
};

export default function GuiasPage() {
  return <GuidesView />;
}
