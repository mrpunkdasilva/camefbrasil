"use client";

import { useMemo, useState } from "react";
import {
  Alert,
  ArrowLeftIcon,
  Badge,
  Box,
  ButtonLink,
  Card,
  Container,
  CurrencyInput,
  FileTextIcon,
  Heading,
  Region,
  SegmentedControl,
  Text,
  WhatsAppIcon,
} from "@opalacorp/ametista";
import {
  estimateIllustrativeFees,
  formatBRL,
  REGULATION_DOCUMENTS,
} from "@/lib/content";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/site-config";

const METHOD_OPTIONS = [
  { label: "Mediação", value: "mediacao" },
  { label: "Arbitragem", value: "arbitragem" },
] as const;

export function RegulationView() {
  const [caseValue, setCaseValue] = useState<number>(30000);
  const [caseValueMasked, setCaseValueMasked] = useState<string>("R$ 30.000,00");
  const [method, setMethod] = useState<"mediacao" | "arbitragem">("mediacao");

  const estimate = useMemo(
    () => estimateIllustrativeFees({ caseValue, method }),
    [caseValue, method]
  );

  const waUrl =
    buildWhatsAppUrl(
      "Olá, Camef Brasil! Gostaria de confirmar o regulamento e a tabela oficial de custas."
    ) ?? SITE_CONFIG.phone.telHref;

  return (
    <>
      <Region className="bg-[#140e08] py-14 text-white lg:py-16">
        <Container className="max-w-5xl">
          <ButtonLink
            href="/"
            variant="tertiary"
            size="sm"
            className="border-[#5a4128]! bg-[#1c130b]! text-[#f5e3c6]! hover:bg-[#2d1f13]!"
            startIcon={<ArrowLeftIcon className="h-3.5 w-3.5" aria-hidden="true" />}
          >
            Voltar ao início
          </ButtonLink>

          <Heading
            level={1}
            className="mt-6 text-3xl font-extrabold tracking-tight text-[#fdf5e6] sm:text-4xl"
          >
            Regulamento, ética e custas
          </Heading>
          <Text className="mt-3 max-w-2xl text-sm leading-relaxed text-[#e6d7c1] sm:text-base">
            Central institucional preparada para receber os documentos oficiais aprovados pela
            Camef Brasil e oferecer uma estimativa inicial clara.
          </Text>
        </Container>
      </Region>

      <Region className="bg-white py-16">
        <Container className="max-w-5xl">
          <Heading level={2} className="text-2xl font-bold text-[#140e08]">
            Documentos institucionais
          </Heading>
          <Text className="mt-2 text-sm text-[#5c5043]">
            Assim que a direção da câmara disponibilizar os PDFs oficiais, eles serão publicados
            aqui para consulta aberta.
          </Text>

          <Box className="mt-8 grid gap-4 md:grid-cols-2">
            {REGULATION_DOCUMENTS.map((doc) => (
              <Card
                key={doc.title}
                variant="outlined"
                className="flex flex-col justify-between gap-3 border-[#e6dfd5] bg-[#faf8f5] p-5"
              >
                <Box>
                  <Box className="flex items-start justify-between gap-3">
                    <Box className="flex items-center gap-2">
                      <FileTextIcon
                        className="h-4 w-4 shrink-0 text-[#8c622e]"
                        aria-hidden="true"
                      />
                      <Heading level={3} className="text-base font-bold text-[#140e08]">
                        {doc.title}
                      </Heading>
                    </Box>
                    <Badge tone="neutral" appearance="soft">
                      {doc.status}
                    </Badge>
                  </Box>
                  <Text className="mt-2 text-sm leading-relaxed text-[#5c5043]">
                    {doc.description}
                  </Text>
                </Box>
              </Card>
            ))}
          </Box>
        </Container>
      </Region>

      <Region className="border-t border-[#e6dfd5] bg-[#faf8f5] py-16">
        <Container className="max-w-4xl">
          <Heading level={2} className="text-2xl font-bold text-[#140e08]">
            Simulador ilustrativo de custas
          </Heading>
          <Text className="mt-2 text-sm text-[#5c5043]">
            Demonstração de como o cliente poderá estimar faixas de investimento antes de entrar
            em contato.
          </Text>

          <Alert
            tone="warning"
            title="Valores meramente demonstrativos (a confirmar pela Camef Brasil)"
            className="mt-5"
          >
            <Text className="text-xs leading-relaxed">
              Os valores abaixo são fictícios e servem apenas para demonstrar o funcionamento da
              ferramenta. Eles não representam a tabela oficial da câmara — confirme sempre pelo
              WhatsApp {SITE_CONFIG.whatsapp.display}.
            </Text>
          </Alert>

          <Card variant="outlined" className="mt-6 border-[#e6dfd5] bg-white p-6 sm:p-8">
            <Box className="grid gap-6 md:grid-cols-2 md:items-start">
              <Box className="space-y-5">
                <Box className="space-y-2">
                  <Text className="text-sm font-semibold text-[#140e08]">
                    Modalidade desejada
                  </Text>
                  <SegmentedControl
                    label="Escolha a modalidade"
                    options={METHOD_OPTIONS}
                    value={method}
                    onValueChange={(value) => setMethod(value as "mediacao" | "arbitragem")}
                  />
                </Box>

                <CurrencyInput
                  label="Valor estimado envolvido na demanda"
                  locale="pt-BR"
                  currency="BRL"
                  value={caseValueMasked}
                  onValueChange={(masked) => setCaseValueMasked(masked)}
                  onNumericChange={(numericValue) => setCaseValue(numericValue)}
                  hint={`Faixa de referência: ${estimate.tierLabel}`}
                />
              </Box>

              <Card
                variant="elevated"
                className="border-[#c89b62]/40 bg-[#140e08] p-6 text-white"
              >
                <Text className="text-xs font-bold uppercase tracking-wider text-[#c89b62]">
                  Estimativa ilustrativa
                </Text>

                <Box className="mt-4 space-y-2.5 text-sm">
                  <Box className="flex items-center justify-between text-[#e6d7c1]">
                    <Text className="text-sm text-[#e6d7c1]">Taxa de registro (demo)</Text>
                    <Text className="text-sm font-semibold text-[#fdf5e6]">
                      {formatBRL(estimate.registrationFee)}
                    </Text>
                  </Box>
                  <Box className="flex items-center justify-between text-[#e6d7c1]">
                    <Text className="text-sm text-[#e6d7c1]">Administração (demo)</Text>
                    <Text className="text-sm font-semibold text-[#fdf5e6]">
                      {formatBRL(estimate.administrationFee)}
                    </Text>
                  </Box>
                  <Box className="flex items-center justify-between border-t border-[#3a2a1a] pt-3">
                    <Text className="text-sm font-bold text-[#fdf5e6]">Total estimado</Text>
                    <Text className="text-xl font-extrabold text-[#c89b62]">
                      {formatBRL(estimate.totalEstimated)}
                    </Text>
                  </Box>
                </Box>

                <Box className="mt-6">
                  <ButtonLink
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                    size="md"
                    fullWidth
                    startIcon={<WhatsAppIcon className="h-4 w-4" aria-hidden="true" />}
                  >
                    Confirmar valores oficiais
                  </ButtonLink>
                </Box>
              </Card>
            </Box>
          </Card>
        </Container>
      </Region>
    </>
  );
}
