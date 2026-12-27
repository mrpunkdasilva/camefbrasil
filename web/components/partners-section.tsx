"use client";

import {
  ArrowRightIcon,
  Box,
  BriefcaseIcon,
  BuildingIcon,
  ButtonLink,
  Card,
  Container,
  Heading,
  Region,
  Text,
  UsersIcon,
} from "@opalacorp/ametista";

const AUDIENCE_CARDS = [
  {
    href: "/condominios",
    title: "Condomínios e locações",
    description: "Inadimplência, convivência e distratos com discrição entre moradores e síndicos.",
    icon: "building" as const,
  },
  {
    href: "/empresas",
    title: "Empresas e comércio",
    description: "Sigilo comercial para acordos de cobrança, fornecedores e contratos societários.",
    icon: "briefcase" as const,
  },
  {
    href: "/parcerias",
    title: "Advogados e parceiros",
    description: "Canal institucional B2B para encaminhamento de casos e cláusulas contratuais.",
    icon: "users" as const,
  },
];

export function PartnersSection() {
  return (
    <Region
      id="publicos"
      aria-labelledby="publicos-heading"
      className="border-t border-[#e6dfd5] bg-[#faf8f5] py-16 lg:py-20"
    >
      <Container>
        <Box className="mx-auto max-w-2xl text-center">
          <Heading
            id="publicos-heading"
            level={2}
            className="text-2xl font-bold tracking-tight text-[#140e08] sm:text-3xl"
          >
            Soluções por perfil de atendimento
          </Heading>
          <Text className="mt-2 text-sm text-[#5c5043] sm:text-base">
            Acesse a página específica para o seu contexto ou consulte nossos guias e documentos.
          </Text>
        </Box>

        <Box className="mt-10 grid gap-5 md:grid-cols-3">
          {AUDIENCE_CARDS.map((card) => (
            <Card
              key={card.href}
              variant="outlined"
              className="flex flex-col justify-between border-[#e6dfd5] bg-white p-6"
            >
              <Box>
                <Box className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#faf3e8] text-[#8c622e]">
                  {card.icon === "building" && (
                    <BuildingIcon className="h-5 w-5" aria-hidden="true" />
                  )}
                  {card.icon === "briefcase" && (
                    <BriefcaseIcon className="h-5 w-5" aria-hidden="true" />
                  )}
                  {card.icon === "users" && (
                    <UsersIcon className="h-5 w-5" aria-hidden="true" />
                  )}
                </Box>
                <Heading level={3} className="mt-4 text-lg font-bold text-[#140e08]">
                  {card.title}
                </Heading>
                <Text className="mt-2 text-sm leading-relaxed text-[#5c5043]">
                  {card.description}
                </Text>
              </Box>

              <Box className="mt-5">
                <ButtonLink
                  href={card.href}
                  variant="secondary"
                  size="sm"
                  endIcon={<ArrowRightIcon className="h-3.5 w-3.5" aria-hidden="true" />}
                >
                  Ver página dedicada
                </ButtonLink>
              </Box>
            </Card>
          ))}
        </Box>

        <Box className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <ButtonLink href="/convite/CMF-2026-0142" variant="primary" size="sm">
            Convite digital oficial (demo)
          </ButtonLink>
          <ButtonLink href="/verificar" variant="secondary" size="sm">
            Verificar autenticidade
          </ButtonLink>
          <ButtonLink href="/acordo" variant="tertiary" size="sm">
            Simulador de acordo (demo)
          </ButtonLink>
          <ButtonLink href="/regulamento" variant="tertiary" size="sm">
            Regulamento e custas
          </ButtonLink>
          <ButtonLink href="/guias" variant="tertiary" size="sm">
            Guias educativos
          </ButtonLink>
          <ButtonLink href="/painel" variant="tertiary" size="sm">
            Painel interno (demo)
          </ButtonLink>
        </Box>
      </Container>
    </Region>
  );
}
