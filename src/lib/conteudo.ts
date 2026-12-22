/**
 * Conteúdo fixo do site.
 *
 * Centralizado aqui para que ajustes de texto não exijam mexer em componente.
 * As notícias e os vídeos vêm de fora (WordPress e YouTube) — ver lib/wordpress.ts.
 */

export const MANDATO = {
  nome: "Givago Ribeiro",
  cargo: "Vereador de Santa Maria",
  slogan: "Gestão com Raiz, Disciplina e Resultado",
  descricao:
    "Gestão com Raiz, Disciplina e Resultado. Comprometido com o desenvolvimento sustentável e a qualidade de vida dos santamarienses.",
  gabinete: "Gabinete 04",
  endereco: {
    local: "Câmara Municipal de Vereadores",
    rua: "Rua Vale Machado, nº 1415",
    bairro: "Centro - Santa Maria/RS",
    cep: "CEP 97010-530",
  },
  telefone: "(55) 3220-7220",
  email: "givagoribeirobr@gmail.com",
  atendimento: ["Segunda a quinta-feira", "08h às 12h e 13h30 às 17h30", "Sexta-feira: 07h30 às 13h30"],
  redes: {
    instagram: "https://www.instagram.com/givagoribeirobr",
    facebook: "https://www.facebook.com/givagokayak",
    youtube: "https://www.youtube.com/@givagoribeirobr",
    blog: "https://givagoribeirobr.wordpress.com",
  },
} as const;

export const NAVEGACAO = [
  { rotulo: "Início", href: "/#inicio" },
  { rotulo: "Leis", href: "/#leis" },
  { rotulo: "Pilares", href: "/#pilares" },
  { rotulo: "Trajetória", href: "/#apresentacao" },
  { rotulo: "Emendas", href: "/emendas" },
  { rotulo: "Linha Verde", href: "/linha-verde" },
  { rotulo: "Notícias", href: "/noticias" },
  { rotulo: "YouTube", href: "/#youtube" },
  { rotulo: "Contato", href: "/#contato" },
] as const;

export const DESTAQUES = [
  {
    id: "proximidade-bairros",
    icone: "MapPin",
    titulo: "Proximidade com os Bairros",
    descricao: "Presença ativa no Campestre e em toda Santa Maria.",
    cor: "text-primary",
    bgCor: "bg-primary/10",
  },
  {
    id: "gestao-disciplina",
    icone: "Target",
    titulo: "Gestão com Disciplina",
    descricao: "Planejamento, metas e prestação de contas.",
    cor: "text-secondary",
    bgCor: "bg-secondary/10",
  },
  {
    id: "desenvolvimento-sustentavel",
    icone: "Leaf",
    titulo: "Desenvolvimento Sustentável",
    descricao: "Economia, natureza e gente no centro das decisões.",
    cor: "text-primary",
    bgCor: "bg-primary/10",
  },
  {
    id: "esporte-transforma",
    icone: "Trophy",
    titulo: "Esporte que Transforma",
    descricao: "Da escola ao alto rendimento, educação e cidadania.",
    cor: "text-secondary",
    bgCor: "bg-secondary/10",
  },
] as const;

export interface Frente {
  titulo: string;
  descricao: string;
}

export interface Pilar {
  id: string;
  numero: number;
  slug: string;
  icone: string;
  titulo: string;
  /**
   * Título do card na página inicial: problema da cidade + frente de trabalho,
   * a pedido do Givago. É plataforma, não entrega, então nunca "criamos".
   * A página do pilar mantém o titulo completo.
   */
  chamada: string;
  tituloCurto: string;
  descricao: string;
  subtitulo: string;
  sobre: string[];
  frentes: Frente[];
  imagem: string;
  imagemAlt: string;
  cor: string;
  bgCor: string;
}

