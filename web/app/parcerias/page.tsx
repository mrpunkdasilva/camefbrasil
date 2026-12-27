import type { Metadata } from "next";
import { AudienceLanding } from "@/components/audience-landing";
import { PartnerReferralForm } from "@/components/partner-referral-form";
import { AUDIENCE_PAGES } from "@/lib/content";

export const metadata: Metadata = {
  title: "Parcerias para Advogados e Escritórios | Camef Brasil",
  description:
    "Canal institucional B2B para advogados, imobiliárias e administradoras em Francisco Morato - SP.",
  alternates: { canonical: "/parcerias" },
};

export default function ParceriasPage() {
  return (
    <>
      <AudienceLanding content={AUDIENCE_PAGES.parcerias} />
      <PartnerReferralForm />
    </>
  );
}
