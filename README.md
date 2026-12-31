# Camef Brasil — Mediation & Arbitration Platform

Digital institutional website and triage flow built by **Opala Consultoria** for **CAMEF BRASIL - CAMARA DE MEDIACAO E ARBITRAGEM LTDA** (`CNPJ 61.866.327/0001-35`, Francisco Morato, SP — Brazil).

## Repository structure

| Path | Description |
| --- | --- |
| `spec/` | Lead curation dossier, 4P software specification, conversion plan, and CRM payload (`00-dossie.md`, `4p-software.md`, `plano-conversao.md`, `payload-crm.json`) |
| `web/` | Next.js (`16.4.6`, App Router, TypeScript, Tailwind CSS v4) web application built with `@opalacorp/ametista` |

## Application routes (`web/`)

| Route | Purpose |
| --- | --- |
| `/` | Institutional landing page presenting mediation, conciliation, and arbitration services |
| `/condominios` | Audience-specific landing page for condominiums and property managers |
| `/empresas` | Audience-specific landing page for businesses |
| `/acordo` | Agreement calculator and guided flow |
| `/guias` | Educational guides on extrajudicial dispute resolution |
| `/parcerias` | Partnership overview and referral form |
| `/regulamento` | Chamber rules and regulations |
| `/verificar` | Document / code verification lookup |
| `/convite/[codigo]` | Personalized invitation page |
| `/painel` | Demo panel view |
| `/api/verificar` and `/api/verificar/[codigo]` | API endpoints for verification code checks |

## Running locally

From the `web/` directory:

```bash
cd web
npm install
npm run dev
```

The local server starts at `http://localhost:3103`.

## Verification commands

Run inside `web/`:

```bash
npm run typecheck
npm test
npm run build
```

## Pending confirmations (`[a confirmar]`)

Items noted as `[a confirmar]` in [spec/00-dossie.md](spec/00-dossie.md) include the exact Instagram handle, corporate email, partner/decision-maker details, and whether mediator/arbitrator training courses are currently offered.
