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
  CopyButton,
  CurrencyInput,
  FileSignatureIcon,
  Heading,
  Input,
  LockIcon,
  Region,
  Select,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Text,
} from "@opalacorp/ametista";
import {
  buildAgreementDraft,
  calculateAgreementPlan,
  formatCurrencyExactBRL,
} from "@/lib/verification";
import { SITE_CONFIG } from "@/lib/site-config";

const INSTALLMENT_OPTIONS = [1, 2, 3, 6, 10, 12, 18, 24].map((count) => ({
  label: `${count}x`,
  value: String(count),
}));

export function AgreementCalculator() {
  const [referenceCode, setReferenceCode] = useState("CMF-2026-0142");
  const [totalAmountMasked, setTotalAmountMasked] = useState("R$ 12.000,00");
  const [totalAmount, setTotalAmount] = useState(12000);
  const [downPaymentMasked, setDownPaymentMasked] = useState("R$ 2.000,00");
  const [downPayment, setDownPayment] = useState(2000);
  const [installmentsStr, setInstallmentsStr] = useState("10");
  const [firstDueDate, setFirstDueDate] = useState("2027-01-15");

  const installments = Number(installmentsStr) || 1;

  const plan = useMemo(
    () =>
      calculateAgreementPlan({
        totalAmount,
        downPayment,
        installments,
        firstDueDate,
      }),
    [totalAmount, downPayment, installments, firstDueDate]
  );

  const draftText = useMemo(
    () =>
      buildAgreementDraft({
        referenceCode,
        totalAmount,
        downPayment,
        installments,
        firstDueDate,
      }),
    [referenceCode, totalAmount, downPayment, installments, firstDueDate]
  );

  const effectiveDownPayment = Math.min(
    Math.max(0, totalAmount),
    Math.max(0, downPayment)
  );
  const downExceedsTotal = downPayment > totalAmount && totalAmount >= 0;
  const firstInstallmentDate = plan.schedule[0]?.dueDate ?? firstDueDate;

  return (
    <>
      <Region className="bg-[#140e08] py-12 text-white lg:py-14">
        <Container className="max-w-6xl">
          <ButtonLink
            href="/"
            variant="tertiary"
            size="sm"
            className="border-[#5a4128]! bg-[#1c130b]! text-[#f5e3c6]! hover:bg-[#2d1f13]!"
            startIcon={<ArrowLeftIcon className="h-3.5 w-3.5" aria-hidden="true" />}
          >
            Voltar ao site
          </ButtonLink>

          <Box className="mt-5 flex flex-wrap items-start justify-between gap-4">
            <Box className="max-w-2xl">
              <Text className="text-xs font-bold uppercase tracking-widest text-[#c89b62]">
                Ferramenta interna de apoio
              </Text>
              <Heading
                level={1}
                className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#fdf5e6] sm:text-3xl"
              >
                Simulador de acordo e parcelamento
              </Heading>
              <Text className="mt-2 text-sm leading-relaxed text-[#e6d7c1]">
                Apoio rápido para a mesa de mediação calcular saldo, cronograma de parcelas e
                rascunho de minuta sem registrar dados pessoais ou documentos.
              </Text>
            </Box>
            <Badge tone="warning" appearance="soft">
              Uso interno · Demo LGPD
            </Badge>
          </Box>
        </Container>
      </Region>

      <Region className="bg-[#faf8f5] py-10 lg:py-14">
        <Container className="max-w-6xl space-y-8">
          <Alert tone="info" title="Rascunho sujeito a revisão técnica e jurídica">
            <Text className="text-xs leading-relaxed">
              Esta simulação roda exclusivamente no navegador e não coleta CPF, RG, nomes das
              partes ou relatos do caso. Todo valor e texto abaixo é um rascunho para revisão
              pelas partes, advogados e mediador(a) antes da assinatura formal.
            </Text>
          </Alert>

          <Box className="grid gap-6 lg:grid-cols-12 lg:items-start">
            <Card
              variant="outlined"
              className="border-[#e6dfd5] bg-white p-6 sm:p-7 lg:col-span-7"
            >
              <Heading level={2} className="text-lg font-bold text-[#140e08]">
                Parâmetros da composição
              </Heading>
              <Text className="mt-1 text-xs text-[#6b5d4f]">
                Ajuste os campos para recalcular o cronograma e o texto da minuta em tempo real.
              </Text>

              <Box className="mt-6 grid gap-5 sm:grid-cols-2">
                <Input
                  label="Protocolo de referência"
                  type="text"
                  value={referenceCode}
                  onChange={(event) => setReferenceCode(event.target.value)}
                  placeholder="CMF-2026-0142"
                  hint="Apenas código interno, sem nomes."
                />
                <Input
                  label="Primeiro vencimento"
                  type="date"
                  value={firstDueDate}
                  onChange={(event) => setFirstDueDate(event.target.value)}
                  hint="Data base para as parcelas mensais."
                />
              </Box>

              <Box className="mt-5 grid gap-5 sm:grid-cols-2">
                <CurrencyInput
                  label="Valor total negociado"
                  locale="pt-BR"
                  currency="BRL"
                  value={totalAmountMasked}
                  onValueChange={(masked) => setTotalAmountMasked(masked)}
                  onNumericChange={(numericValue) => setTotalAmount(numericValue)}
                  hint="Montante bruto acordado entre as partes."
                />
                <CurrencyInput
                  label="Entrada acordada"
                  locale="pt-BR"
                  currency="BRL"
                  value={downPaymentMasked}
                  onValueChange={(masked) => setDownPaymentMasked(masked)}
                  onNumericChange={(numericValue) => setDownPayment(numericValue)}
                  hint={
                    downExceedsTotal
                      ? "Entrada ajustada ao limite do valor total."
                      : "Abatida antes do cálculo das parcelas."
                  }
                />
              </Box>

              <Box className="mt-5 grid gap-5 sm:grid-cols-2 sm:items-end">
                <Select
                  label="Quantidade de parcelas"
                  value={installmentsStr}
                  onValueChange={(value) => setInstallmentsStr(value ?? "10")}
                  options={INSTALLMENT_OPTIONS}
                />
                <Box className="flex items-center gap-2 rounded-lg border border-[#e6dfd5] bg-[#faf8f5] px-3.5 py-2.5">
                  <LockIcon
                    className="h-4 w-4 shrink-0 text-[#8c622e]"
                    aria-hidden="true"
                  />
                  <Text className="text-xs leading-snug text-[#5c5043]">
                    Nenhum dado é salvo ou enviado para servidores.
                  </Text>
                </Box>
              </Box>
            </Card>

            <Card
              variant="elevated"
              className="border-[#c89b62]/40 bg-[#140e08] p-6 text-white sm:p-7 lg:col-span-5"
            >
              <Box className="flex items-center justify-between gap-3">
                <Text className="text-xs font-bold uppercase tracking-widest text-[#c89b62]">
                  Resumo do acordo
                </Text>
                <Badge tone="primary" appearance="soft">
                  {referenceCode.trim().toUpperCase() || "CMF-DEMO"}
                </Badge>
              </Box>

              <Box className="mt-5 border-b border-[#3a2a1a] pb-5">
                <Text className="text-xs text-[#d6c2a5]">Saldo parcelado</Text>
                <Text className="mt-1 text-3xl font-extrabold tracking-tight text-[#fdf5e6]">
                  {formatCurrencyExactBRL(plan.balance)}
                </Text>
                <Text className="mt-1 text-xs text-[#e6d7c1]">
                  Total de {formatCurrencyExactBRL(Math.max(0, totalAmount))} menos entrada de{" "}
                  {formatCurrencyExactBRL(effectiveDownPayment)}
                </Text>
              </Box>

              <Box className="mt-5 grid grid-cols-2 gap-4">
                <Box className="rounded-lg border border-[#3a2a1a] bg-[#1c130b] p-3.5">
                  <Text className="text-xs text-[#d6c2a5]">Parcelas</Text>
                  <Text className="mt-1 text-xl font-bold text-[#c89b62]">
                    {plan.schedule.length}x
                  </Text>
                </Box>
                <Box className="rounded-lg border border-[#3a2a1a] bg-[#1c130b] p-3.5">
                  <Text className="text-xs text-[#d6c2a5]">Valor da parcela</Text>
                  <Text className="mt-1 text-xl font-bold text-[#fdf5e6]">
                    {formatCurrencyExactBRL(plan.installmentValue)}
                  </Text>
                </Box>
              </Box>

              <Box className="mt-4 flex items-center justify-between rounded-lg border border-[#3a2a1a] bg-[#1c130b] px-4 py-3">
                <Text className="text-xs text-[#d6c2a5]">Primeira data</Text>
                <Text className="text-sm font-bold text-[#f5e3c6]">{firstInstallmentDate}</Text>
              </Box>

              <Text className="mt-4 text-xs leading-relaxed text-[#d6c2a5]">
                Eventual diferença de centavos é ajustada automaticamente na última parcela para
                fechar o saldo exato.
              </Text>
            </Card>
          </Box>

          <Box className="grid gap-6 lg:grid-cols-12 lg:items-start">
            <Card
              variant="outlined"
              className="overflow-hidden border-[#e6dfd5] bg-white lg:col-span-7"
            >
              <Box className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e6dfd5] px-6 py-4">
                <Box>
                  <Heading level={2} className="text-lg font-bold text-[#140e08]">
                    Cronograma de parcelas
                  </Heading>
                  <Text className="text-xs text-[#6b5d4f]">
                    Exibindo todas as {plan.schedule.length} parcela(s) previstas.
                  </Text>
                </Box>
                <Badge tone="neutral" appearance="soft">
                  {plan.schedule.length} {plan.schedule.length === 1 ? "parcela" : "parcelas"}
                </Badge>
              </Box>

              <Box className="max-h-96 overflow-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-[#faf8f5]">
                      <TableHead>Nº</TableHead>
                      <TableHead>Vencimento</TableHead>
                      <TableHead>Valor</TableHead>
                      <TableHead>Situação</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {plan.schedule.map((row) => (
                      <TableRow
                        key={row.number}
                        className="border-b border-[#efe9df] last:border-0"
                      >
                        <TableCell className="font-semibold text-[#140e08]">
                          {String(row.number).padStart(2, "0")}/{String(plan.schedule.length).padStart(2, "0")}
                        </TableCell>
                        <TableCell className="text-[#3e3226]">{row.dueDate}</TableCell>
                        <TableCell className="font-semibold text-[#140e08]">
                          {formatCurrencyExactBRL(row.amount)}
                        </TableCell>
                        <TableCell>
                          <Badge tone="neutral" appearance="soft">
                            A revisar
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Box>
            </Card>

            <Card
              variant="outlined"
              className="border-[#e6dfd5] bg-white p-6 lg:col-span-5"
            >
              <Box className="flex items-center gap-2">
                <FileSignatureIcon
                  className="h-5 w-5 shrink-0 text-[#8c622e]"
                  aria-hidden="true"
                />
                <Heading level={2} className="text-lg font-bold text-[#140e08]">
                  Rascunho de minuta
                </Heading>
              </Box>
              <Text className="mt-1 text-xs text-[#6b5d4f]">
                Texto pronto para colar no documento interno de revisão da mesa.
              </Text>

              <Card
                variant="outlined"
                className="mt-4 border-[#c89b62]/40 bg-[#faf8f5] p-4"
              >
                <Text className="whitespace-pre-wrap text-xs leading-relaxed text-[#140e08]">
                  {draftText}
                </Text>
              </Card>

              <Box className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <CopyButton
                  value={draftText}
                  label="Copiar rascunho"
                  copiedLabel="Copiado"
                  variant="primary"
                  size="md"
                />
                <Badge tone="success" appearance="soft">
                  Sem dados sensíveis
                </Badge>
              </Box>

              <Text className="mt-4 border-t border-[#efe9df] pt-3 text-xs leading-relaxed text-[#6b5d4f]">
                Nota: este rascunho não substitui minuta definitiva nem parecer jurídico. Deve
                ser conferido pelas partes, advogados e mediador(a) antes de qualquer assinatura.
                {` ${SITE_CONFIG.brandName} · CNPJ ${SITE_CONFIG.cnpj}.`}
              </Text>
            </Card>
          </Box>
        </Container>
      </Region>
    </>
  );
}
