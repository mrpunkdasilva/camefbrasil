import { describe, expect, it } from "vitest";
import {
  AUDIENCE_PAGES,
  estimateIllustrativeFees,
  GUIDE_ARTICLES,
  INITIAL_DEMO_TRIAGES,
} from "../lib/content";
import {
  ARBITRAL_CLAUSES,
  buildTriageSummary,
  buildWhatsAppUrl,
  recommendDisputeMethod,
} from "../lib/site-config";

describe("Camef Brasil LGPD-safe triage helpers", () => {
  it("builds a concise triage summary without asking for sensitive fields", () => {
    const summary = buildTriageSummary({
      name: "Ana Costa",
      city: "Francisco Morato",
      profile: "Síndico / imobiliária",
      demandType: "Questão condominial ou de locação",
      returnChannel: "Ligação telefônica",
      suggestedMethod: "Mediação",
    });

    expect(summary).toContain("Ana Costa");
    expect(summary).toContain("Francisco Morato");
    expect(summary).toContain("Questão condominial ou de locação");
    expect(summary).toContain("Mediação");
    expect(summary).toContain("LGPD");
    expect(summary).not.toMatch(/\bCPF\b/i);
  });

  it("returns null WhatsApp URL when no number is configured and builds wa.me URL when provided", () => {
    expect(buildWhatsAppUrl("Teste", "")).toBeNull();
    expect(buildWhatsAppUrl("Olá", "5511999990000")).toBe(
      "https://wa.me/5511999990000?text=Ol%C3%A1"
    );
  });

  it("recommends the expected dispute resolution method based on answers", () => {
    expect(
      recommendDisputeMethod({
        hasArbitralClause: "sim",
        ongoingRelationship: "sim",
        wantsBindingDecision: "nao",
      }).key
    ).toBe("arbitragem");

    expect(
      recommendDisputeMethod({
        hasArbitralClause: "nao",
        ongoingRelationship: "sim",
        wantsBindingDecision: "nao",
      }).key
    ).toBe("mediacao");

    expect(
      recommendDisputeMethod({
        hasArbitralClause: "nao",
        ongoingRelationship: "nao",
        wantsBindingDecision: "nao",
      }).key
    ).toBe("conciliacao");
  });

  it("includes Camef Brasil CNPJ in arbitral clause templates", () => {
    expect(ARBITRAL_CLAUSES.escalonada.text).toContain("61.866.327/0001-35");
    expect(ARBITRAL_CLAUSES.simples.text).toContain("61.866.327/0001-35");
  });

  it("computes illustrative fee estimates consistently by tier and method", () => {
    const medLow = estimateIllustrativeFees({ caseValue: 10000, method: "mediacao" });
    const arbHigh = estimateIllustrativeFees({ caseValue: 150000, method: "arbitragem" });

    expect(medLow.totalEstimated).toBe(medLow.registrationFee + medLow.administrationFee);
    expect(arbHigh.totalEstimated).toBeGreaterThan(medLow.totalEstimated);
    expect(arbHigh.tierLabel).toBe("Acima de R$ 100.000");
  });

  it("ships complete audience pages, guides, and LGPD-safe demo triage fixtures", () => {
    expect(Object.keys(AUDIENCE_PAGES)).toEqual(["condominios", "empresas", "parcerias"]);
    expect(GUIDE_ARTICLES.length).toBeGreaterThanOrEqual(3);
    expect(INITIAL_DEMO_TRIAGES.length).toBeGreaterThanOrEqual(3);
    for (const item of INITIAL_DEMO_TRIAGES) {
      expect(item.contactName).not.toMatch(/\d{3}\.\d{3}\.\d{3}-\d{2}/);
    }
  });
});
