export type VerifiableDocStatus = "valido" | "encerrado" | "revogado";

export interface VerifiableDocumentRecord {
  code: string;
  documentType: "Carta-Convite de Mediação" | "Termo de Tentativa de Acordo" | "Declaração de Presença";
  issuedAt: string;
  method: "Mediação" | "Conciliação" | "Arbitragem";
  status: VerifiableDocStatus;
  summaryNote: string;
}

export const VERIFIABLE_STATUS_META: Record<
  VerifiableDocStatus,
  { label: string; tone: "success" | "neutral" | "danger" }
> = {
  valido: { label: "Autêntico e ativo", tone: "success" },
  encerrado: { label: "Autêntico (procedimento encerrado)", tone: "neutral" },
  revogado: { label: "Cancelado / substituído", tone: "danger" },
};

/**
 * Fictional demonstration registry for public authenticity verification.
 * NEVER exposes CPF, party names, dispute text, or confidential attachments (LGPD).
 */
export const DEMO_VERIFIABLE_DOCUMENTS: ReadonlyArray<VerifiableDocumentRecord> = [
  {
    code: "CMF-2026-0142",
    documentType: "Carta-Convite de Mediação",
    issuedAt: "2026-12-26",
    method: "Mediação",
    status: "valido",
    summaryNote: "Convite voluntário para sessão inicial na unidade de Francisco Morato - SP.",
  },
  {
    code: "CMF-2026-0138",
    documentType: "Termo de Tentativa de Acordo",
    issuedAt: "2026-12-18",
    method: "Conciliação",
    status: "encerrado",
    summaryNote: "Registro formal de tentativa de composição extrajudicial concluída.",
  },
  {
    code: "CMF-2026-0115",
    documentType: "Declaração de Presença",
    issuedAt: "2026-12-05",
    method: "Arbitragem",
    status: "valido",
    summaryNote: "Comprovante administrativo emitido pela secretaria da câmara.",
  },
];

export function normalizeVerificationCode(raw: string): string {
  return raw.trim().toUpperCase().replace(/\s+/g, "");
}

export function findVerifiableDocument(code: string): VerifiableDocumentRecord | null {
  const normalized = normalizeVerificationCode(code);
  if (!normalized) return null;
  return (
    DEMO_VERIFIABLE_DOCUMENTS.find((doc) => doc.code.toUpperCase() === normalized) ?? null
  );
}

export interface DemoInviteRecord {
  code: string;
  title: string;
  method: "Mediação" | "Conciliação";
  issuedAt: string;
  expiresAt: string;
  category: string;
  mode: "Presencial em Francisco Morato" | "Online ou presencial (a combinar)";
}

/**
 * Fictional public invite records for Party B.
 * Contains zero sensitive personal data, CPF, or confidential dispute allegations.
 */
export const DEMO_INVITES: ReadonlyArray<DemoInviteRecord> = [
  {
    code: "CMF-2026-0142",
    title: "Convite voluntário para sessão de mediação",
    method: "Mediação",
    issuedAt: "2026-12-26",
    expiresAt: "2027-01-10",
    category: "Composição extrajudicial — contrato ou locação",
    mode: "Presencial em Francisco Morato",
  },
  {
    code: "CMF-2026-0138",
    title: "Convite para conversa de conciliação",
    method: "Conciliação",
    issuedAt: "2026-12-18",
    expiresAt: "2027-01-05",
    category: "Renegociação amigável de pendência financeira",
    mode: "Online ou presencial (a combinar)",
  },
];

export function findDemoInvite(code: string): DemoInviteRecord | null {
  const normalized = normalizeVerificationCode(code);
  if (!normalized) return null;
  return DEMO_INVITES.find((item) => item.code.toUpperCase() === normalized) ?? null;
}

export interface AgreementCalculationInput {
  totalAmount: number;
  downPayment: number;
  installments: number;
  firstDueDate: string;
}

export interface AgreementInstallmentRow {
  number: number;
  dueDate: string;
  amount: number;
}

export interface AgreementCalculationResult {
  balance: number;
  installmentValue: number;
  schedule: AgreementInstallmentRow[];
}

function addMonthsIso(isoDate: string, monthsToAdd: number): string {
  const parsed = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!parsed) return isoDate;
  const year = Number(parsed[1]);
  const month = Number(parsed[2]) - 1;
  const day = Number(parsed[3]);
  const date = new Date(Date.UTC(year, month + monthsToAdd, day));
  const yy = date.getUTCFullYear();
  const mm = String(date.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(date.getUTCDate()).padStart(2, "0");
  return `${dd}/${mm}/${yy}`;
}

export function calculateAgreementPlan(
  input: AgreementCalculationInput
): AgreementCalculationResult {
  const total = Math.max(0, Number.isFinite(input.totalAmount) ? input.totalAmount : 0);
  const down = Math.min(total, Math.max(0, Number.isFinite(input.downPayment) ? input.downPayment : 0));
  const count = Math.min(60, Math.max(1, Math.floor(input.installments || 1)));
  const balance = Math.max(0, total - down);
  const baseInstallment = Math.floor((balance / count) * 100) / 100;
  const remainder = Math.round((balance - baseInstallment * count) * 100) / 100;

  const schedule: AgreementInstallmentRow[] = Array.from({ length: count }, (_, index) => ({
    number: index + 1,
    dueDate: addMonthsIso(input.firstDueDate, index),
    amount:
      index === count - 1
        ? Math.round((baseInstallment + remainder) * 100) / 100
        : baseInstallment,
  }));

  return {
    balance: Math.round(balance * 100) / 100,
    installmentValue: schedule[0]?.amount ?? 0,
    schedule,
  };
}

export function formatCurrencyExactBRL(value: number): string {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function buildAgreementDraft(params: {
  referenceCode: string;
  totalAmount: number;
  downPayment: number;
  installments: number;
  firstDueDate: string;
}): string {
  const plan = calculateAgreementPlan(params);
  const code = normalizeVerificationCode(params.referenceCode) || "CMF-DEMO";
  const lines = [
    `RASCUNHO DE MINUTA DE ACORDO EXTRAJUDICIAL (Protocolo ${code})`,
    "Câmara: Camef Brasil — Câmara de Mediação e Arbitragem Ltda (CNPJ 61.866.327/0001-35)",
    "",
    `1. Valor total composto: ${formatCurrencyExactBRL(params.totalAmount)}`,
    `2. Entrada acordada: ${formatCurrencyExactBRL(params.downPayment)}`,
    `3. Saldo parcelado: ${formatCurrencyExactBRL(plan.balance)} em ${params.installments} parcela(s)`,
    `4. Primeira parcela: ${plan.schedule[0]?.dueDate ?? params.firstDueDate} — ${formatCurrencyExactBRL(plan.installmentValue)}`,
    "",
    "Observação: rascunho informativo gerado em sessão de demonstração. Deve ser revisado e validado pelas partes, advogados e mediador(a) antes da assinatura.",
  ];
  return lines.join("\n");
}
