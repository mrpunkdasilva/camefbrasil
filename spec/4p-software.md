# 4P (Engenharia de Software) — Camef Brasil

> **Documento:** Spec de Produto Digital · **Projeto:** Presença Institucional & Triagem — Camef Brasil
> **Ticket oficial de referência:** `R$ 500–6.000` (`docs/Writerside/topics/decisoes/002-ticket-500-6000.md`)
> **Nota:** itens `[hipótese]` e `[a confirmar]` devem ser validados na call de diagnóstico antes do contrato.

---

## P1 — Produto

### Problema
A Camef Brasil (`CNPJ 61.866.327/0001-35`, aberta em `22/07/2025`) atua em um serviço que depende integralmente de **credibilidade institucional**, mas não possui site próprio consolidado nem avaliações públicas indexadas. `[fato]` Sem um canal oficial com CNPJ, endereço, áreas de atuação e fluxo seguro de contato, potenciais clientes e advogados parceiros têm dificuldade em validar a seriedade da câmara. `[hipótese]`

### Visão do MVP (único)
**Site institucional de credibilidade com SEO local + triagem inicial simplificada (LGPD) direcionada ao WhatsApp**, permitindo que clientes, síndicos, empresas e advogados entendam como a câmara funciona e solicitem o primeiro atendimento em menos de 1 minuto.

### Objetivos e indicadores

| Objetivo de negócio | Indicador | Meta inicial (90 dias) `[hipótese]` |
|---|---|---|
| Aumentar credibilidade e busca orgânica local | Impressões e cliques para `"camef brasil"` e `"mediação francisco morato"` | Indexação completa no Google em até 30 dias |
| Reduzir dúvida na primeira ligação | Cliques no botão de triagem / WhatsApp | Taxa de clique ≥ 8% dos visitantes |
| Qualificar contatos antes da conversa | % de leads que informam tipo de demanda | ≥ 70% das conversas iniciadas pelo site |
| Dar segurança jurídica / LGPD | Incidentes de coleta indevida em formulário aberto | `0` (sem CPF, RG ou relato sigiloso no site) |

### Histórias de usuário priorizadas (MoSCoW)

| ID | Prioridade | História |
|---|---|---|
| `US-01` | Must | Como visitante, quero ver claramente quem é a Camef Brasil (CNPJ, endereço, horário, áreas de atuação) para confiar antes de entrar em contato. |
| `US-02` | Must | Como interessado em mediação/arbitragem, quero ler em linguagem simples como o processo funciona (etapas e diferenças para o Judiciário) para decidir se faz sentido para o meu caso. |
| `US-03` | Must | Como lead, quero enviar uma pré-triagem curta (nome, cidade, tipo de demanda e canal de retorno) que abre o WhatsApp da câmara sem expor dados sensíveis. |
| `US-04` | Must | Como advogado ou síndico parceiro, quero uma seção clara para parcerias e encaminhamento institucional. |
| `US-05` | Should | Como visitante, quero consultar perguntas frequentes (FAQ) sobre sigilo, prazos e necessidade de advogado. |
| `US-06` | Could | Como administrador da câmara, quero no futuro (Fase 2) publicar regulamento, artigos e acompanhar pedidos em um painel interno. |

### Fora de escopo do MVP
- Portal de processo eletrônico, protocolo de peças, assinatura digital ou sala virtual de audiência (complexidade e risco jurídico acima do ticket).
- Coleta de CPF, RG, provas ou descrição detalhada da disputa em formulário público.
- Área de cursos/EAD (só entra se confirmado que a câmara vende cursos e em fase própria).

---

## P2 — Processo

### Stack compatível com porte e orçamento
- **Frontend:** Next.js (App Router) ou Astro estático + `@opalacorp/ametista` (skin compatível com identidade institucional sob consulta) + Tailwind CSS.
- **Hospedagem:** Vercel (plano gratuito/hobby inicial, SSL automático, deploy contínuo).
- **SEO & Local:** `metadata`, `sitemap.xml`, `robots.txt`, JSON-LD (`LocalBusiness` / `LegalService`), orientação para Google Business Profile.
- **Formulário:** client-side gerando mensagem para WhatsApp (sem banco de dados no MVP para minimizar risco LGPD).

### Requisitos não funcionais (`NF`)

| ID | Categoria | Requisito |
|---|---|---|
| `NF-01` | LGPD & sigilo | Não coletar CPF, RG, documentos nem relato confidencial da disputa; aviso claro de privacidade e finalidade. |
| `NF-02` | Acessibilidade | WCAG 2.1 AA: contraste ≥ 4,5:1, navegação por teclado, landmarks semânticos e `axe-core` sem erros críticos/sérios. |
| `NF-03` | Performance | Mobile-first, LCP ≤ 2,5s em 4G simulado e CLS ≤ 0,1. |
| `NF-04` | Responsabilidade legal | Linguagem informativa alinhada às Leis 13.140/2015 e 9.307/1996, sem promessas de resultado judicial. |
| `NF-05` | Manutenção | Textos institucionais centralizados em arquivo de configuração para atualização rápida. |

---

## P3 — Pessoas

| Papel | Responsabilidade | Status |
|---|---|---|
| Decisor(a) da Camef Brasil | Validar escopo, fornecer logo, áreas exatas de atuação, WhatsApp e aprovar textos legais | `[a confirmar]` |
| Advogado / responsável técnico da câmara | Revisar menções às Leis de Mediação/Arbitragem e FAQ antes de publicar | `[a confirmar]` |
| Opala Consultoria | Arquitetura, design, implementação, SEO técnico, testes e entrega na Vercel | Confirmado |

---

## P4 — Projeto

### Fases e estimativa

| Fase | Entrega | Prazo estimado | Faixa de ticket |
|---|---|---|---|
| **Fase 1 — MVP** | Landing/site institucional (Hero, Como funciona, Áreas, FAQ, Parcerias, Contato/Localização), SEO local, triagem LGPD -> WhatsApp e checklist de Google Business | 7 a 12 dias úteis após insumos | **R$ 1.800–2.800** |
| **Fase 2 (opcional)** | Publicação de regulamento/tabela de custas, blog/artigos e painel simples de leads | 10 a 15 dias úteis | **R$ 1.700–3.200** (adicional, dentro de R$ 6.000 no total combinado) |

### Riscos e mitigações

| ID | Risco | Impacto | Mitigação |
|---|---|---|---|
| `R1` | Não haver WhatsApp comercial ativo (hoje só telefone fixo público) | Alto | Confirmar canal na abordagem; enquanto isso, exibir também telefone fixo e e-mail institucional. |
| `R2` | Empresa jovem (aberta em `22/07/2025`) com orçamento restrito | Médio | Oferecer opção de entrada (`R$ 1.500`) enxuta e evolutiva em fases. |
| `R3` | Demora para aprovação jurídica dos textos | Médio | Entregar rascunho conservador pronto para revisão e fechar data de aceite. |
| `R4` | Expectativa de sistema de processos/audiência online dentro do ticket de site | Alto | Delimitar escopo no contrato e separar Fase 2/sistema em orçamento próprio. |

### Critérios de sucesso da entrega
- Site publicado em domínio próprio com HTTPS e sem erros de build/console.
- `axe-core` sem violações críticas/sérias em desktop e mobile.
- Todos os links de WhatsApp, telefone e Google Maps testados em celular real.
- CNPJ, razão social, endereço e aviso de privacidade (LGPD) visíveis no rodapé.