export const PILARES: Pilar[] = [
  {
    id: "desenvolvimento-sustentavel-e-inovacao",
    numero: 1,
    slug: "pilar-1",
    icone: "Leaf",
    titulo: "Desenvolvimento Sustentável e Inovação",
    chamada: "Emprego sem destruir a natureza: desenvolvimento sustentável e inovação",
    tituloCurto: "Desenvolvimento Sustentável",
    descricao:
      "Transformar a vocação natural de Santa Maria em desenvolvimento econômico, com inovação, empreendedorismo e proteção ambiental.",
    subtitulo:
      "Transformar a vocação natural de Santa Maria em desenvolvimento econômico",
    sobre: [
      "Santa Maria possui um enorme potencial para se tornar referência em desenvolvimento sustentável no Rio Grande do Sul. Com sua localização estratégica, universidades de excelência e qualidade de vida, a cidade pode atrair investimentos verdes e formar uma nova geração de empreendedores conscientes.",
      "Este pilar representa o compromisso com um crescimento econômico que respeite o meio ambiente e beneficie toda a comunidade, garantindo um futuro próspero para as próximas gerações.",
    ],
    frentes: [
      {
        titulo: "Distritos de inovação verde e apoio a startups locais",
        descricao:
          "Fomentar a criação de ambientes propícios para o desenvolvimento de negócios inovadores que valorizem a sustentabilidade ambiental e gerem emprego e renda para os santamarienses.",
      },
      {
        titulo: "Infraestrutura sustentável (mobilidade ativa, energia limpa)",
        descricao:
          "Promover investimentos em ciclovias, calçadas acessíveis e soluções de energia renovável para tornar Santa Maria uma cidade mais sustentável e eficiente.",
      },
      {
        titulo: "Regularização e proteção de áreas sensíveis",
        descricao:
          "Garantir a preservação de áreas ambientalmente frágeis, como nascentes e mata ciliar, por meio de políticas públicas de regularização fundiária e fiscalização.",
      },
      {
        titulo: "Parcerias com universidades para P&D aplicado",
        descricao:
          "Fortalecer a conexão entre o poder público e as instituições de ensino superior para desenvolver pesquisas aplicadas que beneficiem a comunidade.",
      },
    ],
    imagem: "/images/pilar-sustentabilidade.webp",
    imagemAlt:
      "Givago Ribeiro em área verde de Santa Maria, evidenciando compromisso com desenvolvimento sustentável.",
    cor: "text-primary",
    bgCor: "bg-primary/10",
  },
  {
    id: "esporte-como-ferramenta-de-educacao",
    numero: 2,
    slug: "pilar-2",
    icone: "Trophy",
    titulo: "Esporte como Ferramenta de Educação",
    chamada: "Criança no esporte, criança na escola: esporte como ferramenta de educação",
    tituloCurto: "Esporte como Educação",
    descricao:
      "O esporte como caminho para a formação cidadã, melhoria do desempenho escolar e inclusão social.",
    subtitulo:
      "O esporte como caminho para a formação cidadã e inclusão social",
    sobre: [
      "Givago Ribeiro é atleta de canoagem e educador esportivo, e sabe em primeira mão como o esporte pode transformar vidas. A prática esportiva ensina disciplina, trabalho em equipe, resiliência e respeito, valores essenciais para a formação de cidadãos conscientes.",
      "Este pilar busca democratizar o acesso ao esporte de qualidade para todas as crianças e jovens de Santa Maria, independente de sua condição socioeconômica, utilizando o esporte como ferramenta de inclusão e desenvolvimento social.",
    ],
    frentes: [
      {
        titulo: "Núcleos esportivos em escolas e bairros",
        descricao:
          "Expandir a oferta de atividades esportivas para crianças e jovens em todas as regiões da cidade, garantindo acesso democrático à prática esportiva.",
      },
      {
        titulo: "Calendário anual de festivais e ligas escolares",
        descricao:
          "Organizar competições regulares que incentivem a participação dos estudantes e fortaleçam o espírito esportivo nas escolas municipais e estaduais.",
      },
      {
        titulo: "Bolsa-atleta municipal e apoio psicopedagógico",
        descricao:
          "Criar programas de apoio financeiro e educacional para jovens talentos esportivos, garantindo que possam conciliar treino e estudos.",
      },
      {
        titulo: "Integração esporte-saúde-assistência social",
        descricao:
          "Articular políticas públicas que utilizem o esporte como ferramenta de promoção da saúde e inclusão social para famílias em vulnerabilidade.",
      },
    ],
    imagem: "/images/pilar-esporte.webp",
    imagemAlt: "Givago orientando jovens em atividade esportiva escolar.",
    cor: "text-secondary",
    bgCor: "bg-secondary/10",
  },
  {
    id: "identidade-local-cultura-e-economia-criativa",
    numero: 3,
    slug: "pilar-3",
    icone: "Palette",
    titulo: "Valorização da Identidade Local, Cultura e Economia Criativa",
    chamada: "Para o talento local virar renda: cultura e economia criativa",
    tituloCurto: "Cultura e Economia Criativa",
    descricao:
      "Fortalecer a cultura, a memória e as expressões criativas de Santa Maria, ativando a economia por meio de turismo e festivais.",
    subtitulo:
      "Valorização da identidade local, cultura e economia criativa",
    sobre: [
      "Santa Maria é uma cidade rica em história, tradições e manifestações culturais. Do Campestre ao Centro, cada bairro guarda histórias e talentos que merecem ser valorizados e potencializados como motores de desenvolvimento econômico.",
      "Este pilar reconhece a economia criativa como estratégia de desenvolvimento, conectando cultura, turismo e geração de renda para construir uma cidade que valoriza suas raízes enquanto projeta o futuro.",
    ],
    frentes: [
      {
        titulo: "Roteiros de turismo de experiência nos bairros",
        descricao:
          "Desenvolver roteiros turísticos que valorizem a história, gastronomia e tradições dos bairros de Santa Maria, atraindo visitantes e movimentando a economia local.",
      },
      {
        titulo: "Programas de apoio a artistas e empreendedores criativos",
        descricao:
          "Criar políticas de fomento à economia criativa, incluindo editais, espaços de trabalho compartilhado e capacitação profissional para artistas e artesãos.",
      },
      {
        titulo: "Revitalização de espaços culturais e memória comunitária",
        descricao:
          "Recuperar e valorizar espaços históricos e culturais da cidade, preservando a memória coletiva e criando locais de convívio e manifestação artística.",
      },
      {
        titulo: "Eventos que conectem cultura, gastronomia e economia local",
        descricao:
          "Apoiar a realização de festivais e eventos que divulguem a produção cultural e gastronômica de Santa Maria, gerando renda para produtores locais.",
      },
    ],
    imagem: "/images/pilar-cultura.webp",
    imagemAlt: "Feira cultural em Santa Maria com artesãos e famílias.",
    cor: "text-terracotta",
    bgCor: "bg-terracotta/10",
  },
  {
    id: "qualidade-de-vida-e-cuidado-nos-bairros",
    numero: 4,
    slug: "pilar-4",
    icone: "Heart",
    titulo: "Qualidade de Vida e Cuidado nos Bairros",
    chamada: "Nenhum bairro esquecido: qualidade de vida e cuidado nos bairros",
    tituloCurto: "Qualidade de Vida nos Bairros",
    descricao:
      "Cuidar do que importa no dia a dia: saúde perto de casa, educação acolhedora, ruas seguras e praças vivas.",
    subtitulo:
      "Cuidar do que importa no dia a dia das famílias santamarienses",
    sobre: [
      "A qualidade de vida de uma cidade se mede pelo cuidado com o dia a dia das pessoas. Ruas bem cuidadas, saúde acessível, educação de qualidade e espaços de lazer são direitos fundamentais de todos os cidadãos.",
      "Este pilar representa o compromisso com o atendimento das necessidades básicas de cada bairro, garantindo que todas as regiões de Santa Maria recebam atenção equivalente do poder público, com foco na saúde, segurança e bem-estar das famílias.",
    ],
    frentes: [
      {
        titulo: "Mutirões de zeladoria, iluminação e pavimentação",
        descricao:
          "Realizar ações integradas de manutenção urbana nos bairros, garantindo ruas iluminadas, calçadas seguras e infraestrutura bem conservada.",
      },
      {
        titulo: "Saúde da família, teleatendimento e prevenção",
        descricao:
          "Fortalecer a atenção primária à saúde, expandindo o acesso a consultas médicas, exames preventivos e atendimento remoto para moradores de todas as regiões.",
      },
      {
        titulo: "Parques de bairro e academias ao ar livre",
        descricao:
          "Criar espaços de lazer e prática esportiva em cada região da cidade, promovendo qualidade de vida e convivência comunitária.",
      },
      {
        titulo: "Segurança comunitária integrada",
        descricao:
          "Articular ações de segurança pública com a participação da comunidade, fortalecendo vínculos entre moradores, guarda municipal e polícia.",
      },
    ],
    imagem: "/images/pilar-bairros.webp",
    imagemAlt: "Givago em diálogo com moradores em rua de bairro de Santa Maria.",
    cor: "text-primary",
    bgCor: "bg-primary/10",
  },
];

