/*
  Emendas impositivas do mandato, por exercício do orçamento.

  Fonte: portal legislativo da Câmara de Santa Maria (Città), textos originais
  das emendas do vereador Givago Ribeiro ao PL 10.128/2025 (PLOA 2026),
  emendas modificativas de 30/11 e 01/12/2025 e requerimentos de remanejamento
  de 07/05/2026. Consulta em 15/12/2026.

  Regra: só entra aqui o que está no documento oficial. Situação de execução
  (pago, entregue) não aparece enquanto não houver comprovação.
*/

export type AreaEmenda =
  | "saude"
  | "esporte"
  | "cultura"
  | "educacao"
  | "assistencia"
  | "cidade"
  | "animal";

export interface Area {
  id: AreaEmenda;
  rotulo: string;
  /** Cor da área no gráfico e na etiqueta (paleta do site). */
  cor: string;
}

export const AREAS: Area[] = [
  { id: "saude", rotulo: "Saúde", cor: "#1e6626" },
  { id: "esporte", rotulo: "Esporte", cor: "#185d79" },
  { id: "cultura", rotulo: "Cultura e tradição", cor: "#9a6051" },
  { id: "educacao", rotulo: "Educação", cor: "#c28a0e" },
  { id: "assistencia", rotulo: "Assistência social", cor: "#003c6e" },
  { id: "cidade", rotulo: "Cidade limpa", cor: "#4f584f" },
  { id: "animal", rotulo: "Causa animal", cor: "#7a8f2a" },
];

export interface Emenda {
  numero: string;
  /** Exercício do orçamento em que o recurso é executado. */
  ano: number;
  area: AreaEmenda;
  /** Título curto, em linguagem simples. */
  titulo: string;
  /** Objeto como está no documento oficial, resumido sem mudar o sentido. */
  objeto: string;
  beneficiario: string;
  tipoBeneficiario: "entidade" | "prefeitura";
  valor: number;
  /** Id da proposição no portal da Câmara (texto original). */
  idPortal: number;
  /** Mudança registrada depois da apresentação. */
  nota?: string;
}

export const PORTAL_TEXTO = "https://cmsantamaria.cittatec.com.br/portal-legislativo/proposicoes/texto-original/";

export const EXERCICIOS = [
  { ano: 2026, situacao: "Orçamento em execução", lei: "PL 10.128/2025 (LOA 2026)" },
  { ano: 2027, situacao: "Em votação na Câmara", lei: "PL 10.389/2026 (PLOA 2027)" },
] as const;

