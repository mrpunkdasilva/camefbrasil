export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://camefbrasil.com.br";

export const SITE_CONFIG = {
  brandName: "Camef Brasil",
  subtitle: "Câmara privada de resolução de conflitos",
  legalName: "CAMEF BRASIL - CAMARA DE MEDIACAO E ARBITRAGEM LTDA",
  cnpj: "61.866.327/0001-35",
  foundedDate: "22/07/2025",
  cnae: "6911-7/02 — Atividades auxiliares da justiça",
  address: {
    street: "Rua 21 de Março, 220",
    district: "Centro",
    city: "Francisco Morato",
    state: "SP",
    zipCode: "07901-040",
    full: "Rua 21 de Março, 220 — Centro, Francisco Morato - SP, CEP 07901-040",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Rua+21+de+Mar%C3%A7o+220+Francisco+Morato+SP+07901-040",
  },
  hours: "Segunda a sexta-feira, das 09h às 17h",
  phone: {
    display: "(11) 4934-0040",
    telHref: "tel:+551149340040",
  },
  whatsapp: {
    display: "(11) 99595-2815",
    e164: "5511995952815",
  },
  whatsappE164: process.env.NEXT_PUBLIC_WHATSAPP_E164?.replace(/\D/g, "") || "5511995952815",
  serviceArea: ["Francisco Morato", "Franco da Rocha", "Caieiras", "Mairiporã", "Grande São Paulo"],
} as const;

export const DEMAND_TYPES = [
  "Conflito cível ou contratual",
  "Questão condominial ou de locação",
  "Demanda empresarial ou societária",
  "Cobrança e acordo extrajudicial",
  "Parceria institucional / advocacia",
  "Outras dúvidas sobre mediação",
] as const;

export const PROFILE_TYPES = [
  "Pessoa física",
  "Empresa / comércio",
  "Síndico / imobiliária",
  "Advogado(a) parceiro(a)",
] as const;

export const RETURN_CHANNELS = [
  "WhatsApp (11) 99595-2815",
  "Ligação telefônica",
  "Atendimento presencial",
] as const;

export const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Pré-triagem inicial",
    description:
      "Você informa apenas seu nome, cidade e o tipo de demanda — sem expor CPF, documentos ou detalhes sigilosos do caso.",
  },
  {
    step: "02",
    title: "Orientação e agendamento",
    description:
      "Nossa equipe explica como a mediação ou arbitragem se aplica à situação, esclarece custos e agenda o primeiro atendimento.",
  },
  {
    step: "03",
    title: "Mediação ou arbitragem",
    description:
      "Condução imparcial em ambiente reservado, buscando acordo consensual (Lei 13.140/2015) ou solução arbitral (Lei 9.307/1996).",
  },
] as const;

export const PRACTICE_AREAS = [
  {
    title: "Cível e contratos",
    description:
      "Conflitos decorrentes de contratos particulares, prestação de serviços, obrigações civis e acordos consensuais.",
  },
  {
    title: "Condominial e locação",
    description:
      "Mediação entre moradores, síndicos, proprietários e inquilinos para reduzir desgaste e acelerar soluções.",
  },
  {
    title: "Empresarial e societário",
    description:
      "Disputas entre sócios, fornecedores e parceiros comerciais, preservando o sigilo e a continuidade do negócio.",
  },
  {
    title: "Acordos extrajudiciais",
    description:
      "Negociação assistida para composição de dívidas, prazos de pagamento e encerramento amigável de pendências.",
  },
  {
    title: "Parcerias profissionais",
    description:
      "Canal institucional para advogados, imobiliárias e administradoras encaminharem demandas com segurança formal.",
  },
  {
    title: "Orientação institucional",
    description:
      "Esclarecimento prévio sobre cláusula compromissória, etapas da câmara e documentos necessários no atendimento presencial.",
  },
] as const;

