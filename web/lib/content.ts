export interface AudiencePageContent {
  slug: "condominios" | "empresas" | "parcerias";
  title: string;
  eyebrow: string;
  subtitle: string;
  summary: string;
  scenarios: ReadonlyArray<{ title: string; description: string }>;
  benefits: ReadonlyArray<string>;
  defaultWhatsAppMessage: string;
}

export const AUDIENCE_PAGES: Record<AudiencePageContent["slug"], AudiencePageContent> = {
  condominios: {
    slug: "condominios",
    title: "Mediação para condomínios e locações",
    eyebrow: "Síndicos, administradoras e imobiliárias",
    subtitle: "Resolva conflitos condominiais e de aluguel sem desgaste prolongado.",
    summary:
      "Atendimento reservado em Francisco Morato para compor acordos entre moradores, síndicos, proprietários e inquilinos, preservando a convivência e reduzindo custos com litígios.",
    scenarios: [
      {
        title: "Inadimplência de cotas condominiais",
        description:
          "Negociação assistida de prazos e condições de pagamento com registro formal do acordo entre as partes.",
      },
      {
        title: "Convivência e regimento interno",
        description:
          "Conflitos por barulho, áreas comuns, obras e vagas de garagem conduzidos com imparcialidade e discrição.",
      },
      {
        title: "Distrato e pendências de locação",
        description:
          "Alinhamento sobre entrega de chaves, reparos, multas e revisões de contrato antes de judicializar.",
      },
    ],
    benefits: [
      "Preserva a convivência entre vizinhos e a gestão do síndico",
      "Sessões conduzidas em ambiente reservado no Centro de Francisco Morato",
      "Possibilidade de inclusão de cláusula escalonada em contratos de locação",
      "Orientação clara sem envio de CPF ou documentos pelo formulário aberto",
    ],
    defaultWhatsAppMessage:
      "Olá, Camef Brasil! Sou síndico(a)/imobiliária e gostaria de orientação sobre mediação condominial ou de locação.",
  },
  empresas: {
    slug: "empresas",
    title: "Mediação e arbitragem empresarial",
    eyebrow: "Comércio, serviços e sociedades locais",
    subtitle: "Segurança contratual e sigilo para proteger a reputação do seu negócio.",
    summary:
      "Disputas comerciais expostas em processos públicos desgastam marca, caixa e relacionamentos. A câmara privada oferece ambiente reservado para composição de dívidas, contratos e divergências societárias.",
    scenarios: [
      {
        title: "Conflitos com fornecedores e clientes",
        description:
          "Descumprimento de prazo, divergências de escopo e renegociação de entregas sem interromper a operação.",
      },
      {
        title: "Acordos de cobrança extrajudicial",
        description:
          "Estruturação de cronogramas de pagamento para recuperar crédito preservando o canal comercial.",
      },
      {
        title: "Questões societárias e contratos",
        description:
          "Dissolução consensual, apuração de haveres e revisão de obrigações com confidencialidade.",
      },
    ],
    benefits: [
      "Sigilo comercial nas tratativas e nos documentos apresentados",
      "Indicação formal da Camef Brasil via cláusula arbitral nos contratos",
      "Alinhamento legal com as Leis 13.140/2015 e 9.307/1996",
      "Acesso local para empresas de Francisco Morato, Franco da Rocha, Caieiras e Mairiporã",
    ],
    defaultWhatsAppMessage:
      "Olá, Camef Brasil! Represento uma empresa e gostaria de conversar sobre mediação, arbitragem ou cláusula contratual.",
  },
  parcerias: {
    slug: "parcerias",
    title: "Parcerias para advogados e escritórios",
    eyebrow: "Canal institucional B2B",
    subtitle: "Apoio estruturado para quem indica métodos adequados de solução de conflitos.",
    summary:
      "Um canal dedicado para escritórios de advocacia, administradoras, imobiliárias e contabilidades que desejam encaminhar demandas ou incluir a Camef Brasil em minutas contratuais.",
    scenarios: [
      {
        title: "Encaminhamento de clientes",
        description:
          "Fluxo institucional ágil com respeito total à atuação técnica do(a) advogado(a) de cada parte.",
      },
      {
        title: "Cláusula arbitral em contratos recorrentes",
        description:
          "Uso de redação de referência com razão social e CNPJ da câmara para locações, serviços e parcerias.",
      },
      {
        title: "Agenda dedicada na região norte",
        description:
          "Unidade física no Centro de Francisco Morato reduzindo deslocamento até a capital.",
      },
    ],
    benefits: [
      "Atendimento direto no WhatsApp institucional em horário comercial",
      "Cartão de referência imprimível com CNPJ e cláusulas-modelo",
      "Previsão legal e postura neutra perante todas as partes",
      "Canal separado da triagem comum de pessoa física",
    ],
    defaultWhatsAppMessage:
      "Olá, Camef Brasil! Sou advogado(a)/parceiro(a) e gostaria de alinhar uma parceria institucional.",
  },
};