export const EMENDAS: Emenda[] = [
  // Saúde
  {
    numero: "265/2025",
    ano: 2026,
    area: "saude",
    titulo: "Reforma da UBS Itararé",
    objeto:
      "Reforma da Unidade Básica de Saúde Itararé. A emenda nasceu para o aluguel do prédio da ESF Santos e foi remanejada depois de impedimento técnico apontado pela Secretaria de Saúde.",
    beneficiario: "Secretaria de Município da Saúde",
    tipoBeneficiario: "prefeitura",
    valor: 110000,
    idPortal: 190235,
    nota: "Remanejada em 07/05/2026 (requerimento 110/2026), de aluguel da ESF Santos para reforma da UBS Itararé.",
  },
  {
    numero: "260/2025",
    ano: 2026,
    area: "saude",
    titulo: "Equipamentos para o Pronto Atendimento Municipal",
    objeto:
      "Aquisição de autoclaves para a Central de Material e Esterilização, cardioversor e mobiliário para o atendimento à população.",
    beneficiario: "Secretaria de Município da Saúde, Pronto Atendimento Municipal",
    tipoBeneficiario: "prefeitura",
    valor: 101504.85,
    idPortal: 190229,
  },
  {
    numero: "251/2025",
    ano: 2026,
    area: "saude",
    titulo: "Obra do Centro de Reabilitação da APAE",
    objeto:
      "Construção de parte do térreo do Módulo 2 do Centro Especializado em Reabilitação Física, Intelectual, Auditiva e Visual (CER IV): material, mão de obra e engenheiro.",
    beneficiario: "APAE de Santa Maria",
    tipoBeneficiario: "entidade",
    valor: 100000,
    idPortal: 190218,
  },
  {
    numero: "257/2025",
    ano: 2026,
    area: "saude",
    titulo: "Instrumental para o bloco cirúrgico",
    objeto: "Aquisição de instrumental para o bloco cirúrgico do Hospital Casa de Saúde.",
    beneficiario: "Associação Franciscana de Assistência à Saúde, Hospital Casa de Saúde",
    tipoBeneficiario: "entidade",
    valor: 100000,
    idPortal: 190226,
  },
  {
    numero: "252/2025",
    ano: 2026,
    area: "saude",
    titulo: "Lavanderia e transporte para as idosas do Lar das Vovozinhas",
    objeto:
      "Centrífuga extratora para a lavanderia (R$ 56 mil) e transporte das idosas para consultas e exames (R$ 24 mil). O Lar acolhe cerca de 130 idosas.",
    beneficiario: "Associação Amparo Providência Lar das Vovozinhas",
    tipoBeneficiario: "entidade",
    valor: 80000,
    idPortal: 190219,
    nota: "Valores por item ajustados em 07/05/2026 (requerimento 111/2026), a pedido da instituição.",
  },

  // Esporte
  {
    numero: "255/2025",
    ano: 2026,
    area: "esporte",
    titulo: "Orientação: técnico e viagem ao Campeonato Brasileiro",
    objeto:
      "Ajuda de custo para o profissional de Educação Física responsável pelos projetos social e educacional e transporte da equipe para o XXVII Campeonato Brasileiro de Orientação.",
    beneficiario: "Clube de Orientação de Santa Maria",
    tipoBeneficiario: "entidade",
    valor: 50000,
    idPortal: 190224,
  },
  {
    numero: "378/2025",
    ano: 2026,
    area: "esporte",
    titulo: "Handebol feminino: quadra, professor e viagens",
    objeto:
      "Aluguel de quadra, pagamento de professor e transporte das atletas para os campeonatos de 2026.",
    beneficiario: "Associação Handebol Feminino de Santa Maria",
    tipoBeneficiario: "entidade",
    valor: 45000,
    idPortal: 190342,
  },
  {
    numero: "263/2025",
    ano: 2026,
    area: "esporte",
    titulo: "Kickboxing e jiu-jítsu para crianças e jovens",
    objeto:
      "Materiais esportivos, tatames, lona, protetores de treino, uniformes e ar-condicionado para as aulas.",
    beneficiario: "Associação Guerreiros de Cristo",
    tipoBeneficiario: "entidade",
    valor: 29000,
    idPortal: 190232,
    nota: "Mantida para a mesma entidade em 07/05/2026 (requerimento 107/2026), após a associação completar um ano de CNPJ.",
  },
  {
    numero: "243/2025",
    ano: 2026,
    area: "esporte",
    titulo: "Instrutor para o judô de rendimento",
    objeto:
      "Ajuda de custo do instrutor de judô, com aulas três vezes por semana. O projeto atende cerca de 150 atletas de graça.",
    beneficiario: "ONG Mutação",
    tipoBeneficiario: "entidade",
    valor: 25000,
    idPortal: 190211,
  },
  {
    numero: "256/2025",
    ano: 2026,
    area: "esporte",
    titulo: "Estádio para treinos e jogos do futebol americano",
    objeto: "Aluguel de estádio para treinos e jogos oficiais da equipe principal e da equipe de transição.",
    beneficiario: "Associação Santa Maria Soldiers",
    tipoBeneficiario: "entidade",
    valor: 25000,
    idPortal: 190225,
  },
  {
    numero: "267/2025",
    ano: 2026,
    area: "esporte",
    titulo: "Preparador físico para o futsal",
    objeto: "Pagamento do professor responsável pela preparação física da equipe.",
    beneficiario: "Associação Santamariense Olímpia Futsal",
    tipoBeneficiario: "entidade",
    valor: 25000,
    idPortal: 190237,
  },
  {
    numero: "266/2025",
    ano: 2026,
    area: "esporte",
    titulo: "Transporte e bolas para o handebol",
    objeto: "Contratação de transporte e compra de bolas para treinos e competições.",
    beneficiario: "Associação Santamariense de Handebol",
    tipoBeneficiario: "entidade",
    valor: 20000,
    idPortal: 190236,
  },
  {
    numero: "246/2025",
    ano: 2026,
    area: "esporte",
    titulo: "Câmbio: viagens dos atletas da terceira idade",
    objeto: "Deslocamento de atletas e equipe de apoio em torneios e serviços contábeis da associação.",
    beneficiario: "Associação Câmbio de Santa Maria",
    tipoBeneficiario: "entidade",
    valor: 15000,
    idPortal: 190213,
  },
  {
    numero: "261/2025",
    ano: 2026,
    area: "esporte",
    titulo: "Viagens do futsal de base do Dínamo",
    objeto:
      "Despesas com viagens da equipe para competições. O projeto atende crianças e adolescentes de 8 a 15 anos.",
    beneficiario: "Associação Desportiva Dínamo Santa Maria",
    tipoBeneficiario: "entidade",
    valor: 15000,
    idPortal: 190230,
  },
  {
    numero: "262/2025",
    ano: 2026,
    area: "esporte",
    titulo: "Voleibol representando Santa Maria",
    objeto: "Transporte, recursos humanos e materiais para as competições de voleibol.",
    beneficiario: "Associação Voleibol UFSM",
    tipoBeneficiario: "entidade",
    valor: 15000,
    idPortal: 190231,
    nota: "Mantida para a mesma entidade em 07/05/2026 (requerimento 108/2026), após a associação completar um ano de CNPJ.",
  },
  {
    numero: "253/2025",
    ano: 2026,
    area: "esporte",
    titulo: "Viagens do futsal universitário",
    objeto: "Custeio de viagens da equipe para competições estaduais.",
    beneficiario: "Associação Universitária de Futsal de Santa Maria",
    tipoBeneficiario: "entidade",
    valor: 5000,
    idPortal: 190222,
  },

  // Cultura e tradição
  {
    numero: "249/2025",
    ano: 2026,
    area: "cultura",
    titulo: "Estrutura e som para eventos tradicionalistas",
    objeto: "Locação de estrutura e sonorização para eventos tradicionalistas em 2026.",
    beneficiario: "Secretaria de Município da Cultura",
    tipoBeneficiario: "prefeitura",
    valor: 50000,
    idPortal: 190216,
  },
  {
    numero: "258/2025",
    ano: 2026,
    area: "cultura",
    titulo: "Som para o Entrevero Artístico",
    objeto: "Contratação de som para a realização do Entrevero Artístico.",
    beneficiario: "Centro de Pesquisas Folclóricas Piá do Sul",
    tipoBeneficiario: "entidade",
    valor: 30000,
    idPortal: 190227,
  },

  // Educação
  {
    numero: "254/2025",
    ano: 2026,
    area: "educacao",
    titulo: "Tablets e merenda na Escola Hylda Vasconcellos",
    objeto: "Compra de 10 tablets para atividades pedagógicas e complemento da merenda escolar.",
    beneficiario: "Secretaria de Município da Educação, Escola Hylda Vasconcellos",
    tipoBeneficiario: "prefeitura",
    valor: 35000,
    idPortal: 190223,
  },
  {
    numero: "259/2025",
    ano: 2026,
    area: "educacao",
    titulo: "Transporte para projeto educacional da EMEF Major Tancredo",
    objeto:
      "Transporte dos alunos que participam de projeto educacional na Escola Municipal Major Tancredo Penna de Moraes.",
    beneficiario: "Secretaria de Município da Educação, EMEF Major Tancredo Penna de Moraes",
    tipoBeneficiario: "prefeitura",
    valor: 20280,
    idPortal: 190228,
  },

  // Assistência social
  {
    numero: "248/2025",
    ano: 2026,
    area: "assistencia",
    titulo: "Atividade física e espaço para o grupo Tempo de Ouro",
    objeto:
      "Contratação de profissional de Educação Física e compra de mesas, cafeteiras e ventiladores para o espaço do grupo de terceira idade.",
    beneficiario: "Grupo de Terceira Idade Tempo de Ouro",
    tipoBeneficiario: "entidade",
    valor: 20000,
    idPortal: 190215,
  },
  {
    numero: "264/2025",
    ano: 2026,
    area: "assistencia",
    titulo: "Transporte e hospedagem da comunidade surda",
    objeto: "Transporte e hospedagem dos participantes em atividades, eventos e competições da associação.",
    beneficiario: "Associação dos Surdos de Santa Maria",
    tipoBeneficiario: "entidade",
    valor: 17390,
    idPortal: 190233,
  },
  {
    numero: "244/2025",
    ano: 2026,
    area: "assistencia",
    titulo: "Cestas básicas pelo Banco de Alimentos",
    objeto:
      "Compra de alimentos não perecíveis da cesta básica, repassados às famílias atendidas pelas organizações sociais parceiras.",
    beneficiario: "Banco de Alimentos de Santa Maria",
    tipoBeneficiario: "entidade",
    valor: 10000,
    idPortal: 190212,
  },

  // Cidade
  {
    numero: "250/2025",
    ano: 2026,
    area: "cidade",
    titulo: "Contêineres de lixo nos bairros",
    objeto: "Aquisição de contêineres de lixo para melhorar a coleta e o atendimento à população.",
    beneficiario: "Secretaria de Município de Serviços Públicos",
    tipoBeneficiario: "prefeitura",
    valor: 24834.85,
    idPortal: 190217,
  },

  // Causa animal
  {
    numero: "247/2025",
    ano: 2026,
    area: "animal",
    titulo: "Equipamento de ozonioterapia veterinária",
    objeto: "Aquisição de equipamento de ozônio veterinário para os atendimentos e tratamentos do instituto.",
    beneficiario: "Instituto Assistencial de Bem-Estar Animal (IABEA)",
    tipoBeneficiario: "entidade",
    valor: 15000,
    idPortal: 190214,
  },
];

export const formatarReais = (valor: number) =>
  valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export function resumoDoAno(ano: number) {
  const lista = EMENDAS.filter((e) => e.ano === ano);
  const total = lista.reduce((soma, e) => soma + e.valor, 0);
  const porArea = AREAS.map((area) => {
    const itens = lista.filter((e) => e.area === area.id);
    const valor = itens.reduce((soma, e) => soma + e.valor, 0);
    return { ...area, valor, quantidade: itens.length, parte: total ? valor / total : 0 };
  })
    .filter((a) => a.quantidade > 0)
    .sort((a, b) => b.valor - a.valor);
  const entidades = new Set(lista.filter((e) => e.tipoBeneficiario === "entidade").map((e) => e.beneficiario)).size;
  return { lista, total, porArea, entidades };
}