export type StatusProjeto = "concluido" | "tramitando" | "parado" | "rejeitado";

export interface ProjetoDeLei {
  /** Nome técnico do projeto. Também vai no e-mail de "acompanhar projeto". */
  titulo: string;
  /**
   * Título exibido no card: a dor das pessoas ligada à solução, a pedido do
   * Givago. Sem chamada, o card mostra o nome técnico.
   */
  chamada?: string;
  numero: string;
  situacao: string;
}

/**
 * Números reais da produção do Givago na Câmara, de 2021 até hoje. As listas
 * abaixo são só os destaques, por isso a contagem não sai delas.
 *
 * Conferido projeto a projeto no portal da Câmara em 2026-09-13 e revisto
 * pelo inventário do acervo legislativo de 2026-12-08. Leis: as 14 anteriores
 * mais a Lei 7.241/2026 (Zeladoria), a Lei 7.254/2026 (Educação Física
 * Escolar) e a Lei Complementar 197/2026 (PLC 10/2025, autoria confirmada na
 * sessão de 11/12/2025). Fica fora da conta a Lei 6.983/2025 (táxis), porque
 * o projeto é do Executivo e o Givago assina só o substitutivo.
 * Em tramitação: Praça Amor Por Santa Maria, Código de Posturas (PLC 5),
 * Bambu, Parajesma e Santa Summit (os dois aguardando o Executivo). O PROESP
 * (PL 10.163) saiu em 2026-12-22: a Câmara mostra o processo encerrado, sem
 * votação.
 * Ao mudar status de projeto, atualizar aqui.
 */
