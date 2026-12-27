"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Alert,
  ArrowLeftIcon,
  Badge,
  Box,
  BuildingIcon,
  Button,
  ButtonLink,
  Callout,
  Card,
  Container,
  FileCheckIcon,
  Form,
  Heading,
  Input,
  KeyValuePair,
  Link,
  LockIcon,
  MapPinIcon,
  PhoneIcon,
  Region,
  SearchIcon,
  ShieldAlertIcon,
  ShieldCheckIcon,
  Text,
  WhatsAppIcon,
} from "@opalacorp/ametista";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/site-config";
import {
  DEMO_VERIFIABLE_DOCUMENTS,
  normalizeVerificationCode,
  type VerifiableDocumentRecord,
  VERIFIABLE_STATUS_META,
} from "@/lib/verification";
import type {
  VerifyApiErrorResponse,
  VerifyApiSuccessResponse,
} from "@/lib/verify-api";

interface VerifyViewProps {
  initialCode?: string;
}

function formatIsoDateBR(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) return isoDate;
  return `${match[3]}/${match[2]}/${match[1]}`;
}

type VerifyState =
  | { status: "idle" }
  | { status: "loading"; code: string }
  | { status: "found"; code: string; document: VerifiableDocumentRecord; hasPublicInvite: boolean }
  | { status: "not_found"; code: string; message: string }
  | { status: "error"; code: string; message: string };

