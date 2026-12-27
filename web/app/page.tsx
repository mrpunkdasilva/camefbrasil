"use client";

import { useState } from "react";
import Script from "next/script";
import {
  Badge,
  Box,
  ButtonLink,
  Card,
  CheckCircleIcon,
  ClockIcon,
  Container,
  Heading,
  HelpCircleIcon,
  Img,
  List,
  ListItem,
  MapPinIcon,
  PhoneIcon,
  Region,
  Text,
  WhatsAppIcon,
} from "@opalacorp/ametista";
import { ArbitralClauseSection } from "@/components/arbitral-clause";
import { ComparisonSection } from "@/components/comparison-section";
import { MethodSelector } from "@/components/method-selector";
import { PartnersSection } from "@/components/partners-section";
import { TriageForm } from "@/components/triage-form";
import {
  BENEFITS,
  buildWhatsAppUrl,
  type DisputeMethodInfo,
  FAQ_ITEMS,
  HOW_IT_WORKS_STEPS,
  PRACTICE_AREAS,
  SITE_CONFIG,
  SITE_URL,
} from "@/lib/site-config";

const GENERAL_WHATSAPP_URL =
  buildWhatsAppUrl(
    "Olá, Camef Brasil! Vim pelo site e gostaria de uma orientação inicial."
  ) ?? SITE_CONFIG.phone.telHref;

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: SITE_CONFIG.brandName,
  legalName: SITE_CONFIG.legalName,
  url: SITE_URL,
  telephone: "+55-11-99595-2815",
  openingHours: "Mo-Fr 09:00-17:00",
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE_CONFIG.address.street,
    addressLocality: SITE_CONFIG.address.city,
    addressRegion: SITE_CONFIG.address.state,
    postalCode: SITE_CONFIG.address.zipCode,
    addressCountry: "BR",
  },
  areaServed: SITE_CONFIG.serviceArea,
  description:
    "Câmara privada de mediação, conciliação e arbitragem extrajudicial em Francisco Morato - SP.",
};

