"use client";

import { useEffect, useState } from "react";
import {
  Alert,
  ArrowRightIcon,
  Badge,
  Box,
  Button,
  ButtonLink,
  Card,
  CheckCircleIcon,
  Container,
  CopyIcon,
  Form,
  Heading,
  Input,
  List,
  ListItem,
  LockIcon,
  PhoneIcon,
  Region,
  Select,
  Text,
  useToast,
  XCircleIcon,
} from "@opalacorp/ametista";
import {
  buildTriageSummary,
  buildWhatsAppUrl,
  DEMAND_TYPES,
  type DisputeMethodInfo,
  PRIVACY_CHECKLIST,
  PROFILE_TYPES,
  RETURN_CHANNELS,
  SITE_CONFIG,
} from "@/lib/site-config";

interface TriageFormProps {
  suggestedMethod?: DisputeMethodInfo | null;
  onClearSuggestedMethod?: () => void;
}

export function TriageForm({
  suggestedMethod = null,
  onClearSuggestedMethod,
}: TriageFormProps) {
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [city, setCity] = useState("Francisco Morato");
  const [profile, setProfile] = useState<string>(PROFILE_TYPES[0]);
  const [demandType, setDemandType] = useState<string>(DEMAND_TYPES[0]);
  const [returnChannel, setReturnChannel] = useState<string>(RETURN_CHANNELS[0]);
  const [summary, setSummary] = useState<string | null>(null);

  useEffect(() => {
    if (suggestedMethod) {
      setDemandType(suggestedMethod.demandTypeHint);
    }
  }, [suggestedMethod]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim()) {
      toast({ message: "Informe seu nome para preparar a triagem.", tone: "warning" });
      return;
    }

    const built = buildTriageSummary({
      name,
      city,
      profile,
      demandType,
      returnChannel,
      suggestedMethod: suggestedMethod?.title,
    });
    setSummary(built);
    toast({ message: "Resumo da pré-triagem gerado com segurança (LGPD).", tone: "success" });

    const waUrl = buildWhatsAppUrl(built);
    if (waUrl) {
      window.open(waUrl, "_blank", "noopener,noreferrer");
    }
  }

  async function handleCopySummary() {
    if (!summary) return;
    try {
      await navigator.clipboard.writeText(summary);
      toast({ message: "Resumo copiado para envio no atendimento.", tone: "success" });
    } catch {
      toast({
        message: "Não foi possível copiar automaticamente. Selecione o texto abaixo.",
        tone: "danger",
      });
    }
  }

  const whatsAppUrl = summary ? buildWhatsAppUrl(summary) : null;

  return (
    <Region
      id="triagem"
      aria-labelledby="triagem-heading"
      className="bg-[#140e08] py-16 text-white lg:py-20"
    >
      <Container className="grid gap-10 lg:grid-cols-12 lg:items-center">
        <Box className="lg:col-span-5">
          <Heading
            id="triagem-heading"
            level={2}
            className="text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            Solicite uma orientação inicial com sigilo
          </Heading>
          <Text className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            Preencha apenas dados básicos de contato para que a equipe da Camef Brasil entenda
            o tipo de demanda e oriente o próximo passo.
          </Text>

          <Box className="mt-6 space-y-5 border-t border-[#3a2a1a] pt-6">
            <Box>
              <Text className="text-xs font-bold uppercase tracking-wider text-[#c89b62]">
                Informe apenas o básico
              </Text>
              <List className="mt-2.5 space-y-2">
                {PRIVACY_CHECKLIST.doBring.map((item) => (
                  <ListItem key={item} className="flex items-start gap-2">
                    <CheckCircleIcon
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#c89b62]"
                      aria-hidden="true"
                    />
                    <Text className="text-xs leading-relaxed text-[#e6d7c1]">{item}</Text>
                  </ListItem>
                ))}
              </List>
            </Box>

            <Box>
              <Text className="text-xs font-bold uppercase tracking-wider text-[#fde68a]">
                Não envie pelo site
              </Text>
              <List className="mt-2.5 space-y-2">
                {PRIVACY_CHECKLIST.doNotSend.map((item) => (
                  <ListItem key={item} className="flex items-start gap-2">
                    <XCircleIcon
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#f59e0b]"
                      aria-hidden="true"
                    />
                    <Text className="text-xs leading-relaxed text-[#e6d7c1]">{item}</Text>
                  </ListItem>
                ))}
              </List>
            </Box>

            <Box className="flex items-center gap-2 text-xs text-[#d6c2a5]">
              <LockIcon className="h-3.5 w-3.5 shrink-0 text-[#c89b62]" aria-hidden="true" />
              <Text className="text-xs text-[#d6c2a5]">
                Nenhum dado fica salvo neste site (LGPD).
              </Text>
            </Box>
          </Box>
        </Box>

        <Card variant="elevated" className="border-slate-200 bg-white p-6 text-slate-900 sm:p-8 lg:col-span-7">
          <Box className="mb-5 border-b border-slate-100 pb-4">
            <Text className="text-base font-bold text-slate-900">
              Pré-triagem rápida (LGPD)
            </Text>
            <Text className="mt-0.5 text-xs text-slate-600">
              Não descreva detalhes confidenciais nem anexe documentos aqui.
            </Text>
            {suggestedMethod && (
              <Box className="mt-3 flex flex-wrap items-center gap-2">
                <Badge tone="warning" appearance="soft">
                  Caminho selecionado: {suggestedMethod.title} ({suggestedMethod.lawRef})
                </Badge>
                {onClearSuggestedMethod && (
                  <Button
                    type="button"
                    size="sm"
                    variant="tertiary"
                    onClick={onClearSuggestedMethod}
                  >
                    Remover
                  </Button>
                )}
              </Box>
            )}
          </Box>

          <Form onSubmit={handleSubmit} spacing="md">
            <Box className="grid gap-4 sm:grid-cols-2">
              <Input
                label="Seu nome"
                type="text"
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Ex.: Mariana Oliveira"
              />
              <Input
                label="Cidade ou bairro"
                type="text"
                value={city}
                onChange={(event) => setCity(event.target.value)}
                placeholder="Ex.: Centro, Francisco Morato"
              />
            </Box>

            <Box className="grid gap-4 sm:grid-cols-2">
              <Select
                label="Você representa"
                value={profile}
                onValueChange={(value) => setProfile(value ?? PROFILE_TYPES[0])}
                options={PROFILE_TYPES.map((item) => ({ label: item, value: item }))}
              />
              <Select
                label="Canal preferido"
                value={returnChannel}
                onValueChange={(value) => setReturnChannel(value ?? RETURN_CHANNELS[0])}
                options={RETURN_CHANNELS.map((item) => ({ label: item, value: item }))}
              />
            </Box>

            <Select
              label="Tipo de demanda"
              value={demandType}
              onValueChange={(value) => setDemandType(value ?? DEMAND_TYPES[0])}
              options={DEMAND_TYPES.map((item) => ({ label: item, value: item }))}
            />

            <Box className="pt-1">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                endIcon={<ArrowRightIcon className="h-4 w-4" aria-hidden="true" />}
              >
                Gerar resumo de atendimento
              </Button>
            </Box>

            {summary && (
              <Alert tone="success" title="Pré-triagem pronta para contato">
                <Text className="whitespace-pre-line text-xs leading-relaxed text-slate-800">
                  {summary}
                </Text>
                <Box className="mt-3 flex flex-wrap gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant="secondary"
                    startIcon={<CopyIcon className="h-3.5 w-3.5" aria-hidden="true" />}
                    onClick={() => void handleCopySummary()}
                  >
                    Copiar resumo
                  </Button>
                  <ButtonLink
                    href={SITE_CONFIG.phone.telHref}
                    size="sm"
                    variant="tertiary"
                    startIcon={<PhoneIcon className="h-3.5 w-3.5" aria-hidden="true" />}
                  >
                    Ligar: {SITE_CONFIG.phone.display}
                  </ButtonLink>
                  {whatsAppUrl && (
                    <ButtonLink
                      href={whatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      size="sm"
                      variant="primary"
                    >
                      Abrir no WhatsApp
                    </ButtonLink>
                  )}
                </Box>
              </Alert>
            )}
          </Form>
        </Card>
      </Container>
    </Region>
  );
}