export const PRODUCAO_LEGISLATIVA = {
  desde: 2021,
  leis: 17,
  emTramitacao: 5,
} as const;

/**
 * As 17 leis, da mais nova para a mais antiga, com a data de assinatura.
 * Fonte: fichas feitas a partir dos PDFs oficiais (2026-12-22). A Lei
 * 6.983/2025 (táxis) fica fora pelo motivo explicado acima.
 */
export const TODAS_AS_LEIS: { numero: string; data: string; nome: string }[] = [
  { numero: "7.254/2026", data: "19/11/2026", nome: "Valorização da Educação Física Escolar" },
  { numero: "7.241/2026", data: "06/11/2026", nome: "Zeladoria Comunitária" },
  { numero: "7.171/2026", data: "24/06/2026", nome: "Mapa de Risco Ambiental Urbano" },
  { numero: "7.141/2026", data: "11/05/2026", nome: "Distrito Verde" },
  { numero: "7.130/2026", data: "13/04/2026", nome: "Jogo do Câmbio, esporte de valor social para a pessoa idosa" },
  { numero: "Complementar 197/2026", data: "05/01/2026", nome: "Contrapartidas de obras no Plano Diretor" },
  { numero: "7.030/2025", data: "21/08/2025", nome: "Lei das Contrapartidas" },
  { numero: "6.923/2024", data: "22/07/2024", nome: "Atualização da lei das Cidades Educadoras" },
  { numero: "6.879/2024", data: "26/03/2024", nome: "Cidade do Xis e Festival do Xis" },
  { numero: "6.854/2023", data: "13/12/2023", nome: "Dia Municipal do Esporte Olímpico" },
  { numero: "6.853/2023", data: "13/12/2023", nome: "Rua Mário de Paula" },
  { numero: "6.837/2023", data: "27/11/2023", nome: "Festival Débora Rosa" },
  { numero: "6.792/2023", data: "31/08/2023", nome: "Corrida do Fogo" },
  { numero: "6.790/2023", data: "31/08/2023", nome: "Cidades Educadoras" },
  { numero: "6.643/2022", data: "27/06/2022", nome: "Jogos Escolares de Santa Maria (JESMA)" },
  { numero: "6.612/2022", data: "28/03/2022", nome: "Dia da Vacina" },
  { numero: "6.543/2021", data: "26/05/2021", nome: "Vacinação de profissionais da educação federal" },
];