export interface GuideArticle {
  slug: string;
  category: string;
  title: string;
  readTime: string;
  summary: string;
  paragraphs: ReadonlyArray<string>;
}

export const GUIDE_ARTICLES: ReadonlyArray<GuideArticle> = [
  {
    slug: "diferenca-mediacao-conciliacao-arbitragem",
    category: "Conceitos básicos",
    title: "Qual a diferença entre mediação, conciliação e arbitragem?",
    readTime: "3 min de leitura",
    summary:
      "Um resumo direto para entender quem conduz a conversa e quem decide em cada método extrajudicial.",
    paragraphs: [
      "Na mediação (Lei nº 13.140/2015), o mediador facilita o diálogo para que as próprias partes construam a solução. É especialmente útil quando existe um vínculo que merece ser preservado, como condomínio, família, locação ou sociedade.",
      "Na conciliação, o foco costuma ser um acordo pontual e objetivo — por exemplo, a quitação de um débito ou o encerramento de uma prestação de serviço — podendo o conciliador sugerir caminhos de composição.",
      "Na arbitragem (Lei nº 9.307/1996), as partes concordam em submeter disputas sobre direitos patrimoniais disponíveis à decisão de um árbitro ou câmara. A decisão arbitral tem força prevista em lei e tramita com sigilo.",
    ],
  },
  {
    slug: "como-funciona-clausula-arbitral",
    category: "Contratos",
    title: "Como funciona a cláusula arbitral em contratos privados",
    readTime: "4 min de leitura",
    summary:
      "O que observar antes de incluir uma cláusula compromissória ou escalonada em locações, serviços e sociedades.",
    paragraphs: [
      "A cláusula compromissória é o trecho do contrato em que as partes definem, preventivamente, que eventuais controvérsias serão tratadas por uma câmara de mediação e arbitragem em vez de irem diretamente ao Judiciário.",
      "Uma prática comum é adotar a cláusula escalonada: primeiro tenta-se um acordo por mediação em prazo definido e, apenas se não houver consenso, inicia-se a arbitragem.",
      "Como cada contrato tem particularidades legais — especialmente em relações de consumo ou de adesão —, a redação final deve sempre ser revisada por um(a) advogado(a) antes da assinatura.",
    ],
  },
  {
    slug: "sigilo-e-lgpd-na-resolucao-de-conflitos",
    category: "LGPD e sigilo",
    title: "Por que não enviar CPF e documentos sensíveis no primeiro contato",
    readTime: "2 min de leitura",
    summary:
      "Boas práticas de privacidade para proteger informações comerciais e pessoais desde a pré-triagem.",
    paragraphs: [
      "Em disputas privadas, é comum que pessoas compartilhem contratos completos, comprovantes e prints logo na primeira mensagem. Isso aumenta o risco de exposição indevida de dados pessoais e informações estratégicas.",
      "Seguindo o princípio da minimização previsto na LGPD (Lei nº 13.709/2018), a etapa inicial pelo site solicita apenas nome, cidade, perfil e categoria da demanda.",
      "Documentos, detalhes do caso e propostas só devem ser tratados depois do agendamento e da formalização do atendimento reservado com a equipe da câmara.",
    ],
  },
];

