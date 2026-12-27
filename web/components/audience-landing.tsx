"use client";

import {
  ArrowLeftIcon,
  Box,
  ButtonLink,
  Card,
  CheckCircleIcon,
  Container,
  Heading,
  List,
  ListItem,
  Region,
  Text,
  WhatsAppIcon,
} from "@opalacorp/ametista";
import type { AudiencePageContent } from "@/lib/content";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/site-config";

interface AudienceLandingProps {
  content: AudiencePageContent;
}

export function AudienceLanding({ content }: AudienceLandingProps) {
  const waUrl =
    buildWhatsAppUrl(content.defaultWhatsAppMessage) ?? SITE_CONFIG.phone.telHref;

  return (
    <>
      <Region className="bg-[#140e08] py-14 text-white lg:py-20">
        <Container className="max-w-4xl">
          <ButtonLink
            href="/"
            variant="tertiary"
            size="sm"
            className="border-[#5a4128]! bg-[#1c130b]! text-[#f5e3c6]! hover:bg-[#2d1f13]!"
            startIcon={<ArrowLeftIcon className="h-3.5 w-3.5" aria-hidden="true" />}
          >
            Voltar ao início
          </ButtonLink>

          <Text className="mt-6 text-xs font-bold uppercase tracking-widest text-[#c89b62]">
            {content.eyebrow}
          </Text>
          <Heading
            level={1}
            className="mt-2 text-3xl font-extrabold tracking-tight text-[#fdf5e6] sm:text-4xl"
          >
            {content.title}
          </Heading>
          <Text className="mt-4 max-w-2xl text-base leading-relaxed text-[#e6d7c1]">
            {content.subtitle} {content.summary}
          </Text>

          <Box className="mt-8 flex flex-wrap gap-3">
            <ButtonLink
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="lg"
              startIcon={<WhatsAppIcon className="h-5 w-5" aria-hidden="true" />}
            >
              Falar no WhatsApp
            </ButtonLink>
            <ButtonLink
              href="/#clausula-arbitral"
              variant="tertiary"
              size="lg"
              className="border-[#5a4128]! bg-[#1c130b]! text-[#f5e3c6]! hover:bg-[#2d1f13]!"
            >
              Ver cláusula arbitral
            </ButtonLink>
          </Box>
        </Container>
      </Region>

      <Region className="bg-white py-16 lg:py-20">
        <Container className="max-w-5xl">
          <Heading level={2} className="text-2xl font-bold tracking-tight text-[#140e08]">
            Situações atendidas com frequência
          </Heading>

          <Box className="mt-8 grid gap-5 md:grid-cols-3">
            {content.scenarios.map((scenario) => (
              <Card
                key={scenario.title}
                variant="outlined"
                className="border-[#e6dfd5] bg-[#faf8f5] p-6"
              >
                <Heading level={3} className="text-base font-bold text-[#140e08]">
                  {scenario.title}
                </Heading>
                <Text className="mt-2 text-sm leading-relaxed text-[#5c5043]">
                  {scenario.description}
                </Text>
              </Card>
            ))}
          </Box>
        </Container>
      </Region>

      <Region className="border-t border-[#e6dfd5] bg-[#faf8f5] py-16 lg:py-20">
        <Container className="max-w-4xl">
          <Card variant="outlined" className="border-[#e6dfd5] bg-white p-6 sm:p-8">
            <Heading level={2} className="text-xl font-bold text-[#140e08]">
              Por que contar com a Camef Brasil
            </Heading>

            <List className="mt-5 space-y-3">
              {content.benefits.map((benefit) => (
                <ListItem key={benefit} className="flex items-start gap-2.5">
                  <CheckCircleIcon
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#8c622e]"
                    aria-hidden="true"
                  />
                  <Text className="text-sm text-[#3e3226]">{benefit}</Text>
                </ListItem>
              ))}
            </List>

            <Box className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href="/#triagem" variant="primary" size="md">
                Solicitar pré-triagem (LGPD)
              </ButtonLink>
              <ButtonLink href="/regulamento" variant="secondary" size="md">
                Regulamento e custas
              </ButtonLink>
            </Box>
          </Card>

          <Text className="mt-4 text-center text-xs text-[#6b5d4f]">
            {SITE_CONFIG.legalName} · CNPJ {SITE_CONFIG.cnpj} · {SITE_CONFIG.address.full}
          </Text>
        </Container>
      </Region>
    </>
  );
}