/** Página de cada projeto no sistema da Câmara, com o texto e a tramitação. */
export const FICHA_CAMARA = {
  mapaDeRisco: "https://cmsantamaria.cittatec.com.br/portal-legislativo/proposicoes/detalhe/195652",
  cidadeDoXis: "https://cmsantamaria.cittatec.com.br/portal-legislativo/proposicoes/detalhe/150031",
} as const;

export const PROJETOS_CONCLUIDOS: ProjetoDeLei[] = [
  {
    titulo: "Zeladoria Comunitária",
    chamada: "Bairro cuidado por quem vive nele: a Zeladoria Comunitária virou lei",
    numero: "PL nº 10290/2026 → Lei nº 7241/2026",
    situacao:
      "Autoriza o programa Nosso Lar, Nossa Cidade, para associações de moradores e empresas ajudarem a cuidar de praças e espaços públicos. A implantação depende da Prefeitura.",
  },
  {
    titulo: "Educação Física Escolar",
    chamada: "Educação Física de qualidade nas escolas: a valorização virou lei",
    numero: "PL nº 10328/2026 → Lei nº 7254/2026",
    situacao:
      "Cria a Política Municipal de Valorização da Educação Física Escolar, com diretrizes para qualificar a oferta na Rede Municipal de Ensino.",
  },
  {
    titulo: "Distrito Verde",
    chamada: "Crescer sem destruir: criamos o Distrito Verde",
    numero: "PL nº 10216/2026 → Lei nº 7141/2026",
    situacao:
      "Institui o Polo de Preservação Ambiental e Desenvolvimento Sustentável, sancionado em 2026.",
  },
];

export const PROJETOS_EM_TRAMITE: ProjetoDeLei[] = [
  {
    titulo: "Parajesma",
    chamada: "Esporte escolar para todos: propomos os Jogos Paradesportivos em lei",
    numero: "PL nº 10357/2026",
    situacao:
      "Aprovado pela Câmara em 1º de dezembro e enviado à Prefeitura, que decide pela sanção.",
  },
  {
    titulo: "Código de Posturas",
    chamada: "Lixo jogado em terreno baldio: propomos a fiscalização feita junto com a comunidade",
    numero: "PLC nº 5/2026",
    situacao:
      "Em fase de elaboração de Relatório Final pela Comissão Especial (atualmente sob relatoria do Ver. Guilherme Badke).",
  },
];

/**
 * Perfil oficial do vereador no CITTA, o sistema legislativo da Câmara de
 * Santa Maria. É a fonte primária: quem quiser conferir a tramitação sem
 * depender do que este site diz, consulta direto na origem.
 */
export const PERFIL_CITTA =
  "https://cmsantamaria.cittatec.com.br/portal-legislativo/vereadores/pessoas/233?legislatura=23";