export function VerifyView({ initialCode = "" }: VerifyViewProps) {
  const initialNormalized = normalizeVerificationCode(initialCode);
  const [inputCode, setInputCode] = useState(initialNormalized);
  const [state, setState] = useState<VerifyState>({ status: "idle" });
  const abortRef = useRef<AbortController | null>(null);

  const runVerification = useCallback(async (rawCode: string) => {
    const normalized = normalizeVerificationCode(rawCode);
    setInputCode(normalized);

    abortRef.current?.abort();

    if (!normalized) {
      setState({
        status: "error",
        code: "",
        message: "Informe o código do documento para consultar.",
      });
      return;
    }

    const controller = new AbortController();
    abortRef.current = controller;
    setState({ status: "loading", code: normalized });

    try {
      const response = await fetch(
        `/api/verificar?codigo=${encodeURIComponent(normalized)}`,
        {
          method: "GET",
          signal: controller.signal,
          headers: { Accept: "application/json" },
        }
      );

      const payload = (await response.json()) as
        | VerifyApiSuccessResponse
        | VerifyApiErrorResponse;

      if (response.ok && payload.ok) {
        setState({
          status: "found",
          code: payload.code,
          document: payload.document,
          hasPublicInvite: payload.hasPublicInvite,
        });
        return;
      }

      if (response.status === 404) {
        setState({
          status: "not_found",
          code: normalized,
          message: payload.ok ? "Código não encontrado." : payload.error,
        });
        return;
      }

      setState({
        status: "error",
        code: normalized,
        message: payload.ok
          ? "Não foi possível validar o código."
          : payload.error,
      });
    } catch (error) {
      if ((error as Error).name === "AbortError") return;
      setState({
        status: "error",
        code: normalized,
        message: "Erro de comunicação com a API de verificação. Tente novamente.",
      });
    }
  }, []);

  useEffect(() => {
    if (initialNormalized) {
      void runVerification(initialNormalized);
      return;
    }
    const param = new URLSearchParams(window.location.search).get("codigo");
    if (param) {
      void runVerification(param);
    }
    return () => {
      abortRef.current?.abort();
    };
  }, [initialNormalized, runVerification]);

  const searchedCode = state.status === "idle" ? "" : state.code;
  const result = state.status === "found" ? state.document : null;
  const hasPublicInvite = state.status === "found" ? state.hasPublicInvite : false;
  const statusMeta = result ? VERIFIABLE_STATUS_META[result.status] : null;

  const confirmWhatsAppUrl =
    buildWhatsAppUrl(
      searchedCode
        ? `Olá, Camef Brasil! Consultei o código ${searchedCode} no verificador público e gostaria de confirmar sua autenticidade.`
        : "Olá, Camef Brasil! Gostaria de confirmar a autenticidade de um documento recebido."
    ) ?? SITE_CONFIG.phone.telHref;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void runVerification(inputCode);
  }

  function handleQuickSelect(code: string) {
    void runVerification(code);
  }

  return (
    <>
      <Region className="bg-[#140e08] py-10 text-white sm:py-12">
        <Container className="max-w-3xl">
          <ButtonLink
            href="/"
            variant="tertiary"
            size="sm"
            className="border-[#5a4128]! bg-[#1c130b]! text-[#f5e3c6]! hover:bg-[#2d1f13]!"
            startIcon={<ArrowLeftIcon className="h-3.5 w-3.5" aria-hidden="true" />}
          >
            Voltar ao site
          </ButtonLink>

          <Box className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <Box>
              <Text className="text-xs font-semibold uppercase tracking-wider text-[#c89b62]">
                {SITE_CONFIG.brandName} · Verificador público
              </Text>
              <Heading
                level={1}
                className="mt-1 text-2xl font-extrabold tracking-tight text-[#fdf5e6] sm:text-3xl"
              >
                Verificar autenticidade de documento
              </Heading>
              <Text className="mt-1.5 text-sm leading-relaxed text-[#e6d7c1]">
                Confirme se um código de carta-convite, termo ou declaração pertence a um
                registro emitido pela câmara — sem expor dados pessoais.
              </Text>
            </Box>

            <Badge tone="success" appearance="soft" className="self-start shrink-0">
              API ativa · Base demo
            </Badge>
          </Box>
        </Container>
      </Region>

      <Region className="bg-[#faf8f5] py-10 sm:py-12">
        <Container className="max-w-3xl space-y-6">
          <Card variant="outlined" className="border-[#e6dfd5] bg-white p-5 sm:p-6">
            <Form onSubmit={handleSubmit} spacing="md">
              <Box className="flex flex-col gap-3 sm:flex-row sm:items-end">
                <Box className="flex-1">
                  <Input
                    label="Código do documento"
                    type="text"
                    value={inputCode}
                    onChange={(event) => setInputCode(event.target.value)}
                    placeholder="Ex.: CMF-2026-0142"
                    hint="Use o código informado no cabeçalho do documento recebido."
                  />
                </Box>
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  loading={state.status === "loading"}
                  className="shrink-0 sm:mb-6"
                  startIcon={<SearchIcon className="h-4 w-4" aria-hidden="true" />}
                >
                  Verificar autenticidade
                </Button>
              </Box>
            </Form>

            <Box className="mt-5 border-t border-[#efe9df] pt-4">
              <Text className="text-xs font-semibold uppercase tracking-wider text-[#6b5d4f]">
                Testar com códigos de demonstração
              </Text>
              <Box className="mt-2.5 flex flex-wrap gap-2">
                {DEMO_VERIFIABLE_DOCUMENTS.map((doc) => {
                  const isActive = searchedCode === doc.code;
                  return (
                    <Button
                      key={doc.code}
                      type="button"
                      size="sm"
                      variant={isActive ? "secondary" : "tertiary"}
                      className={
                        isActive
                          ? undefined
                          : "border-[#e6dfd5]! bg-[#faf8f5]! text-[#140e08]! hover:bg-[#efe9df]!"
                      }
                      onClick={() => handleQuickSelect(doc.code)}
                    >
                      {doc.code}
                    </Button>
                  );
                })}
              </Box>
            </Box>
          </Card>

          {state.status === "loading" && (
            <Card variant="outlined" className="border-[#e6dfd5] bg-white p-6">
              <Text className="text-sm font-medium text-[#5c5043]">
                Consultando API oficial para o código {state.code}...
              </Text>
            </Card>
          )}

          {state.status === "error" && (
            <Alert tone="danger" title="Não foi possível concluir a consulta">
              <Text className="text-xs leading-relaxed">{state.message}</Text>
            </Alert>
          )}

          {state.status === "found" && result && statusMeta && (
            <Card variant="outlined" className="border-[#e6dfd5] bg-white p-5 sm:p-6">
              <Box className="flex flex-col gap-3 border-b border-[#efe9df] pb-4 sm:flex-row sm:items-center sm:justify-between">
                <Box className="flex items-start gap-3">
                  <ShieldCheckIcon
                    className="mt-0.5 h-6 w-6 shrink-0 text-[#8c622e]"
                    aria-hidden="true"
                  />
                  <Box>
                    <Text className="text-xs font-semibold uppercase tracking-wider text-[#6b5d4f]">
                      Registro localizado (demonstração)
                    </Text>
                    <Heading level={2} className="text-lg font-bold text-[#140e08]">
                      {result.documentType}
                    </Heading>
                  </Box>
                </Box>

                <Badge tone={statusMeta.tone} appearance="soft" className="self-start">
                  {statusMeta.label}
                </Badge>
              </Box>

              <Box className="mt-4 divide-y divide-[#efe9df]">
                <KeyValuePair
                  as="dl"
                  layout="between"
                  label="Código"
                  value={result.code}
                  monospace
                  copyable
                  copyLabel="Copiar código do documento"
                  copiedLabel="Código copiado"
                />
                <KeyValuePair
                  as="dl"
                  layout="between"
                  label="Tipo de documento"
                  value={result.documentType}
                />
                <KeyValuePair
                  as="dl"
                  layout="between"
                  label="Método"
                  value={result.method}
                />
                <KeyValuePair
                  as="dl"
                  layout="between"
                  label="Data de emissão"
                  value={formatIsoDateBR(result.issuedAt)}
                />
                <KeyValuePair
                  as="dl"
                  layout="between"
                  label="Situação"
                  value={
                    <Badge tone={statusMeta.tone} appearance="soft">
                      {statusMeta.label}
                    </Badge>
                  }
                />
                <KeyValuePair
                  as="dl"
                  layout="stacked"
                  label="Resumo público"
                  value={result.summaryNote}
                />
              </Box>

              <Box className="mt-5 rounded-xl border border-[#e6dfd5] bg-[#faf8f5] p-4">
                <Box className="flex items-center gap-2">
                  <BuildingIcon
                    className="h-4 w-4 shrink-0 text-[#8c622e]"
                    aria-hidden="true"
                  />
                  <Text className="text-xs font-bold uppercase tracking-wider text-[#5c5043]">
                    Câmara emissora
                  </Text>
                </Box>
                <Text className="mt-2 text-sm font-semibold text-[#140e08]">
                  {SITE_CONFIG.legalName}
                </Text>
                <Text className="mt-0.5 text-xs text-[#5c5043]">
                  CNPJ {SITE_CONFIG.cnpj}
                </Text>
                <Box className="mt-1.5 flex items-start gap-1.5">
                  <MapPinIcon
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8c622e]"
                    aria-hidden="true"
                  />
                  <Text className="text-xs leading-relaxed text-[#5c5043]">
                    {SITE_CONFIG.address.full}
                  </Text>
                </Box>
              </Box>

              {hasPublicInvite && (
                <Box className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#efe9df] pt-4">
                  <Text className="text-xs text-[#5c5043]">
                    Este código possui uma página pública de convite de demonstração.
                  </Text>
                  <ButtonLink
                    href={`/convite/${encodeURIComponent(result.code)}`}
                    variant="secondary"
                    size="sm"
                    startIcon={
                      <FileCheckIcon className="h-4 w-4" aria-hidden="true" />
                    }
                  >
                    Abrir convite digital
                  </ButtonLink>
                </Box>
              )}
            </Card>
          )}

          {state.status === "not_found" && (
            <Card variant="outlined" className="border-[#e6dfd5] bg-white p-5 sm:p-6">
              <Alert
                tone="warning"
                title="Código não encontrado no registro de demonstração"
              >
                <Text className="text-sm leading-relaxed text-[#3e3226]">
                  Não localizamos registro para{" "}
                  <Badge tone="neutral" appearance="outline">
                    {searchedCode}
                  </Badge>{" "}
                  nesta base fictícia. Como o verificador ainda está em modo demonstração
                  (sem banco de dados em produção), documentos reais devem ser confirmados
                  diretamente nos canais oficiais da {SITE_CONFIG.brandName}.
                </Text>
              </Alert>

              <Box className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                <ButtonLink
                  href={confirmWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="sm"
                  startIcon={<WhatsAppIcon className="h-4 w-4" aria-hidden="true" />}
                >
                  Confirmar no WhatsApp oficial
                </ButtonLink>
                <ButtonLink
                  href={SITE_CONFIG.phone.telHref}
                  variant="tertiary"
                  size="sm"
                  className="border-[#e6dfd5]! text-[#140e08]!"
                  startIcon={<PhoneIcon className="h-4 w-4" aria-hidden="true" />}
                >
                  Ligar: {SITE_CONFIG.phone.display}
                </ButtonLink>
              </Box>
            </Card>
          )}

          {state.status === "idle" && (
            <Callout
              tone="neutral"
              variant="soft"
              title="Como funciona a conferência pública"
              icon={
                <ShieldAlertIcon
                  className="h-4 w-4 shrink-0 text-[#8c622e]"
                  aria-hidden="true"
                />
              }
              className="border-[#e6dfd5]"
            >
              <Text className="text-sm leading-relaxed text-[#5c5043]">
                Digite o código recebido ou clique em um dos exemplos acima para visualizar
                o tipo de documento, a data de emissão, o método e a situação oficial. Em
                caso de dúvida, fale com a unidade pelo telefone{" "}
                <Link href={SITE_CONFIG.phone.telHref} variant="primary" size="sm">
                  {SITE_CONFIG.phone.display}
                </Link>
                .
              </Text>
            </Callout>
          )}

          <Callout
            tone="info"
            variant="outline"
            title="Privacidade e LGPD: por que não exibimos nomes ou detalhes?"
            icon={<LockIcon className="h-4 w-4 shrink-0 text-[#8c622e]" aria-hidden="true" />}
            className="border-[#e6dfd5] bg-white"
          >
            <Text className="text-xs leading-relaxed text-[#5c5043]">
              Em respeito à LGPD e ao dever de confidencialidade da mediação e da
              arbitragem, este verificador público confirma apenas metadados não sensíveis
              do registro (código, tipo, método, data e situação). Nomes das partes, CPF,
              RG, anexos e relatos do conflito nunca ficam visíveis publicamente.
            </Text>
          </Callout>
        </Container>
      </Region>
    </>
  );
}
