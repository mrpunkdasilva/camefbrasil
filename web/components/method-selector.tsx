"use client";

import { useState } from "react";
import {
  ArrowRightIcon,
  Box,
  Button,
  Card,
  Container,
  GavelIcon,
  Heading,
  JusticeScaleIcon,
  Region,
  Text,
} from "@opalacorp/ametista";
import {
  DISPUTE_METHODS,
  type DisputeMethodInfo,
  type DisputeMethodKey,
} from "@/lib/site-config";

interface MethodSelectorProps {
  onSelectMethod: (method: DisputeMethodInfo) => void;
}

const SCENARIO_OPTIONS: ReadonlyArray<{
  key: DisputeMethodKey;
  title: string;
  hint: string;
}> = [
  {
    key: "mediacao",
    title: "Quero manter o diálogo e a relação",
    hint: "Condomínio, locação, sócios ou família",
  },
  {
    key: "conciliacao",
    title: "Quero um acordo pontual e rápido",
    hint: "Cobrança, serviço ou pendência financeira",
  },
  {
    key: "arbitragem",
    title: "Tenho contrato com cláusula ou preciso de decisão final",
    hint: "Contratos empresariais e direitos patrimoniais",
  },
];

export function MethodSelector({ onSelectMethod }: MethodSelectorProps) {
  const [selectedKey, setSelectedKey] = useState<DisputeMethodKey>("mediacao");
  const recommendation = DISPUTE_METHODS[selectedKey];

  function handleApply() {
    onSelectMethod(recommendation);
    const target = document.getElementById("triagem");
    target?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <Region
      id="qual-caminho"
      aria-labelledby="qual-caminho-heading"
      className="border-t border-[#e6dfd5] bg-[#faf8f5] py-16 lg:py-20"
    >
      <Container className="max-w-3xl">
        <Box className="text-center">
          <Heading
            id="qual-caminho-heading"
            level={2}
            className="text-2xl font-bold tracking-tight text-[#140e08] sm:text-3xl"
          >
            Qual caminho combina com o seu caso?
          </Heading>
          <Text className="mt-2 text-sm text-[#5c5043] sm:text-base">
            Escolha a situação mais parecida com a sua para ver a recomendação.
          </Text>
        </Box>

        <Box className="mt-8 grid gap-3 sm:grid-cols-3">
          {SCENARIO_OPTIONS.map((option) => {
            const isSelected = option.key === selectedKey;
            return (
              <Card
                key={option.key}
                variant="outlined"
                className={
                  isSelected
                    ? "border-2 border-[#8c622e] bg-white p-4 shadow-sm"
                    : "border border-[#e6dfd5] bg-white/70 p-4"
                }
              >
                <Button
                  type="button"
                  variant="tertiary"
                  fullWidth
                  aria-pressed={isSelected}
                  className="h-auto! flex-col! items-start! justify-start! gap-1.5! border-0! bg-transparent! p-0! text-left! whitespace-normal! hover:bg-transparent!"
                  onClick={() => setSelectedKey(option.key)}
                >
                  <Text
                    className={
                      isSelected
                        ? "text-sm font-bold leading-snug text-[#140e08]"
                        : "text-sm font-semibold leading-snug text-[#3e3226]"
                    }
                  >
                    {option.title}
                  </Text>
                  <Text className="text-xs font-normal leading-relaxed text-[#6b5d4f]">
                    {option.hint}
                  </Text>
                </Button>
              </Card>
            );
          })}
        </Box>

        <Card
          variant="elevated"
          className="mt-6 border-[#c89b62]/40 bg-[#140e08] p-6 text-white sm:p-8"
        >
          <Box className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <Box className="space-y-2">
              <Box className="flex items-center gap-2.5">
                {recommendation.key === "arbitragem" ? (
                  <GavelIcon className="h-5 w-5 text-[#c89b62]" aria-hidden="true" />
                ) : (
                  <JusticeScaleIcon className="h-5 w-5 text-[#c89b62]" aria-hidden="true" />
                )}
                <Heading level={3} className="text-xl font-bold text-[#fdf5e6]">
                  {recommendation.title}
                </Heading>
                <Text className="text-xs text-[#d6c2a5]">· {recommendation.lawRef}</Text>
              </Box>
              <Text className="max-w-lg text-sm leading-relaxed text-[#e6d7c1]">
                {recommendation.summary}
              </Text>
            </Box>

            <Box className="shrink-0">
              <Button
                type="button"
                variant="primary"
                size="lg"
                endIcon={<ArrowRightIcon className="h-4 w-4" aria-hidden="true" />}
                onClick={handleApply}
              >
                Usar na pré-triagem
              </Button>
            </Box>
          </Box>
        </Card>

        <Text className="mt-3 text-center text-xs text-[#6b5d4f]">
          Orientação apenas informativa. Confirmamos o caminho adequado no primeiro atendimento.
        </Text>
      </Container>
    </Region>
  );
}