export const BAIRROS = [
  "Campestre",
  "Centro",
  "Itararé",
  "Noal",
  "Patronato",
  "Passo d'Areia",
  "Bom Pastor",
  "Diácimo",
  "Juscelino Kubitschek",
  "Urlândia",
  "Outro",
] as const;

export const ASSUNTOS = [
  "Sugestão",
  "Demanda do Bairro",
  "Convite",
  "Parceria",
  "Imprensa",
  "Outros",
] as const;

export const TRAJETORIA = {
  formacao: [
    "Bacharel em Educação Física (FAMES)",
    "Pós-graduando em Gestão de Projetos e Programas Sociais (Universidade Estácio)",
  ],
  gestao: [
    "Secretário Adjunto de Esportes (2016)",
    "Superintendente de Esportes (2017-2020)",
    "Políticas de desenvolvimento humano e inclusão social",
  ],
  legislativa: [
    "Vereador de Santa Maria",
    "Líder do Governo na Câmara (2024 e 2025)",
    "Presidente da Câmara de Vereadores (2023)",
  ],
} as const;

/**
 * Entregas que se revezam no hero, depois da tela principal.
 *
 * Título no formato que o Givago pediu: a dor das pessoas, dois pontos, a
 * solução do mandato. A primeira parte sai em amarelo. O título fala da
 * cidade inteira (Santa Maria), não do bairro: o bairro fica no texto de
 * apoio, que é onde está o fato.
 *
 * Obra executada pela Prefeitura aparece com a Prefeitura como fonte e sem
 * valores: o mandato articulou a demanda, não executou a obra.
 *
 * `foto` usa classes literais de object-position porque o Tailwind só gera
 * classe que encontra escrita no código.
 *
 * Enquadramento: rosto no terço de cima, acima do título. No celular a foto
 * preenche pela altura e não sobra nada para subir, então usa-se scale com
 * origem na base (a foto cresce para cima, sem abrir vão). No desktop, onde
 * sobra altura, basta object-position.
 *
 * Fotos em pé (Rua Garibaldi, JESMA) usam posição em calc no desktop: a sobra
 * vertical muda com a proporção da tela, e um Y em % que acerta em 1440px
 * joga o rosto para o meio em 1024px ou para trás do menu em 1728px. Como a
 * foto preenche pela largura, a altura dela é proporcional a vw; "Xvh - Yvw"
 * crava o rosto a X% da altura da tela em qualquer largura. Y = posição do
 * rosto na foto × proporção (Rua: 45% × 4/3 = 60vw).
 * Testado em 375, 1024, 1440 e 1728px (2026-09-25).
 */
export interface EntregaHero {
  id: string;
  rotulo: string;
  dor: string;
  solucao: string;
  texto: string;
  fonte: string;
  imagem: string;
  alt: string;
  foto: string;
  /** Imagem gerada por IA, sem foto real do projeto: o slide mostra o selo. */
  ilustrativa?: boolean;
}