export const BENEFITS = [
  {
    title: "Sigilo e discrição",
    description:
      "Tratativas conduzidas em ambiente reservado, evitando exposição pública desnecessária das partes.",
  },
  {
    title: "Agilidade no diálogo",
    description:
      "Foco em construir soluções práticas com menos burocracia do que um processo longo.",
  },
  {
    title: "Imparcialidade técnica",
    description:
      "Condução neutra, orientada pelas Leis 13.140/2015 (Mediação) e 9.307/1996 (Arbitragem).",
  },
  {
    title: "Atendimento em Francisco Morato",
    description:
      "Estrutura local na região central para atender moradores, condomínios, empresas e advogados.",
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: "Preciso enviar CPF, documentos ou detalhes do caso pelo site?",
    answer:
      "Não. Em respeito à LGPD e ao sigilo das tratativas, nossa pré-triagem solicita apenas dados básicos de contato e a categoria da demanda. Documentos e relatos são tratados apenas em atendimento reservado.",
  },
  {
    question: "Qual é a diferença entre mediação e arbitragem?",
    answer:
      "Na mediação (Lei 13.140/2015), um terceiro imparcial facilita o diálogo para que as próprias partes construam o acordo. Na arbitragem (Lei 9.307/1996), as partes concordam em submeter conflitos de direitos patrimoniais disponíveis à decisão de um árbitro.",
  },
  {
    question: "É obrigatório ter advogado para procurar a câmara?",
    answer:
      "A orientação jurídica independente é sempre bem-vinda e recomendada em casos mais complexos. As partes podem comparecer acompanhadas de seus advogados para garantir total segurança na tomada de decisão.",
  },
  {
    question: "Quais cidades além de Francisco Morato podem ser atendidas?",
    answer:
      "A unidade está sediada no Centro de Francisco Morato - SP e atende também demandas de Franco da Rocha, Caieiras, Mairiporã e Grande São Paulo.",
  },
  {
    question: "Qual é o horário de atendimento e como confirmo a tabela de custas?",
    answer:
      "O atendimento ocorre de segunda a sexta-feira, das 09h às 17h, na Rua 21 de Março, 220 — Centro, Francisco Morato. Chame no WhatsApp (11) 99595-2815 ou ligue para (11) 4934-0040 para confirmar disponibilidade e custas.",
  },
] as const;

export type DisputeMethodKey = "mediacao" | "conciliacao" | "arbitragem";

export interface DisputeMethodInfo {
  key: DisputeMethodKey;
  title: string;
  lawRef: string;
  summary: string;
  whenToUse: string;
  demandTypeHint: (typeof DEMAND_TYPES)[number];
}

export const DISPUTE_METHODS: Record<DisputeMethodKey, DisputeMethodInfo> = {
  mediacao: {
    key: "mediacao",
    title: "Mediação",
    lawRef: "Lei 13.140/2015",
    summary:
      "Um terceiro imparcial facilita o diálogo para que as próprias partes construam um acordo equilibrado e preservem a relação.",
    whenToUse:
      "Indicada quando há vínculo contínuo (condomínio, sociedade, família, locação ou parceria comercial) e abertura para conversar.",
    demandTypeHint: "Questão condominial ou de locação",
  },
  conciliacao: {
    key: "conciliacao",
    title: "Conciliação",
    lawRef: "Lei 13.140/2015 · CPC",
    summary:
      "Tratativa mais objetiva e direcionada a fechar um acordo pontual, podendo o conciliador sugerir caminhos de composição.",
    whenToUse:
      "Indicada para conflitos sem relação duradoura, como cobrança, prestação de serviços ou renegociação de valores.",
    demandTypeHint: "Cobrança e acordo extrajudicial",
  },
  arbitragem: {
    key: "arbitragem",
    title: "Arbitragem",
    lawRef: "Lei 9.307/1996",
    summary:
      "As partes escolhem um árbitro ou câmara para decidir a controvérsia sobre direitos patrimoniais disponíveis, com sigilo e força de título executivo judicial.",
    whenToUse:
      "Indicada quando há cláusula arbitral no contrato ou acordo mútuo para submeter a decisão à câmara, especialmente em contratos empresariais.",
    demandTypeHint: "Demanda empresarial ou societária",
  },
};

export interface MethodQuizAnswers {
  hasArbitralClause: "sim" | "nao";
  ongoingRelationship: "sim" | "nao";
  wantsBindingDecision: "sim" | "nao";
}

/**
 * Pure helper that suggests the dispute resolution method most aligned
 * with the visitor's scenario. Informational only; never replaces legal counsel.
 */
export function recommendDisputeMethod(answers: MethodQuizAnswers): DisputeMethodInfo {
  if (answers.hasArbitralClause === "sim" || answers.wantsBindingDecision === "sim") {
    return DISPUTE_METHODS.arbitragem;
  }
  if (answers.ongoingRelationship === "sim") {
    return DISPUTE_METHODS.mediacao;
  }
  return DISPUTE_METHODS.conciliacao;
}

