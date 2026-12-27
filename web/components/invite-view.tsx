"use client";

import { useState } from "react";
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
  CheckCircleIcon,
  ClockIcon,
  Container,
  Divider,
  ExternalLinkIcon,
  FileCheckIcon,
  Heading,
  Img,
  InfoIcon,
  JusticeScaleIcon,
  KeyValuePair,
  Link,
  LockIcon,
  MapPinIcon,
  PhoneIcon,
  Region,
  ShieldCheckIcon,
  Text,
  WhatsAppIcon,
} from "@opalacorp/ametista";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/site-config";
import {
  DEMO_INVITES,
  findDemoInvite,
  normalizeVerificationCode,
} from "@/lib/verification";

interface InviteViewProps {
  code: string;
}

function formatIsoDateBR(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) return isoDate;
  return `${match[3]}/${match[2]}/${match[1]}`;
}

export function InviteView({ code }: InviteViewProps) {
  const [declined, setDeclined] = useState(false);

  const normalizedCode = normalizeVerificationCode(code);
  const invite = findDemoInvite(normalizedCode);

  const whatsAppMessage = invite
    ? `Olá, Camef Brasil! Recebi o convite oficial de protocolo ${invite.code} e gostaria de confirmar interesse ou tirar dúvidas sobre a sessão voluntária.`
    : `Olá, Camef Brasil! Consultei o link de convite com o código ${normalizedCode || "não informado"} e gostaria de confirmar sua autenticidade.`;

  const whatsAppUrl = buildWhatsAppUrl(whatsAppMessage) ?? SITE_CONFIG.phone.telHref;
  const verifyHref = invite
    ? `/verificar?codigo=${encodeURIComponent(invite.code)}`
    : "/verificar";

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

          <Box className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <Box className="flex items-start gap-4">
              <Img
                src="/logo.jpg"
                alt="Logo oficial da Camef Brasil"
                width={64}
                height={64}
                fit="cover"
                radius="lg"
                className="h-14 w-14 shrink-0 border border-[#c89b62]/50 sm:h-16 sm:w-16"
              />
              <Box>
                <Text className="text-xs font-semibold uppercase tracking-wider text-[#c89b62]">
                  {SITE_CONFIG.brandName} · Convite digital oficial
                </Text>
                <Heading
                  level={1}
                  className="mt-1 text-2xl font-extrabold tracking-tight text-[#fdf5e6] sm:text-3xl"
                >
                  {invite ? invite.title : "Consulta de convite digital"}
                </Heading>
                <Text className="mt-1.5 text-sm leading-relaxed text-[#e6d7c1]">
                  {invite
                    ? `Protocolo ${invite.code} · Participação voluntária e sigilosa.`
                    : "Ambiente público de conferência para convites de demonstração."}
                </Text>
              </Box>
            </Box>

            <Badge tone="warning" appearance="soft" className="self-start shrink-0">
              Demonstração · Dados fictícios
            </Badge>
          </Box>
        </Container>
      </Region>

      <Region className="bg-[#faf8f5] py-10 sm:py-12">
        <Container className="max-w-3xl space-y-6">
          {invite ? (
            <>
              <Card
                variant="outlined"
                className="border-[#e6dfd5] bg-white p-5 sm:p-6"
              >
                <Box className="flex flex-wrap items-center justify-between gap-3">
                  <Box className="flex items-center gap-2">
                    <ShieldCheckIcon
                      className="h-5 w-5 shrink-0 text-[#8c622e]"
                      aria-hidden="true"
                    />
                    <Heading level={2} className="text-lg font-bold text-[#140e08]">
                      Resumo do convite (sem dados sensíveis)
                    </Heading>
                  </Box>
                  <Badge tone="success" appearance="soft">
                    Protocolo ativo (demo)
                  </Badge>
                </Box>

                <Text className="mt-2 text-sm leading-relaxed text-[#5c5043]">
                  Esta página apresenta apenas informações básicas do protocolo para sua
                  conferência inicial. Nomes das partes, documentos e relatos do caso não
                  são exibidos em links públicos.
                </Text>

                <Box className="mt-5 divide-y divide-[#efe9df]">
                  <KeyValuePair
                    as="dl"
                    layout="between"
                    label="Protocolo"
                    value={invite.code}
                    monospace
                    copyable
                    copyLabel="Copiar código do protocolo"
                    copiedLabel="Código copiado"
                  />
                  <KeyValuePair
                    as="dl"
                    layout="between"
                    label="Método sugerido"
                    value={
                      <Badge tone="neutral" appearance="soft">
                        {invite.method}
                      </Badge>
                    }
                  />
                  <KeyValuePair
                    as="dl"
                    layout="between"
                    label="Categoria"
                    value={invite.category}
                  />
                  <KeyValuePair
                    as="dl"
                    layout="between"
                    label="Modalidade"
                    value={invite.mode}
                  />
                  <KeyValuePair
                    as="dl"
                    layout="between"
                    label="Data de emissão"
                    value={formatIsoDateBR(invite.issuedAt)}
                  />
                  <KeyValuePair
                    as="dl"
                    layout="between"
                    label="Prazo sugerido para retorno"
                    value={formatIsoDateBR(invite.expiresAt)}
                  />
                </Box>
              </Card>

              <Callout
                tone="info"
                variant="soft"
                title="Este convite é voluntário — não é uma intimação judicial"
                icon={
                  <JusticeScaleIcon
                    className="h-5 w-5 shrink-0 text-[#8c622e]"
                    aria-hidden="true"
                  />
                }
              >
                <Text className="text-sm leading-relaxed text-[#3e3226]">
                  A mediação e a conciliação previstas na Lei nº 13.140/2015 dependem da
                  vontade livre das partes. Você não é obrigado(a) a participar, não há
                  multa ou penalidade em caso de recusa e, se desejar conversar, pode
                  comparecer acompanhado(a) de advogado(a) de sua confiança.
                </Text>
              </Callout>

              <Card
                variant="outlined"
                className="border-[#e6dfd5] bg-white p-5 sm:p-6"
              >
                <Heading level={2} className="text-lg font-bold text-[#140e08]">
                  Como você prefere responder?
                </Heading>
                <Text className="mt-1.5 text-sm leading-relaxed text-[#5c5043]">
                  Escolha uma opção com tranquilidade. Ao abrir o WhatsApp, apenas o código
                  do protocolo será incluído na mensagem inicial.
                </Text>

                <Box className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <ButtonLink
                    href={whatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                    size="lg"
                    fullWidth
                    startIcon={
                      <WhatsAppIcon className="h-4 w-4" aria-hidden="true" />
                    }
                  >
                    Confirmar interesse / tirar dúvidas no WhatsApp
                  </ButtonLink>
                  <Button
                    type="button"
                    variant="tertiary"
                    size="lg"
                    className="shrink-0 border-[#e6dfd5]! text-[#3e3226]! hover:bg-[#faf8f5]!"
                    onClick={() => setDeclined((prev) => !prev)}
                    aria-expanded={declined}
                  >
                    {declined ? "Ocultar aviso" : "Não tenho interesse no momento"}
                  </Button>
                </Box>

                {declined && (
                  <Alert
                    tone="info"
                    title="Resposta registrada apenas neste demonstrativo"
                    className="mt-5"
                  >
                    <Text className="text-sm leading-relaxed text-[#3e3226]">
                      Sem problemas. Na mediação voluntária (Lei nº 13.140/2015), não existe
                      qualquer multa ou penalidade por optar por não participar agora. Nesta
                      versão de demonstração nenhuma resposta é enviada automaticamente; se
                      quiser encerrar o contato de fato, basta informar à secretaria pelo
                      WhatsApp ou telefone oficial.
                    </Text>
                    <Box className="mt-3">
                      <Button
                        type="button"
                        variant="tertiary"
                        size="sm"
                        onClick={() => setDeclined(false)}
                      >
                        Mudei de ideia — ver opções novamente
                      </Button>
                    </Box>
                  </Alert>
                )}
              </Card>
            </>
          ) : (
            <Card
              variant="outlined"
              className="border-[#e6dfd5] bg-white p-6 text-[#140e08]"
            >
              <Box className="flex items-start gap-3">
                <InfoIcon
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#8c622e]"
                  aria-hidden="true"
                />
                <Box className="space-y-3">
                  <Heading level={2} className="text-lg font-bold text-[#140e08]">
                    Código não localizado no registro de demonstração
                  </Heading>
                  <Text className="text-sm leading-relaxed text-[#5c5043]">
                    O protocolo{" "}
                    <Badge tone="neutral" appearance="outline">
                      {normalizedCode || "não informado"}
                    </Badge>{" "}
                    não consta nesta lista fictícia. Este site ainda não está conectado ao
                    sistema interno da câmara, portanto apenas convites de demonstração
                    aparecem aqui.
                  </Text>
                  <Text className="text-sm leading-relaxed text-[#5c5043]">
                    Se você recebeu uma carta-convite ou mensagem da {SITE_CONFIG.brandName},
                    confirme diretamente pelos canais oficiais abaixo antes de tomar qualquer
                    decisão.
                  </Text>

                  <Divider className="my-2 border-[#efe9df]" />

                  <Box className="space-y-2">
                    <Text className="text-xs font-semibold uppercase tracking-wider text-[#6b5d4f]">
                      Exemplos disponíveis nesta demonstração
                    </Text>
                    <Box className="flex flex-wrap gap-2">
                      {DEMO_INVITES.map((item) => (
                        <ButtonLink
                          key={item.code}
                          href={`/convite/${encodeURIComponent(item.code)}`}
                          variant="tertiary"
                          size="sm"
                          className="border-[#e6dfd5]! bg-[#faf8f5]! text-[#140e08]!"
                        >
                          {item.code} · {item.method}
                        </ButtonLink>
                      ))}
                    </Box>
                  </Box>

                  <Box className="flex flex-col gap-2.5 pt-2 sm:flex-row">
                    <ButtonLink
                      href="/verificar"
                      variant="secondary"
                      size="md"
                      startIcon={
                        <FileCheckIcon className="h-4 w-4" aria-hidden="true" />
                      }
                    >
                      Ir para o verificador
                    </ButtonLink>
                    <ButtonLink
                      href={whatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="primary"
                      size="md"
                      startIcon={
                        <WhatsAppIcon className="h-4 w-4" aria-hidden="true" />
                      }
                    >
                      Confirmar no WhatsApp oficial
                    </ButtonLink>
                  </Box>
                </Box>
              </Box>
            </Card>
          )}

          <Card
            variant="outlined"
            className="border-[#e6dfd5] bg-white p-5 sm:p-6"
          >
            <Box className="flex flex-wrap items-center justify-between gap-3">
              <Box className="flex items-center gap-2">
                <BuildingIcon
                  className="h-5 w-5 shrink-0 text-[#8c622e]"
                  aria-hidden="true"
                />
                <Heading level={2} className="text-base font-bold text-[#140e08]">
                  Dados oficiais para conferir que não se trata de golpe
                </Heading>
              </Box>
              <CheckCircleIcon
                className="h-4 w-4 shrink-0 text-[#8c622e]"
                aria-hidden="true"
              />
            </Box>

            <Text className="mt-2 text-sm leading-relaxed text-[#5c5043]">
              A {SITE_CONFIG.brandName} é uma câmara privada sediada em Francisco Morato -
              SP. Nunca solicitamos pagamentos por links desconhecidos, senhas bancárias ou
              envio de documentos sigilosos por formulários públicos.
            </Text>

            <Box className="mt-4 divide-y divide-[#efe9df]">
              <KeyValuePair
                as="dl"
                layout="between"
                label="Razão social"
                value={SITE_CONFIG.legalName}
              />
              <KeyValuePair
                as="dl"
                layout="between"
                label="CNPJ"
                value={SITE_CONFIG.cnpj}
                monospace
                copyable
                copyLabel="Copiar CNPJ da Camef Brasil"
                copiedLabel="CNPJ copiado"
              />
              <KeyValuePair
                as="dl"
                layout="between"
                label="Endereço"
                icon={<MapPinIcon className="h-3.5 w-3.5 text-[#8c622e]" aria-hidden="true" />}
                value={
                  <Link
                    href={SITE_CONFIG.address.mapsUrl}
                    external
                    variant="primary"
                    size="sm"
                    endIcon={
                      <ExternalLinkIcon className="h-3 w-3" aria-hidden="true" />
                    }
                  >
                    {SITE_CONFIG.address.full}
                  </Link>
                }
              />
              <KeyValuePair
                as="dl"
                layout="between"
                label="Horário"
                icon={<ClockIcon className="h-3.5 w-3.5 text-[#8c622e]" aria-hidden="true" />}
                value={SITE_CONFIG.hours}
              />
              <KeyValuePair
                as="dl"
                layout="between"
                label="Telefone fixo"
                icon={<PhoneIcon className="h-3.5 w-3.5 text-[#8c622e]" aria-hidden="true" />}
                value={
                  <Link href={SITE_CONFIG.phone.telHref} variant="primary" size="sm">
                    {SITE_CONFIG.phone.display}
                  </Link>
                }
              />
            </Box>

            <Box className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#efe9df] pt-4">
              <Text className="text-xs leading-relaxed text-[#5c5043]">
                Quer checar o registro deste protocolo no verificador público?
              </Text>
              <ButtonLink
                href={verifyHref}
                variant="secondary"
                size="sm"
                startIcon={<ShieldCheckIcon className="h-4 w-4" aria-hidden="true" />}
              >
                Verificar autenticidade deste código
              </ButtonLink>
            </Box>
          </Card>

          <Callout
            tone="neutral"
            variant="outline"
            title="Proteção de dados e sigilo (LGPD)"
            icon={<LockIcon className="h-4 w-4 shrink-0 text-[#8c622e]" aria-hidden="true" />}
            className="border-[#e6dfd5] bg-[#faf8f5]"
          >
            <Text className="text-xs leading-relaxed text-[#5c5043]">
              Em conformidade com a Lei Geral de Proteção de Dados (LGPD), este convite
              digital nunca pede nem exibe CPF, RG, nomes completos das partes ou detalhes
              confidenciais da demanda.
            </Text>
          </Callout>
        </Container>
      </Region>
    </>
  );
}