export const ENTREGAS_HERO: EntregaHero[] = [
  {
    id: "zeladoria",
    rotulo: "Zeladoria Comunitária",
    dor: "Bairro bem cuidado:",
    solucao: "a Zeladoria Comunitária virou lei",
    // Lei 7.241/2026, do PL 10.290/2026 do Givago. A lei autoriza o Executivo
    // a instituir o programa; não dizer que o programa já funciona.
    texto:
      "A Lei 7.241/2026, de projeto do Givago, autoriza o programa Nosso Lar, Nossa Cidade, para associações de moradores e empresas ajudarem a cuidar das praças e dos espaços públicos.",
    fonte: "Lei Municipal nº 7.241/2026",
    imagem: "/images/entregas/zeladoria-praca.webp",
    alt: "Ilustração de vizinhos cuidando de uma praça de bairro: plantando flores, pintando um banco e recolhendo folhas",
    // Imagem gerada no ChatGPT em 15/12/2026 a pedido do Matheus (exceção à
    // regra de foto real); o selo "Imagem ilustrativa" é obrigatório.
    ilustrativa: true,
    foto: "object-cover object-[45%_60%]",
  },
  {
    id: "estrada-do-perau",
    rotulo: "Estrada do Perau",
    dor: "Segurança na serra:",
    solucao: "Estrada do Perau reaberta",
    // Obra e liberação são da Prefeitura (arte oficial de 22/11/2026). Do
    // mandato é o acompanhamento e a cobrança de pista e iluminação (23/11).
    texto:
      "Depois da obra de contenção, a estrada voltou a receber veículos em 23 de novembro. O mandato acompanhou a obra e segue cobrando a recuperação da pista e a iluminação.",
    fonte: "Obra da Prefeitura de Santa Maria",
    imagem: "/images/entregas/estrada-do-perau.webp",
    alt: "Vista de drone da obra de contenção na Estrada do Perau, com operários na pista",
    foto: "object-cover object-[50%_60%]",
  },
  {
    id: "rua-garibaldi",
    rotulo: "Rua Garibaldi",
    dor: "Mais mobilidade em Santa Maria:",
    solucao: "rua pavimentada, bairro conectado",
    texto:
      "A Rua Garibaldi Luiz Schimitz ganhou pavimentação completa, sinalização e calçada. Uma demanda do bairro que o mandato levou adiante até virar obra.",
    fonte: "Obra da Prefeitura de Santa Maria",
    imagem: "/images/entregas/rua-garibaldi.webp",
    alt: "Givago na Rua Garibaldi Luiz Schimitz recém pavimentada",
    foto: "object-cover object-[12%_50%] scale-150 origin-[50%_100%] lg:scale-100 lg:object-[40%_calc(20vh_-_60vw)]",
  },
  {
    id: "ubs-campestre",
    rotulo: "UBS Campestre",
    dor: "Saúde perto de casa:",
    solucao: "Santa Maria ganha uma nova UBS",
    texto:
      "Com a ordem de serviço assinada, as máquinas já trabalham no terreno da nova Unidade Básica de Saúde do Campestre do Menino Deus.",
    fonte: "Obra da Prefeitura de Santa Maria",
    imagem: "/images/entregas/ubs-campestre.webp",
    alt: "Máquinas trabalhando no terreno da UBS Campestre, vista de drone",
    foto: "object-cover object-[55%_50%]",
  },
  {
    id: "conteineres",
    rotulo: "Contêineres",
    dor: "Cidade mais limpa:",
    solucao: "contêineres contra o lixo na rua",
    texto:
      "Contêineres de resíduos instalados no bairro garantem a destinação correta do lixo e ruas mais limpas no dia a dia.",
    // "Iniciativa", não "emenda": o Relatório de Mandato registra a instalação
    // como iniciativa do mandato, mas nenhuma emenda na Câmara cita contêineres
    // (conferido no portal em 2026-09-24). Trocar só com o documento da emenda.
    fonte: "Iniciativa do mandato",
    imagem: "/images/entregas/conteineres.webp",
    alt: "Givago ao lado de um contêiner de resíduos da Prefeitura de Santa Maria",
    foto: "object-cover object-[96%_40%] lg:object-[70%_40%]",
  },
  {
    id: "jesma",
    rotulo: "JESMA",
    dor: "Mais esporte na escola:",
    solucao: "os Jogos Escolares de Santa Maria viraram lei",
    texto:
      "A Lei nº 6.643/2022, de autoria do Givago, colocou o JESMA, os Jogos Escolares de Santa Maria, no calendário oficial da cidade.",
    fonte: "Lei Municipal nº 6.643/2022",
    imagem: "/images/entregas/jesma.webp",
    alt: "Estudantes correndo na pista de atletismo durante os jogos escolares",
    foto: "object-cover object-[50%_50%] scale-[1.35] origin-[55%_100%] lg:scale-100 lg:object-[50%_calc(25vh_-_52vw)]",
  },
  {
    id: "canoagem",
    rotulo: "Canoagem",
    dor: "Oportunidade para os jovens:",
    solucao: "o esporte que forma campeões em Santa Maria",
    texto:
      "Projeto desenvolvido pela ASENA no Distrito Verde forma talentos, fortalece o esporte e transforma realidades.",
    fonte: "Projeto ASENA no Distrito Verde",
    imagem: "/images/entregas/canoagem.webp",
    alt: "Dois atletas da ASENA comemorando dentro do caiaque",
    foto: "object-cover object-[40%_50%] scale-[1.3] origin-[35%_100%] lg:object-[50%_50%] lg:scale-125 lg:origin-[50%_100%]",
  },
  {
    id: "futebol-americano",
    rotulo: "Futebol americano",
    dor: "Mais apoio a quem joga:",
    solucao: "o esporte de Santa Maria com voz na Câmara",
    // Único fato conferido que liga o mandato ao esporte de clube: a
    // presidência da Frente Parlamentar do Esporte (portal da Câmara,
    // desde 11/06/2026). Nada de lei ou verba para o time sem documento.
    texto:
      "Presidente da Frente Parlamentar do Esporte, Givago entra em campo com o Santa Maria Soldiers, time de futebol americano da cidade.",
    fonte: "Frente Parlamentar do Esporte da Câmara",
    imagem: "/images/entregas/futebol-americano.webp",
    alt: "Givago entrando em campo com a bandeira do Santa Maria Soldiers à frente dos jogadores",
    foto: "object-cover object-[55%_100%] scale-[1.8] origin-[55%_100%]",
  },
  {
    id: "maratona",
    rotulo: "Maratona",
    dor: "Um dia histórico para Santa Maria:",
    solucao: "mais de 4.500 corredores na 4ª Maratona",
    // A prova não é do mandato: o PL 9682/2023, que instituía a Maratona,
    // foi arquivado sem virar lei. Por isso o texto fala só do evento e a
    // fonte é a organização, nunca "iniciativa" ou "lei" do Givago.
    texto:
      "A 4ª edição da prova toma as ruas da cidade, um marco para o esporte de Santa Maria.",
    fonte: "Organização da Maratona de Santa Maria",
    imagem: "/images/entregas/maratona.webp",
    alt: "Pelotão de corredores da Maratona de Santa Maria numa avenida da cidade",
    // A partir de ~1650px a foto já preenche pela largura e cresce sozinha;
    // com 1.4 o pelotão nítido saía de cena e sobrava o primeiro plano desfocado.
    foto: "object-cover object-[60%_100%] scale-[1.4] origin-[60%_100%] min-[1650px]:scale-110",
  },
];

/**
 * Vídeos de reserva da seção YouTube, usados quando o feed RSS do canal falha.
 *
 * O feed ficou em 404 para todos os canais em 2026-10-15 e a seção sumia do
 * site. Para atualizar: `npm run atualizar-videos` (ou editar à mão entre os
 * marcadores). Mais recente primeiro.
 */
export const VIDEOS_RESERVA: { id: string; titulo: string }[] = [
  // inicio:videos-reserva
  { id: "XNq_f7m0eyw", titulo: "Distrito Verde no RBS" },
  { id: "aHGxExF9fRc", titulo: "Remada Ecológica na Barragem DNOS: esporte e preservação lado a lado" },
  { id: "u1SAb_UdoEU", titulo: "Remada Ecológica na Barragem do DNOS ganha destaque na RBS TV" },
  { id: "v_0eg9DJ4h8", titulo: "Conhecemos o projeto Pila Verde que transforma sustentabilidade em resultado real em Santiago - RS" },
  { id: "q1sT7Vc2qXg", titulo: "Como Santiago transformou lixo orgânico em alimento com o Projeto Pila Verde" },
  { id: "22PMQC2amME", titulo: "Sala de Debates x Distrito Verde" },
  // fim:videos-reserva
];