export const REGULATION_DOCUMENTS = [
  {
    title: "Regulamento Interno de Mediação",
    status: "Aguardando envio oficial",
    description:
      "Regras de condução das sessões, confidencialidade, escolha de mediador e prazos de referência.",
  },
  {
    title: "Regulamento de Arbitragem",
    status: "Aguardando envio oficial",
    description:
      "Procedimento arbitral, nomeação de árbitros, comunicações formais e requisitos da sentença arbitral.",
  },
  {
    title: "Código de Ética de Mediadores e Árbitros",
    status: "Aguardando envio oficial",
    description:
      "Diretrizes de imparcialidade, independência, sigilo e impedimentos.",
  },
  {
    title: "Tabela Oficial de Custas e Honorários",
    status: "Aguardando envio oficial",
    description:
      "Valores de taxa de registro, administração e honorários aprovados pela direção da Camef Brasil.",
  },
] as const;

export interface FeeEstimateInput {
  caseValue: number;
  method: "mediacao" | "arbitragem";
}

export interface FeeEstimateResult {
  registrationFee: number;
  administrationFee: number;
  totalEstimated: number;
  tierLabel: string;
}

/**
 * Illustrative-only estimator used to demonstrate the Phase 2 fee simulator.
 * Values MUST be replaced with Camef Brasil's official approved fee schedule before production.
 */
export function estimateIllustrativeFees(input: FeeEstimateInput): FeeEstimateResult {
  const value = Math.max(0, Number.isFinite(input.caseValue) ? input.caseValue : 0);

  let tierLabel = "Até R$ 20.000";
  let baseReg = input.method === "arbitragem" ? 350 : 200;
  let rate = input.method === "arbitragem" ? 0.035 : 0.02;

  if (value > 100000) {
    tierLabel = "Acima de R$ 100.000";
    baseReg = input.method === "arbitragem" ? 900 : 450;
    rate = input.method === "arbitragem" ? 0.02 : 0.012;
  } else if (value > 20000) {
    tierLabel = "De R$ 20.001 a R$ 100.000";
    baseReg = input.method === "arbitragem" ? 600 : 300;
    rate = input.method === "arbitragem" ? 0.028 : 0.015;
  }

  const administrationFee = Math.round(Math.max(400, value * rate));
  return {
    registrationFee: baseReg,
    administrationFee,
    totalEstimated: baseReg + administrationFee,
    tierLabel,
  };
}

export type TriageStatus = "nova" | "agendada" | "em_andamento" | "encerrada";

export interface DemoTriageRecord {
  id: string;
  contactName: string;
  profile: string;
  category: string;
  city: string;
  method: "Mediação" | "Conciliação" | "Arbitragem";
  receivedAt: string;
  status: TriageStatus;
}

export const DEMO_TRIAGE_STATUS_META: Record<
  TriageStatus,
  { label: string; tone: "primary" | "warning" | "success" | "neutral" }
> = {
  nova: { label: "Nova", tone: "warning" },
  agendada: { label: "Agendada", tone: "primary" },
  em_andamento: { label: "Em andamento", tone: "success" },
  encerrada: { label: "Encerrada", tone: "neutral" },
};

/**
 * Fictional demonstration records (zero real personal data, CPF, or dispute details).
 */
export const INITIAL_DEMO_TRIAGES: ReadonlyArray<DemoTriageRecord> = [
  {
    id: "TR-104",
    contactName: "Contato Demo A",
    profile: "Síndico / imobiliária",
    category: "Questão condominial ou de locação",
    city: "Francisco Morato",
    method: "Mediação",
    receivedAt: "2026-12-26",
    status: "nova",
  },
  {
    id: "TR-103",
    contactName: "Contato Demo B",
    profile: "Empresa / comércio",
    category: "Demanda empresarial ou societária",
    city: "Franco da Rocha",
    method: "Arbitragem",
    receivedAt: "2026-12-24",
    status: "agendada",
  },
  {
    id: "TR-102",
    contactName: "Contato Demo C",
    profile: "Advogado(a) parceiro(a)",
    category: "Parceria institucional / advocacia",
    city: "Caieiras",
    method: "Mediação",
    receivedAt: "2026-12-22",
    status: "em_andamento",
  },
  {
    id: "TR-101",
    contactName: "Contato Demo D",
    profile: "Pessoa física",
    category: "Cobrança e acordo extrajudicial",
    city: "Mairiporã",
    method: "Conciliação",
    receivedAt: "2026-12-19",
    status: "encerrada",
  },
];

export function formatBRL(value: number): string {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
}
