"use client";

import { useMemo, useState } from "react";
import {
  Alert,
  ArrowRightIcon,
  Badge,
  Box,
  BriefcaseIcon,
  Button,
  ButtonLink,
  Card,
  Container,
  CopyButton,
  Form,
  Heading,
  Input,
  LockIcon,
  PhoneIcon,
  Region,
  Select,
  Text,
  useToast,
  WhatsAppIcon,
} from "@opalacorp/ametista";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/site-config";

const PARTNER_TYPES = [
  "Escritório de advocacia",
  "Imobiliária",
  "Administradora / Síndico",
  "Empresa / Contabilidade",
] as const;

const REFERRAL_CATEGORIES = [
  "Locação / condomínio",
  "Contrato / cobrança",
  "Empresarial / societário",
  "Inclusão de cláusula arbitral",
] as const;

const ESTIMATED_VOLUMES = [
  "1 caso pontual",
  "2 a 5 por mês",
  "Acima de 5 por mês",
] as const;

function buildPartnerReferralMessage(params: {
  organizationName: string;
  partnerType: string;
  category: string;
  volume: string;
}): string {
  return [
    "Olá, Camef Brasil! Gostaria de iniciar contato para encaminhamento/parceria institucional.",
    `Organização: ${params.organizationName.trim()}`,
    `Perfil do parceiro: ${params.partnerType}`,
    `Categoria da demanda: ${params.category}`,
    `Volume estimado: ${params.volume}`,
    "Observação: sem envio de CPF, documentos ou narrativa sigilosa pelo site (LGPD).",
  ].join("\n");
}

export function PartnerReferralForm() {
  const { toast } = useToast();
  const [organizationName, setOrganizationName] = useState("");
  const [partnerType, setPartnerType] = useState<string>(PARTNER_TYPES[0]);
  const [category, setCategory] = useState<string>(REFERRAL_CATEGORIES[0]);
  const [volume, setVolume] = useState<string>(ESTIMATED_VOLUMES[0]);
  const [hasGenerated, setHasGenerated] = useState(false);

  const summary = useMemo(() => {
    if (!hasGenerated || !organizationName.trim()) return null;
    return buildPartnerReferralMessage({
      organizationName,
      partnerType,
      category,
      volume,
    });
  }, [hasGenerated, organizationName, partnerType, category, volume]);

  const whatsAppUrl = summary ? buildWhatsAppUrl(summary) : null;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!organizationName.trim()) {
      toast({
        message: "Informe o nome do escritório, imobiliária ou condomínio.",
        tone: "warning",
      });
      return;
    }

    setHasGenerated(true);
    toast({
      message: "Resumo institucional gerado com segurança (LGPD).",
      tone: "success",
    });
  }

  return (
    <Region
      id="encaminhamento-parceiro"
      aria-labelledby="encaminhamento-parceiro-heading"
      className="border-t border-[#e6dfd5] bg-white py-16 lg:py-20"
    >
      <Container className="max-w-4xl">
        <Box className="mx-auto max-w-2xl text-center">
          <Badge tone="neutral" appearance="soft">
            Encaminhamento B2B · LGPD
          </Badge>
          <Heading
            id="encaminhamento-parceiro-heading"
            level={2}
            className="mt-3 text-2xl font-bold tracking-tight text-[#140e08] sm:text-3xl"
          >
            Encaminhar demanda ou alinhar parceria
          </Heading>
          <Text className="mt-2 text-sm text-[#5c5043] sm:text-base">
            Preencha apenas 4 dados institucionais para gerar a mensagem pronta de contato. Não
            envie CPF, nome de clientes ou narrativa do conflito por aqui.
          </Text>
        </Box>

        <Card
          variant="outlined"
          className="mt-8 border-[#e6dfd5] bg-[#faf8f5] p-6 sm:p-8"
        >
          <Box className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#e6dfd5] pb-4">
            <Box className="flex items-center gap-2">
              <BriefcaseIcon
                className="h-5 w-5 shrink-0 text-[#8c622e]"
                aria-hidden="true"
              />
              <Text className="text-sm font-bold text-[#140e08]">
                Canal direto para parceiros
              </Text>
            </Box>
            <Box className="flex items-center gap-1.5 text-xs text-[#5c5043]">
              <LockIcon className="h-3.5 w-3.5 text-[#8c622e]" aria-hidden="true" />
              <Text className="text-xs text-[#5c5043]">Zero dados sensíveis</Text>
            </Box>
          </Box>

          <Form onSubmit={handleSubmit} spacing="md">
            <Box className="grid gap-4 sm:grid-cols-2">
              <Input
                label="Nome do escritório / imobiliária / condomínio"
                type="text"
                required
                value={organizationName}
                onChange={(event) => setOrganizationName(event.target.value)}
                placeholder="Ex.: Almeida & Associados"
              />
              <Select
                label="Tipo de parceiro"
                value={partnerType}
                onValueChange={(value) => setPartnerType(value ?? PARTNER_TYPES[0])}
                options={PARTNER_TYPES.map((item) => ({ label: item, value: item }))}
              />
            </Box>

            <Box className="grid gap-4 sm:grid-cols-2">
              <Select
                label="Categoria da demanda"
                value={category}
                onValueChange={(value) => setCategory(value ?? REFERRAL_CATEGORIES[0])}
                options={REFERRAL_CATEGORIES.map((item) => ({ label: item, value: item }))}
              />
              <Select
                label="Quantidade estimada de casos/contratos"
                value={volume}
                onValueChange={(value) => setVolume(value ?? ESTIMATED_VOLUMES[0])}
                options={ESTIMATED_VOLUMES.map((item) => ({ label: item, value: item }))}
              />
            </Box>

            <Box className="pt-1">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                endIcon={<ArrowRightIcon className="h-4 w-4" aria-hidden="true" />}
              >
                Gerar mensagem de parceria
              </Button>
            </Box>
          </Form>

          {summary && (
            <Alert
              tone="success"
              title="Mensagem institucional pronta para envio"
              className="mt-6"
            >
              <Text className="whitespace-pre-line text-xs leading-relaxed text-[#140e08]">
                {summary}
              </Text>
              <Box className="mt-4 flex flex-wrap items-center gap-2.5">
                <CopyButton
                  value={summary}
                  label="Copiar mensagem"
                  copiedLabel="Copiada"
                  variant="secondary"
                  size="sm"
                />
                {whatsAppUrl && (
                  <ButtonLink
                    href={whatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                    size="sm"
                    startIcon={<WhatsAppIcon className="h-4 w-4" aria-hidden="true" />}
                  >
                    Enviar pelo WhatsApp
                  </ButtonLink>
                )}
                <ButtonLink
                  href={SITE_CONFIG.phone.telHref}
                  variant="tertiary"
                  size="sm"
                  startIcon={<PhoneIcon className="h-3.5 w-3.5" aria-hidden="true" />}
                >
                  Ligar: {SITE_CONFIG.phone.display}
                </ButtonLink>
              </Box>
            </Alert>
          )}
        </Card>

        <Text className="mt-4 text-center text-xs text-[#6b5d4f]">
          Documentos, cláusulas específicas e detalhes de cada caso são tratados apenas em
          atendimento reservado com a secretaria da Camef Brasil.
        </Text>
      </Container>
    </Region>
  );
}
