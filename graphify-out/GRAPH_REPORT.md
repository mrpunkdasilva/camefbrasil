# Graph Report - camefbrasil  (2026-12-31)

## Corpus Check
- 47 files · ~34,104 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 2 file(s) not represented in the graph (top: (none) 1, .css 1)

## Summary
- 273 nodes · 488 edges · 13 communities (12 shown, 1 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f4d6618a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- site-config.ts
- verification.ts
- content.ts
- package.json
- compilerOptions
- Dossiê de lead — Camef Brasil (Câmara de Mediação e Arbitragem)
- P1 — Produto
- @opalacorp/ametista
- verify-view.tsx
- next
- partner-referral-form.tsx
- Plano de conversão — Camef Brasil
- postcss.config.mjs

## God Nodes (most connected - your core abstractions)
1. `@opalacorp/ametista` - 18 edges
2. `buildWhatsAppUrl()` - 17 edges
3. `next` - 17 edges
4. `compilerOptions` - 16 edges
5. `SITE_CONFIG` - 13 edges
6. `react` - 13 edges
7. `normalizeVerificationCode()` - 11 edges
8. `buildVerificationResponse()` - 10 edges
9. `Dossiê de lead — Camef Brasil (Câmara de Mediação e Arbitragem)` - 10 edges
10. `AudienceLanding()` - 8 edges

## Surprising Connections (you probably didn't know these)
- `AcordoPage()` --calls--> `AgreementCalculator()`  [EXTRACTED]
  projects/camefbrasil/web/app/acordo/page.tsx → projects/camefbrasil/web/components/agreement-calculator.tsx
- `GET()` --calls--> `buildVerificationResponse()`  [EXTRACTED]
  projects/camefbrasil/web/app/api/verificar/[codigo]/route.ts → projects/camefbrasil/web/lib/verify-api.ts
- `GET()` --calls--> `buildVerificationResponse()`  [EXTRACTED]
  projects/camefbrasil/web/app/api/verificar/route.ts → projects/camefbrasil/web/lib/verify-api.ts
- `CondominiosPage()` --calls--> `AudienceLanding()`  [EXTRACTED]
  projects/camefbrasil/web/app/condominios/page.tsx → projects/camefbrasil/web/components/audience-landing.tsx
- `ConvitePage()` --calls--> `InviteView()`  [EXTRACTED]
  projects/camefbrasil/web/app/convite/[codigo]/page.tsx → projects/camefbrasil/web/components/invite-view.tsx

## Import Cycles
- None detected.

## Communities (13 total, 1 thin omitted)

### Community 0 - "site-config.ts"
Cohesion: 0.09
Nodes (33): HomePage(), JSON_LD, ArbitralClauseSection(), CLAUSE_OPTIONS, ClauseKey, ComparisonSection(), MethodSelector(), MethodSelectorProps (+25 more)

### Community 1 - "verification.ts"
Cohesion: 0.10
Nodes (31): AcordoPage(), metadata, dynamic, GET(), dynamic, GET(), ConvitePage(), ConvitePageProps (+23 more)

### Community 2 - "content.ts"
Cohesion: 0.08
Nodes (30): CondominiosPage(), metadata, EmpresasPage(), metadata, metadata, PainelPage(), metadata, RegulamentoPage() (+22 more)

### Community 3 - "package.json"
Cohesion: 0.06
Nodes (31): ref_node_path, react-dom, tailwindcss, @tailwindcss/postcss, @types/node, @types/react, @types/react-dom, typescript (+23 more)

### Community 4 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 5 - "Dossiê de lead — Camef Brasil (Câmara de Mediação e Arbitragem)"
Cohesion: 0.11
Nodes (16): Application routes (`web/`), Mediation & Arbitration Platform, Pending confirmations (`[a confirmar]`), Repository structure, Running locally, Verification commands, 1. Identidade e cadastro, 2. Localização e praça (+8 more)

### Community 6 - "P1 — Produto"
Cohesion: 0.12
Nodes (15): 4P (Engenharia de Software) — Camef Brasil, Critérios de sucesso da entrega, Fases e estimativa, Fora de escopo do MVP, Histórias de usuário priorizadas (MoSCoW), Objetivos e indicadores, P1 — Produto, P2 — Processo (+7 more)

### Community 7 - "@opalacorp/ametista"
Cohesion: 0.22
Nodes (11): @opalacorp/ametista, react, web_app_globals, inter, metadata, RootLayout(), Footer(), Header() (+3 more)

### Community 8 - "verify-view.tsx"
Cohesion: 0.19
Nodes (10): metadata, VerificarPage(), formatIsoDateBR(), VerifyState, VerifyView(), VerifyViewProps, VERIFIABLE_STATUS_META, VerifiableDocumentRecord (+2 more)

### Community 9 - "next"
Cohesion: 0.20
Nodes (7): next, GuiasPage(), metadata, PUBLIC_PATHS, GuidesView(), nextConfig, securityHeaders

### Community 10 - "partner-referral-form.tsx"
Cohesion: 0.27
Nodes (7): metadata, ParceriasPage(), buildPartnerReferralMessage(), ESTIMATED_VOLUMES, PARTNER_TYPES, PartnerReferralForm(), REFERRAL_CATEGORIES

### Community 11 - "Plano de conversão — Camef Brasil"
Cohesion: 0.22
Nodes (8): 1. Qualificação e veredito, 2. Oferta recomendada, 3. Abordagem inicial, 4. Cadência (`D0 / D1 / D3 / D7`), 5. Objeções prováveis e resposta, 6. Agenda da call de diagnóstico (30 min), 7. Próximos 3 passos, Plano de conversão — Camef Brasil

## Knowledge Gaps
- **122 isolated node(s):** `metadata`, `dynamic`, `dynamic`, `metadata`, `ConvitePageProps` (+117 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 136 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `site-config.ts`, `verification.ts`, `content.ts`, `package.json`, `@opalacorp/ametista`, `verify-view.tsx`, `partner-referral-form.tsx`?**
  _High betweenness centrality (0.155) - this node is a cross-community bridge._
- **Why does `@opalacorp/ametista` connect `@opalacorp/ametista` to `site-config.ts`, `verification.ts`, `content.ts`, `package.json`, `verify-view.tsx`, `next`, `partner-referral-form.tsx`?**
  _High betweenness centrality (0.091) - this node is a cross-community bridge._
- **Why does `react` connect `@opalacorp/ametista` to `site-config.ts`, `verification.ts`, `content.ts`, `package.json`, `verify-view.tsx`, `partner-referral-form.tsx`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **What connects `metadata`, `dynamic`, `dynamic` to the rest of the system?**
  _122 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `site-config.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09090909090909091 - nodes in this community are weakly interconnected._
- **Should `verification.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1024390243902439 - nodes in this community are weakly interconnected._
- **Should `content.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08461538461538462 - nodes in this community are weakly interconnected._