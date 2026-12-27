import { describe, expect, it } from "vitest";
import { buildVerificationResponse } from "../lib/verify-api";
import {
  buildAgreementDraft,
  calculateAgreementPlan,
  DEMO_INVITES,
  DEMO_VERIFIABLE_DOCUMENTS,
  findDemoInvite,
  findVerifiableDocument,
  normalizeVerificationCode,
} from "../lib/verification";

describe("Camef Brasil verification, invites, and agreement simulator", () => {
  it("normalizes verification codes and finds documents case-insensitively", () => {
    expect(normalizeVerificationCode("  cmf-2026-0142 ")).toBe("CMF-2026-0142");
    expect(findVerifiableDocument("cmf-2026-0142")?.documentType).toBe(
      "Carta-Convite de Mediação"
    );
    expect(findVerifiableDocument("CMF-9999-9999")).toBeNull();
  });

  it("keeps public verification and invite registries free of CPF numbers", () => {
    for (const doc of DEMO_VERIFIABLE_DOCUMENTS) {
      expect(doc.summaryNote).not.toMatch(/\d{3}\.\d{3}\.\d{3}-\d{2}/);
    }
    for (const invite of DEMO_INVITES) {
      expect(invite.title).not.toMatch(/\d{3}\.\d{3}\.\d{3}-\d{2}/);
    }
    expect(findDemoInvite("cmf-2026-0138")?.method).toBe("Conciliação");
  });

  it("calculates exact installment totals with rounding adjustment on last installment", () => {
    const plan = calculateAgreementPlan({
      totalAmount: 1000,
      downPayment: 0,
      installments: 3,
      firstDueDate: "2027-01-15",
    });

    const sum =
      Math.round(plan.schedule.reduce((acc, row) => acc + row.amount, 0) * 100) / 100;
    expect(plan.balance).toBe(1000);
    expect(plan.schedule).toHaveLength(3);
    expect(sum).toBe(1000);
    expect(plan.schedule[0].dueDate).toBe("15/01/2027");
    expect(plan.schedule[1].dueDate).toBe("15/02/2027");
  });

  it("includes CNPJ and review warning in agreement draft", () => {
    const draft = buildAgreementDraft({
      referenceCode: "cmf-2026-0142",
      totalAmount: 12000,
      downPayment: 2000,
      installments: 10,
      firstDueDate: "2027-01-15",
    });

    expect(draft).toContain("CMF-2026-0142");
    expect(draft).toContain("61.866.327/0001-35");
    expect(draft).toContain("revisado e validado");
  });

  it("returns 200/400/404 with security headers from the verification API handler", async () => {
    const okRes = buildVerificationResponse("cmf-2026-0142");
    expect(okRes.status).toBe(200);
    expect(okRes.headers.get("Cache-Control")).toBe("no-store");
    expect(okRes.headers.get("X-Content-Type-Options")).toBe("nosniff");
    const okBody = await okRes.json();
    expect(okBody.ok).toBe(true);
    expect(okBody.code).toBe("CMF-2026-0142");
    expect(okBody.hasPublicInvite).toBe(true);
    expect(JSON.stringify(okBody)).not.toMatch(/\d{3}\.\d{3}\.\d{3}-\d{2}/);

    const notFoundRes = buildVerificationResponse("CMF-9999-9999");
    expect(notFoundRes.status).toBe(404);
    expect((await notFoundRes.json()).ok).toBe(false);

    const badEmptyRes = buildVerificationResponse("   ");
    expect(badEmptyRes.status).toBe(400);

    const badFormatRes = buildVerificationResponse("<script>alert(1)</script>");
    expect(badFormatRes.status).toBe(400);
  });
});
