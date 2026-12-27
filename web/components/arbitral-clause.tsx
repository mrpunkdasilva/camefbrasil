"use client";

import { useState } from "react";
import {
  Box,
  Card,
  Container,
  CopyButton,
  FileSignatureIcon,
  Heading,
  Region,
  SegmentedControl,
  Text,
} from "@opalacorp/ametista";
import { ARBITRAL_CLAUSES, SITE_CONFIG } from "@/lib/site-config";

type ClauseKey = keyof typeof ARBITRAL_CLAUSES;

const CLAUSE_OPTIONS = [
  { label: "Escalonada", value: "escalonada" },
  { label: "Simples", value: "simples" },
] as const;

export function ArbitralClauseSection() {
  const [selectedKey, setSelectedKey] = useState<ClauseKey>("escalonada");
  const clause = ARBITRAL_CLAUSES[selectedKey];

  return (
    <Region
      id="clausula-arbitral"
      aria-labelledby="clausula-arbitral-heading"
      className="bg-white py-16 lg:py-20"
    >
      <Container className="max-w-3xl">
        <Box className="text-center">
          <Heading
            id="clausula-arbitral-heading"
            level={2}
            className="text-2xl font-bold tracking-tight text-[#140e08] sm:text-3xl"
          >
            Cláusula arbitral para contratos
          </Heading>
          <Text className="mt-2 text-sm text-[#5c5043] sm:text-base">
            Escolha o modelo e copie o texto pronto com os dados institucionais da câmara.
          </Text>
        </Box>

        <Card
          variant="outlined"
          className="mt-8 border-[#e6dfd5] bg-[#faf8f5] p-6 sm:p-8"
        >
          <Box className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Box className="flex items-center gap-2">
              <FileSignatureIcon
                className="h-5 w-5 shrink-0 text-[#8c622e]"
                aria-hidden="true"
              />
              <Text className="text-sm font-bold text-[#140e08]">{clause.label}</Text>
            </Box>

            <SegmentedControl
              label="Escolha o modelo de cláusula"
              options={CLAUSE_OPTIONS}
              value={selectedKey}
              onValueChange={(value) => setSelectedKey(value as ClauseKey)}
            />
          </Box>

          <Card
            variant="outlined"
            className="mt-5 border-[#c89b62]/40 bg-white p-5 sm:p-6"
          >
            <Text className="text-sm leading-relaxed text-[#140e08]">{clause.text}</Text>
            <Text className="mt-4 border-t border-[#efe9df] pt-3 text-xs text-[#5c5043]">
              {SITE_CONFIG.legalName} · CNPJ {SITE_CONFIG.cnpj} · {SITE_CONFIG.address.full}
            </Text>
          </Card>

          <Box className="mt-5 flex flex-wrap items-center justify-end gap-2.5">
            <CopyButton
              value={clause.text}
              label="Copiar modelo"
              copiedLabel="Copiado"
              variant="primary"
              size="md"
            />
          </Box>
        </Card>

        <Text className="mt-3 text-center text-xs text-[#6b5d4f]">
          Modelo informativo. Valide a redação com um(a) advogado(a) e com a direção técnica da
          Camef Brasil antes de usar em contrato.
        </Text>
      </Container>
    </Region>
  );
}
