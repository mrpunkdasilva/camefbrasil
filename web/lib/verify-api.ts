import { NextResponse } from "next/server";
import {
  findDemoInvite,
  findVerifiableDocument,
  normalizeVerificationCode,
  type VerifiableDocumentRecord,
} from "@/lib/verification";

const VERIFICATION_CODE_PATTERN = /^[A-Z0-9-]{4,32}$/;

const SECURITY_HEADERS = {
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
} as const;

export interface VerifyApiSuccessResponse {
  ok: true;
  mode: "demo";
  code: string;
  document: VerifiableDocumentRecord;
  hasPublicInvite: boolean;
}

export interface VerifyApiErrorResponse {
  ok: false;
  mode: "demo";
  error: string;
  code?: string;
}

export function isValidVerificationCode(normalized: string): boolean {
  return VERIFICATION_CODE_PATTERN.test(normalized);
}

/**
 * Shared handler for GET /api/verificar?codigo=... and GET /api/verificar/[codigo].
 * Returns ONLY non-sensitive metadata (never CPF, party names, or dispute text).
 */
export function buildVerificationResponse(rawCode: string | null | undefined): NextResponse {
  const normalized = normalizeVerificationCode(rawCode ?? "");

  if (!normalized) {
    return NextResponse.json<VerifyApiErrorResponse>(
      {
        ok: false,
        mode: "demo",
        error: "Informe o código do documento para verificação.",
      },
      { status: 400, headers: SECURITY_HEADERS }
    );
  }

  if (!isValidVerificationCode(normalized)) {
    return NextResponse.json<VerifyApiErrorResponse>(
      {
        ok: false,
        mode: "demo",
        code: normalized,
        error: "Formato de código inválido. Use apenas letras, números e hífen (ex.: CMF-2026-0142).",
      },
      { status: 400, headers: SECURITY_HEADERS }
    );
  }

  const document = findVerifiableDocument(normalized);
  if (!document) {
    return NextResponse.json<VerifyApiErrorResponse>(
      {
        ok: false,
        mode: "demo",
        code: normalized,
        error: "Código não encontrado na base de verificação.",
      },
      { status: 404, headers: SECURITY_HEADERS }
    );
  }

  return NextResponse.json<VerifyApiSuccessResponse>(
    {
      ok: true,
      mode: "demo",
      code: document.code,
      document,
      hasPublicInvite: Boolean(findDemoInvite(document.code)),
    },
    { status: 200, headers: SECURITY_HEADERS }
  );
}
