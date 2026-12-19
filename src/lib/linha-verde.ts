/**
 * Dados da página /linha-verde. Tudo vem de página oficial da Prefeitura,
 * conferida em 18/12/2026 (fontes em docs/linha-verde). Telefone da Linha
 * Verde fica de fora: os que circulam são de 2011 e 2024.
 */
const PREFEITURA = "https://www.santamaria.rs.gov.br";
const DESCARTE_LEGAL = `${PREFEITURA}/descarte-legal`;

export const LINKS = {
  formulario: `${PREFEITURA}/usuario/servicos/863`,
  linhaVerde: `${DESCARTE_LEGAL}/linha-verde`,
  destinos: `${DESCARTE_LEGAL}/onde-destinar-bens-inserviveis-e-outros`,
  seletiva: `${DESCARTE_LEGAL}/coleta-seletiva`,
  descarteLegal: DESCARTE_LEGAL,
  mapaEcopontos: "https://www.google.com/maps/d/viewer?mid=12czLVgRGQYFx0360cZShLL6QSeLpCkQ",
  noticiaEcopontos: `${PREFEITURA}/smsp/noticias/30744-na-semana-do-meio-ambiente--prefeitura-lanca-projeto-de-ecopontos-para-descarte-residuos-eletronicos`,
  codigoDePosturas: `${PREFEITURA}/arquivos/baixar-arquivo/documentos/doc_20150515-1507.pdf`,
} as const;

/** Mapa oficial do programa Sustentar.E. Todos abrem de segunda a sexta. */
export const ECOPONTOS = [
  {
    regiao: "Região central e sul",
    pontos: [
      { nome: "Centro Desportivo Municipal (CDM)", endereco: "Rua Appel, 824", horario: "8h às 12h e 14h às 17h" },
      { nome: "Secretaria de Infraestrutura e Mobilidade", endereco: "Av. Medianeira, 179", horario: "7h30 às 12h e 13h às 16h30" },
      { nome: "Secretaria de Segurança e Ordem Pública", endereco: "Av. Hélvio Basso, 1281, Uglione", horario: "8h às 13h" },
      { nome: "Secretaria de Educação", endereco: "Alameda Buenos Aires, 128", horario: "7h30 às 12h e 13h às 16h30" },
      { nome: "Núcleo de Tecnologia Educacional", endereco: "Rua Manoel Ribas, 2038, 3º andar, Vila Belga", horario: "8h às 12h e 13h30 às 17h" },
      { nome: "EMEF Dom Luiz Victor Sartori", endereco: "Rua Tamanday, 325, Nonoai", horario: "7h45 às 11h45 e 13h30 às 17h30" },
      { nome: "EMEF Martinho Lutero", endereco: "Rua Elvídio de Azevedo, 565", horario: "7h45 às 11h45 e 13h30 às 17h30" },
      { nome: "EMEF Pedro Kunz", endereco: "Rua Augusto Kunz, 480, Vila Ipiranga", horario: "8h às 12h e 13h30 às 16h30" },
    ],
  },
  {
    regiao: "Camobi e região leste",
    pontos: [
      { nome: "EMEF Júlio do Canto", endereco: "Rua Bolívia, 119, Camobi", horario: "7h30 às 11h30 e 13h30 às 17h30" },
      { nome: "EMEF Antonio Gonçalves do Amaral", endereco: "Rua Esmeralda, 45, Parque Santa Lúcia, Camobi", horario: "7h40 às 11h40 e 13h15 às 17h15" },
      { nome: "EMEF Lourenço Dalla Corte", endereco: "Estrada Angela Berleze, s/n", horario: "7h45 às 17h30" },
    ],
  },
  {
    regiao: "Distritos",
    pontos: [
      { nome: "Subprefeitura de Arroio Grande", endereco: "Rua da Conceição, s/n", horario: "8h às 12h e 13h às 17h" },
      { nome: "Subprefeitura de Palma", endereco: "Av. Dezessete de Dezembro", horario: "7h15 às 12h" },
      { nome: "Subprefeitura de Santa Flora", endereco: "Estrada Januário Fernandes da Rocha, 9.600", horario: "8h às 12h e 13h30 às 16h" },
      { nome: "EMEF João Hundertmark", endereco: "Estrada Fiorino Stefanon, 1, Boca do Monte", horario: "8h às 12h e 13h às 17h" },
    ],
  },
];

export const TOTAL_ECOPONTOS = ECOPONTOS.reduce((soma, r) => soma + r.pontos.length, 0);

/** Roteiro porta a porta publicado pela Prefeitura, válido desde 08/05/2023. */
export const COLETA_SELETIVA = [
  { dia: "Segunda", diurna: "Tancredo Neves (área 1)", noturna: "Medianeira" },
  { dia: "Terça", diurna: "Camobi (área 1)", noturna: "Lourdes" },
  { dia: "Quarta", diurna: "Tancredo Neves (área 2) e Pinheiro Machado (área 2)", noturna: "Nonoai e Noal" },
  { dia: "Quinta", diurna: "Camobi (área 2)", noturna: "Dores" },
  { dia: "Sexta", diurna: "Pinheiro Machado (área 1)", noturna: "Patronato e Duque de Caxias" },
  { dia: "Sábado", diurna: "Camobi (área 3)", noturna: "Menino Jesus e Rosário" },
];

export const MODELO_DE_PEDIDO = `Peço o recolhimento de:
(exemplo: 1 sofá de 3 lugares e 1 colchão de casal)
Tamanho aproximado: 
Endereço: 
Ponto de referência: 
Meu nome: 
Meu telefone: `;

export const PERGUNTAS = [
  {
    pergunta: "Precisa pagar?",
    resposta:
      "O programa é gratuito, segundo o Diário de Santa Maria (abril de 2024). O site da Prefeitura não fala em cobrança.",
  },
  {
    pergunta: "Quanto tempo demora?",
    resposta: "A Prefeitura não informa o prazo. Tire uma foto da tela do pedido, para poder cobrar depois.",
  },
  {
    pergunta: "E se não aprovarem o meu pedido?",
    resposta:
      "Você pode doar, se ainda serve, ou chamar uma empresa da lista da Prefeitura. Pergunte o preço antes.",
  },
  {
    pergunta: "Tem telefone?",
    resposta: "O site da Prefeitura indica só o pedido pela internet. Cuidado com números antigos que circulam por aí.",
  },
];
