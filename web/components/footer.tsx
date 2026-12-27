"use client";

import { Container, LandmarkFooter, Text } from "@opalacorp/ametista";
import { SITE_CONFIG } from "@/lib/site-config";

export function Footer() {
  return (
    <LandmarkFooter className="border-t border-[#3a2a1a] bg-[#140e08] py-8 text-center text-[#d6c2a5]">
      <Container>
        <Text className="text-xs leading-relaxed text-[#f5e3c6]">
          {SITE_CONFIG.legalName} · CNPJ {SITE_CONFIG.cnpj} · {SITE_CONFIG.address.full}
        </Text>
        <Text className="mt-1.5 text-xs text-[#d6c2a5]">
          WhatsApp: {SITE_CONFIG.whatsapp.display} · Fixo: {SITE_CONFIG.phone.display} ·{" "}
          {SITE_CONFIG.hours}
        </Text>
        <Text className="mt-1.5 text-[11px] text-[#d6c2a5]">
          Atendimento informativo alinhado às Leis 13.140/2015 e 9.307/1996 (LGPD). Protótipo
          institucional — Opala Consultoria.
        </Text>
      </Container>
    </LandmarkFooter>
  );
}