export const ARBITRAL_CLAUSES = {
  escalonada: {
    key: "escalonada",
    label: "Cláusula escalonada (Mediação + Arbitragem)",
    description:
      "Prioriza uma tentativa prévia de acordo por mediação antes de instaurar a arbitragem.",
    text:
      "\"As partes convencionam que qualquer controvérsia decorrente deste contrato será submetida, inicialmente, à tentativa de mediação perante a Camef Brasil — Câmara de Mediação e Arbitragem (CNPJ 61.866.327/0001-35), em Francisco Morato - SP, nos termos da Lei nº 13.140/2015. Não havendo acordo no prazo estabelecido no regulamento da câmara, a questão será resolvida definitivamente por arbitragem, nos termos da Lei nº 9.307/1996, sendo o idioma português e a sede na Comarca de Francisco Morato - SP.\"",
  },
  simples: {
    key: "simples",
    label: "Cláusula arbitral simples",
    description:
      "Direciona eventuais litígios patrimoniais disponíveis diretamente à arbitragem.",
    text:
      "\"Qualquer litígio, controvérsia ou divergência oriunda deste contrato ou a ele relacionada será resolvido definitivamente por arbitragem, administrada pela Camef Brasil — Câmara de Mediação e Arbitragem (CNPJ 61.866.327/0001-35), em conformidade com o seu regulamento e com a Lei nº 9.307/1996. A arbitragem terá sede em Francisco Morato - SP e será conduzida em língua portuguesa.\"",
  },
} as const;

export const COMPARISON_ROWS = [
  {
    criterion: "Publicidade / Sigilo",
    chamber: "Tratativas conduzidas de forma reservada, preservando imagem e dados comerciais.",
    judicial: "Em regra, os atos processuais são públicos, salvo segredo de justiça.",
  },
  {
    criterion: "Participação das partes",
    chamber: "Na mediação e conciliação, as próprias partes constroem o acordo com apoio neutro.",
    judicial: "A solução costuma ser imposta por decisão judicial ao final da tramitação.",
  },
  {
    criterion: "Previsão legal",
    chamber: "Leis nº 13.140/2015 (Mediação) e nº 9.307/1996 (Arbitragem).",
    judicial: "Código de Processo Civil e organização do Poder Judiciário.",
  },
  {
    criterion: "Ritmo e agenda",
    chamber: "Agendamento direto com a câmara e flexibilidade para sessões presenciais ou alinhadas.",
    judicial: "Sujeito à pauta e ao volume de processos de cada vara ou comarca.",
  },
  {
    criterion: "Validade formal",
    chamber: "Acordos e sentenças arbitrais possuem força prevista em lei (direitos disponíveis).",
    judicial: "Sentença judicial proferida por magistrado estatal.",
  },
] as const;

export const PRIVACY_CHECKLIST = {
  doBring: [
    "Seu nome e um canal seguro de retorno (WhatsApp ou telefone)",
    "A categoria geral da demanda (ex.: contrato, locação, condomínio)",
    "A cidade ou comarca relacionada ao caso",
    "Preferência de atendimento (presencial ou orientação inicial remota)",
  ],
  doNotSend: [
    "CPF, RG ou documentos pessoais neste formulário público",
    "Contratos completos, comprovantes bancários ou provas",
    "Áudios, prints ou relatos detalhados de conflitos em andamento",
    "Dados de terceiros ou de menores de idade",
  ],
} as const;

export interface TriageSummaryInput {
  name: string;
  city: string;
  profile: string;
  demandType: string;
  returnChannel: string;
  suggestedMethod?: string;
}

/**
 * Builds an LGPD-safe summary message without collecting CPF, RG, documents,
 * or confidential dispute descriptions on the public website.
 */
export function buildTriageSummary(input: TriageSummaryInput): string {
  const lines = [
    "Olá, Camef Brasil! Gostaria de agendar uma orientação inicial.",
    `Nome: ${input.name.trim()}`,
    `Cidade/Bairro: ${input.city.trim() || "Não informado"}`,
    `Perfil: ${input.profile}`,
    `Tipo de demanda: ${input.demandType}`,
  ];

  if (input.suggestedMethod?.trim()) {
    lines.push(`Caminho sugerido na triagem: ${input.suggestedMethod.trim()}`);
  }

  lines.push(
    `Canal preferido: ${input.returnChannel}`,
    "Observação: sem envio de dados sensíveis ou relato detalhado pelo site (LGPD)."
  );

  return lines.join("\n");
}

export function buildWhatsAppUrl(message: string, e164 = SITE_CONFIG.whatsappE164): string | null {
  const digits = e164.replace(/\D/g, "");
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