export default function HomePage() {
  const [suggestedMethod, setSuggestedMethod] = useState<DisputeMethodInfo | null>(null);

  return (
    <>
      <Script
        id="camef-json-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />

      {/* Hero Section */}
      <Region
        id="inicio"
        aria-labelledby="hero-heading"
        className="bg-[#140e08] py-14 text-white lg:py-20"
      >
        <Container className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <Box className="lg:col-span-7">
            <Heading
              id="hero-heading"
              level={1}
              className="text-3xl font-extrabold tracking-tight text-[#fdf5e6] sm:text-4xl lg:text-5xl"
            >
              Mediação e arbitragem com sigilo, imparcialidade e transparência.
            </Heading>

            <Text className="mt-5 max-w-2xl text-base leading-relaxed text-[#e6d7c1] sm:text-lg">
              Ao incluir uma cláusula arbitral em seu contrato, escolha a{" "}
              {SITE_CONFIG.brandName}. Atendimento no Centro de Francisco Morato em conformidade
              com as Leis 13.140/2015 e 9.307/1996.
            </Text>

            <Box className="mt-8 flex flex-wrap gap-3">
              <ButtonLink
                href={GENERAL_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="lg"
                startIcon={<WhatsAppIcon className="h-5 w-5" aria-hidden="true" />}
              >
                Falar no WhatsApp
              </ButtonLink>
              <ButtonLink
                href="#triagem"
                variant="tertiary"
                size="lg"
                className="border-[#5a4128]! bg-[#1c130b]! text-[#f5e3c6]! hover:bg-[#2d1f13]!"
              >
                Solicitar pré-triagem
              </ButtonLink>
            </Box>

            <Text className="mt-4 text-xs text-[#d6c2a5]">
              {SITE_CONFIG.hours} · {SITE_CONFIG.address.street} — {SITE_CONFIG.address.city}, SP
            </Text>

            <List className="mt-8 grid gap-4 border-t border-[#3a2a1a] pt-6 sm:grid-cols-2">
              {BENEFITS.map((item) => (
                <ListItem key={item.title} className="flex items-start gap-2.5">
                  <CheckCircleIcon
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#c89b62]"
                    aria-hidden="true"
                  />
                  <Box>
                    <Text className="text-sm font-semibold text-[#fdf5e6]">{item.title}</Text>
                    <Text className="mt-0.5 text-xs leading-relaxed text-[#d6c2a5]">
                      {item.description}
                    </Text>
                  </Box>
                </ListItem>
              ))}
            </List>
          </Box>

          <Box className="lg:col-span-5">
            <Card
              variant="outlined"
              className="overflow-hidden border-[#5a4128]/60 bg-[#1c130b] p-2 shadow-2xl"
            >
              <Img
                src="/banner-insta.jpg"
                alt="Camef Brasil — Câmara privada de resolução de conflitos em Francisco Morato"
                width={900}
                height={1080}
                fit="cover"
                radius="lg"
                className="w-full"
              />
            </Card>
          </Box>
        </Container>
      </Region>

      {/* How It Works */}
      <Region
        id="como-funciona"
        aria-labelledby="como-funciona-heading"
        className="bg-white py-16 lg:py-20"
      >
        <Container>
          <Box className="mx-auto max-w-2xl text-center">
            <Badge tone="neutral" appearance="soft">
              Processo claro
            </Badge>
            <Heading
              id="como-funciona-heading"
              level={2}
              className="mt-3 text-2xl font-bold tracking-tight text-[#140e08] sm:text-3xl"
            >
              Como funciona o atendimento
            </Heading>
            <Text className="mt-2 text-sm text-[#5c5043] sm:text-base">
              Etapas diretas para que você entenda o caminho antes de compartilhar qualquer
              documento.
            </Text>
          </Box>

          <Box className="mt-10 grid gap-6 md:grid-cols-3">
            {HOW_IT_WORKS_STEPS.map((item) => (
              <Card
                key={item.step}
                variant="outlined"
                className="border-[#e6dfd5] bg-[#faf8f5] p-6"
              >
                <Text className="text-xs font-extrabold tracking-widest text-[#8c622e]">
                  PASSO {item.step}
                </Text>
                <Heading level={3} className="mt-2 text-lg font-bold text-[#140e08]">
                  {item.title}
                </Heading>
                <Text className="mt-2 text-sm leading-relaxed text-[#5c5043]">
                  {item.description}
                </Text>
              </Card>
            ))}
          </Box>
        </Container>
      </Region>

      {/* Guided Dispute Method Selector */}
      <MethodSelector onSelectMethod={setSuggestedMethod} />

      {/* Chamber vs Judicial Comparison */}
      <ComparisonSection />

      {/* Practice Areas */}
      <Region
        id="areas"
        aria-labelledby="areas-heading"
        className="border-y border-[#e6dfd5] bg-[#faf8f5] py-16 lg:py-20"
      >
        <Container>
          <Box className="mx-auto max-w-2xl text-center">
            <Badge tone="neutral" appearance="soft">
              Atuação institucional
            </Badge>
            <Heading
              id="areas-heading"
              level={2}
              className="mt-3 text-2xl font-bold tracking-tight text-[#140e08] sm:text-3xl"
            >
              Áreas de atuação e parcerias
            </Heading>
            <Text className="mt-2 text-sm text-[#5c5043] sm:text-base">
              Consulte a disponibilidade de cada frente diretamente no WhatsApp ou na triagem
              inicial.
            </Text>
          </Box>

          <Box className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PRACTICE_AREAS.map((area) => (
              <Card
                key={area.title}
                variant="outlined"
                className="flex flex-col gap-2 border-[#e6dfd5] bg-white p-6"
              >
                <Heading level={3} className="text-base font-bold text-[#140e08]">
                  {area.title}
                </Heading>
                <Text className="text-sm leading-relaxed text-[#5c5043]">
                  {area.description}
                </Text>
              </Card>
            ))}
          </Box>
        </Container>
      </Region>

      {/* Arbitral Clause Model */}
      <ArbitralClauseSection />

      {/* Audience-specific pages & Phase 2 links */}
      <PartnersSection />

      {/* LGPD-safe Triage Form + Privacy Checklist */}
      <TriageForm
        suggestedMethod={suggestedMethod}
        onClearSuggestedMethod={() => setSuggestedMethod(null)}
      />

      {/* FAQ Section */}
      <Region
        id="duvidas"
        aria-labelledby="duvidas-heading"
        className="bg-white py-16 lg:py-20"
      >
        <Container className="max-w-4xl">
          <Box className="text-center">
            <Badge tone="neutral" appearance="soft">
              Perguntas frequentes
            </Badge>
            <Heading
              id="duvidas-heading"
              level={2}
              className="mt-3 text-2xl font-bold tracking-tight text-[#140e08] sm:text-3xl"
            >
              Dúvidas comuns antes do primeiro contato
            </Heading>
          </Box>

          <Box className="mt-10 space-y-4">
            {FAQ_ITEMS.map((item) => (
              <Card
                key={item.question}
                variant="outlined"
                className="border-[#e6dfd5] bg-[#faf8f5] p-5 sm:p-6"
              >
                <Box className="flex items-start gap-3">
                  <HelpCircleIcon
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#8c622e]"
                    aria-hidden="true"
                  />
                  <Box>
                    <Heading level={3} className="text-base font-bold text-[#140e08]">
                      {item.question}
                    </Heading>
                    <Text className="mt-1.5 text-sm leading-relaxed text-[#5c5043]">
                      {item.answer}
                    </Text>
                  </Box>
                </Box>
              </Card>
            ))}
          </Box>
        </Container>
      </Region>

      {/* Location & Legal Identity */}
      <Region
        id="localizacao"
        aria-labelledby="localizacao-heading"
        className="border-t border-[#e6dfd5] bg-[#faf8f5] py-16 lg:py-20"
      >
        <Container className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <Box className="lg:col-span-7">
            <Heading
              id="localizacao-heading"
              level={2}
              className="text-2xl font-bold tracking-tight text-[#140e08] sm:text-3xl"
            >
              Unidade em Francisco Morato - SP
            </Heading>
            <Text className="mt-2 text-sm text-[#5c5043] sm:text-base">
              Chame no WhatsApp ou ligue antes de comparecer para confirmar agenda e sala
              disponível.
            </Text>

            <List className="mt-6 space-y-4 text-sm">
              <ListItem className="flex items-start gap-3">
                <MapPinIcon
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#8c622e]"
                  aria-hidden="true"
                />
                <Box>
                  <Text className="font-semibold text-[#140e08]">Endereço</Text>
                  <Text className="text-[#5c5043]">{SITE_CONFIG.address.full}</Text>
                </Box>
              </ListItem>

              <ListItem className="flex items-start gap-3">
                <WhatsAppIcon
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#8c622e]"
                  aria-hidden="true"
                />
                <Box>
                  <Text className="font-semibold text-[#140e08]">WhatsApp</Text>
                  <Text className="text-[#5c5043]">{SITE_CONFIG.whatsapp.display}</Text>
                </Box>
              </ListItem>

              <ListItem className="flex items-start gap-3">
                <PhoneIcon
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#8c622e]"
                  aria-hidden="true"
                />
                <Box>
                  <Text className="font-semibold text-[#140e08]">Telefone fixo</Text>
                  <Text className="text-[#5c5043]">{SITE_CONFIG.phone.display}</Text>
                </Box>
              </ListItem>

              <ListItem className="flex items-start gap-3">
                <ClockIcon
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#8c622e]"
                  aria-hidden="true"
                />
                <Box>
                  <Text className="font-semibold text-[#140e08]">Horário de atendimento</Text>
                  <Text className="text-[#5c5043]">{SITE_CONFIG.hours}</Text>
                </Box>
              </ListItem>
            </List>

            <Box className="mt-6 flex flex-wrap gap-3">
              <ButtonLink
                href={SITE_CONFIG.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="md"
              >
                Abrir no Google Maps
              </ButtonLink>
              <ButtonLink
                href={GENERAL_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="md"
                startIcon={<WhatsAppIcon className="h-4 w-4" aria-hidden="true" />}
              >
                Falar no WhatsApp
              </ButtonLink>
            </Box>
          </Box>

          <Box className="lg:col-span-5">
            <Card variant="outlined" className="border-[#e6dfd5] bg-white p-6">
              <Box className="mb-4 flex items-center gap-3">
                <Img
                  src="/logo.jpg"
                  alt="Camef Brasil"
                  width={56}
                  height={56}
                  fit="cover"
                  radius="lg"
                  className="h-14 w-14 border border-[#c89b62]/40"
                />
                <Box>
                  <Text className="text-xs font-bold uppercase tracking-wider text-[#8c622e]">
                    Identificação cadastral
                  </Text>
                  <Heading level={3} className="text-lg font-bold text-[#140e08]">
                    {SITE_CONFIG.brandName}
                  </Heading>
                </Box>
              </Box>

              <List className="space-y-2.5 text-sm text-[#5c5043]">
                <ListItem>
                  <Text className="text-xs font-semibold text-[#8c622e]">Razão social</Text>
                  <Text className="text-sm text-[#140e08]">{SITE_CONFIG.legalName}</Text>
                </ListItem>
                <ListItem>
                  <Text className="text-xs font-semibold text-[#8c622e]">CNPJ</Text>
                  <Text className="text-sm text-[#140e08]">{SITE_CONFIG.cnpj}</Text>
                </ListItem>
                <ListItem>
                  <Text className="text-xs font-semibold text-[#8c622e]">Atividade principal</Text>
                  <Text className="text-sm text-[#140e08]">{SITE_CONFIG.cnae}</Text>
                </ListItem>
                <ListItem>
                  <Text className="text-xs font-semibold text-[#8c622e]">Área atendida</Text>
                  <Text className="text-sm text-[#140e08]">
                    {SITE_CONFIG.serviceArea.join(", ")}.
                  </Text>
                </ListItem>
              </List>
            </Card>
          </Box>
        </Container>
      </Region>
    </>
  );
}
