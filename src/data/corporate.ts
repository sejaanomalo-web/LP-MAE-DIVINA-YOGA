import type { VideoLink } from "@/data/media";

export type CorporateImage = { src: string; alt: string; position?: string };

export type CorporateSolution = {
  slug: string;
  numeral: string;
  title: string;
  /** Resumo curto usado no cartão do portfólio e no menu. */
  summary: string;
  /** Frase de destaque na apresentação e, por padrão, na capa. */
  tagline: string;
  hideHeroTagline?: boolean;
  /** Frase da capa, quando diferente da tagline. */
  heroTagline?: string;
  intro: string[];
  image: CorporateImage;
  /** Foto do topo da página do item (padrão: image). */
  heroImage?: CorporateImage;
  /** Foto do cartão no portfólio (padrão: image). */
  cardImage?: CorporateImage;
  gallery: CorporateImage[];
  /** Foto principal do bloco de benefícios (padrão: image). */
  galleryCover?: CorporateImage;
  /** Mosaico de fotos com número em destaque (substitui a galeria). */
  mosaic?: { photos: CorporateImage[]; stat: { prefix: string; value: string; label: string } };
  forWhom: string;
  benefits: string[];
  formats: string[];
  /** Bloco extra opcional (ex.: temas de palestra, metodologia). */
  highlight?: { eyebrow: string; title: string; items: { title: string; text?: string }[] };
  /** Link de vídeo do item (YouTube, Instagram...). Vazio = bloco oculto. */
  videoHref: string;
  /** Vídeo hospedado no próprio site (em /public/videos), tocado na página. */
  video?: { src: string; poster: string };
};

const palestrasPhoto = (file: string, alt: string): CorporateImage => ({ src: `/images/palestras-equipes/${file}.jpg`, alt });

export const corporateSolutions: CorporateSolution[] = [
  {
    slug: "nr1-saude-mental",
    numeral: "I",
    title: "NR-1 & Saúde Mental",
    summary:
      "Ações educativas e práticas que apoiam o programa de gestão de riscos psicossociais da empresa, com foco em prevenção, escuta e cuidado com as pessoas, contribuindo para um GRO (Gerenciamento de Riscos Ocupacionais) eficiente.",
    tagline: "Conformidade começa na gestão. Cuidado começa nas pessoas.",
    intro: [
      "A atualização da NR-1 colocou os riscos psicossociais no centro da gestão de Saúde e Segurança do Trabalho. Sobrecarga, estresse e relações frágeis afetam comunicação, saúde e capacidade de decisão — e pedem ações contínuas, não eventos isolados.",
      "Unindo a formação em Segurança do Trabalho ao Yoga, à meditação e à educação em saúde mental, a Mãe Divina desenha planos de ação a partir do contexto real de cada equipe, sem fórmulas prontas.",
    ],
    image: { src: "/images/visao-comunidade.jpg", alt: "Prática coletiva de Yoga no átrio de uma empresa", position: "center 40%" },
    gallery: [
      { src: "/images/empresas-reinor-apresentacao.jpg", alt: "Reinor apresentando conteúdo para uma equipe em sala de reunião", position: "center 35%" },
      { src: "/images/roda-da-vida.jpg", alt: "Auditório com colaboradores durante ação de saúde mental", position: "center" },
    ],
    forWhom: "Empresas que estão estruturando ou fortalecendo o programa de gerenciamento de riscos psicossociais e querem ações práticas para as equipes.",
    benefits: [
      "Plano de ação alinhado ao inventário de riscos da empresa",
      "Educação sobre estresse, sobrecarga e sinais de alerta",
      "Ferramentas práticas de regulação emocional para o dia a dia",
      "Registro das ações realizadas para compor o programa interno",
    ],
    formats: ["Diagnóstico e conversa inicial", "Palestras de sensibilização", "Programas recorrentes", "Trilhas por setor ou liderança", "Pesquisa on-line para identificação dos riscos psicossociais"],
    highlight: {
      eyebrow: "Como trabalhamos",
      title: "Metodologia única no Brasil para empresas e equipes.",
      items: [
        { title: "Reunião inicial com a gestão e a equipe de SST" },
        { title: "Visita técnica na área operacional da empresa" },
        { title: "Estudo do PGR e do GRO da empresa" },
        { title: "Pesquisa dos riscos psicossociais com os colaboradores" },
        { title: "Apresentação e definição dos planos de ação para a gestão e o SST" },
        { title: "Palestra presencial inicial com todo o corpo de colaboradores" },
        { title: "Cadastro e liberação da plataforma de estudos para os colaboradores" },
        { title: "Acompanhamento e execução mensal das ações durante o ano" },
        { title: "Apresentação de relatórios quadrimestrais com resultados" },
        { title: "Apresentação e fechamento final de um ano para a liderança e o SST" },
        { title: "Palestra final de ciclo para toda a empresa" },
      ],
    },
    videoHref: "",
  },
  {
    slug: "mindfulness",
    numeral: "II",
    title: "Mindfulness",
    summary:
      "Treino de atenção plena para reduzir a reatividade, melhorar o foco e trazer mais clareza às decisões em ambientes de alta demanda.",
    tagline: "Atenção não é infinita. Mas pode ser treinada.",
    heroTagline: "Sua mente como ferramenta para grandes resultados.",
    intro: [
      "Mindfulness é a prática de estar presente, com intenção e sem julgamento, no que está acontecendo agora. Em equipes que vivem sob pressão, essa habilidade faz diferença na forma de comunicar, decidir e lidar com imprevistos.",
      "Aprenda a entrar num estado da mente conhecido como FLOW, onde a pessoa fica tão profundamente envolvida em uma atividade que sua atenção, concentração e energia parecem se integrar em uma única experiência.",
      "Os encontros combinam explicações simples, meditações guiadas e exercícios curtos que cabem na rotina de trabalho — para que a atenção plena não fique só na sala de prática.",
    ],
    image: { src: "/images/meditacoes.jpg", alt: "Prática de meditação conduzida no espaço de uma empresa", position: "center 60%" },
    galleryCover: { src: "/images/mindfulness-roda-sala.jpg", alt: "Grupo sentado em roda durante encontro de mindfulness na sala da Mãe Divina", position: "center" },
    gallery: [
      { src: "/images/meditacao-grupo.jpg", alt: "Grupo em meditação sentado lado a lado", position: "center" },
      { src: "/images/visao-comunidade.jpg", alt: "Colaboradores em prática coletiva no átrio da empresa", position: "center 40%" },
      { src: "/images/mindfulness-cadeiras.jpg", alt: "Colaboradores meditando sentados em cadeiras", position: "center 40%" },
    ],
    forWhom: "Equipes e lideranças que convivem com prazos, excesso de informação e decisões rápidas.",
    benefits: [
      "Mais foco e menos dispersão ao longo do expediente",
      "Redução da reatividade em situações de pressão",
      "Escuta mais presente nas relações de trabalho",
      "Práticas curtas para repetir sozinho, a qualquer momento",
    ],
    formats: ["Vivência pontual", "Ciclo de 4 a 8 encontros", "Pausas guiadas no expediente", "Online ou presencial", "Treinamento prático laboral"],
    videoHref: "",
  },
  {
    slug: "respiracao-consciente",
    numeral: "III",
    title: "Respiração consciente",
    summary:
      "Ferramentas simples de respiração para reconhecer sinais de tensão, recuperar o foco e criar pausas possíveis durante o expediente.",
    tagline: "A ferramenta mais acessível que existe: a própria respiração.",
    intro: [
      "A forma como respiramos pode influenciar nosso estado de consciência. O pranayama reúne técnicas de respiração da tradição indiana do Yoga. Hoje, estudos investigam seus efeitos sobre o sistema nervoso autônomo, e nós adaptamos essas práticas ao ambiente corporativo.",
      "Com técnicas acessíveis, as pessoas aprendem a reconhecer os sinais de ativação do corpo, perceber suas reações emocionais e praticar a autorregulação em pausas de poucos minutos.",
      "São exercícios sem necessidade de roupa especial ou espaço amplo — podem ser feitos na mesa, antes de uma reunião difícil ou no fim de um dia intenso.",
    ],
    image: { src: "/images/pranayama.jpg", alt: "Praticante realizando exercício de respiração alternada", position: "center 22%" },
    galleryCover: { src: "/images/respiracao-reinor-turma.jpg", alt: "Reinor conduzindo exercício de respiração com a turma", position: "center 32%" },
    gallery: [
      { src: "/images/oficina-pranayama-nadi.jpg", alt: "Oficina de pranayama com respiração alternada", position: "center 30%" },
      { src: "/images/respiracao-nadi-shodhana.jpg", alt: "Praticante realizando respiração alternada sentada no tapete", position: "center 50%" },
    ],
    forWhom: "Qualquer equipe — especialmente áreas com atendimento ao público, metas intensas ou trabalho sob pressão.",
    benefits: [
      "Recuperação mais rápida após momentos de estresse",
      "Mais clareza e foco antes de tarefas importantes",
      "Apoio à qualidade do sono e ao descanso",
      "Técnicas fáceis de lembrar e aplicar sozinho",
    ],
    formats: [
      "Oficina prática",
      "Pausas respiratórias no expediente",
      "Módulo dentro de programas",
      "Online ou presencial",
      "Consultoria individual para empresários",
    ],
    videoHref: "",
    video: { src: "/videos/respiracao-consciente.mp4", poster: "/videos/respiracao-consciente-poster.jpg" },
  },
  {
    slug: "laborais-com-yoga",
    numeral: "IV",
    title: "Laborais com Yoga",
    summary:
      "No Yoga trabalhamos com posturas de sustentação (asanas) e movimentos (vinyasanas). Esse trabalho pode ser direcionado para a necessidade de cada função na empresa, promovendo mais flexibilidade e resistência, prevenindo lesões e dando mais autonomia aos colaboradores.",
    tagline: "Pausas que devolvem o corpo ao trabalho.",
    intro: [
      "A ginástica laboral ganha outra profundidade quando une movimento, respiração e atenção. As sessões de Yoga laboral aliviam tensões acumuladas pela postura, pela repetição e pelo tempo sentado.",
      "As práticas são adaptadas ao espaço disponível e ao perfil da equipe, respeitando todos os corpos — sem exigir experiência prévia.",
      "As aulas podem estar diretamente ligadas aos planos de ação para atendimento à NR-17, que trata de Ergonomia.",
    ],
    image: { src: "/images/laborais-sesc.jpg", alt: "Colaboradores em prática de Yoga laboral com braços elevados", position: "center 55%" },
    galleryCover: { src: "/images/laborais-alongamento-solo.jpg", alt: "Colaboradores alongando deitados sobre tapetes durante Yoga laboral", position: "center 60%" },
    gallery: [
      { src: "/images/laborais-sesc-alongamento.jpg", alt: "Turma em alongamento no chão durante Yoga laboral no Sesc", position: "center 55%" },
      { src: "/images/laborais-sala-pe.jpg", alt: "Colaboradores em prática de pé em sala de treinamento", position: "45% center" },
    ],
    forWhom: "Empresas que querem incluir pausas ativas na rotina, de escritórios a áreas operacionais.",
    benefits: [
      "Alívio de tensões no pescoço, ombros e lombar",
      "Mais disposição e mobilidade durante o expediente",
      "Prevenção de sobrecarga física e mental",
      "Momento de integração entre as pessoas da equipe",
    ],
    formats: [
      "Sessões de até 1h",
      "Horários de aula flexíveis",
      "Atendimento no local da empresa",
      "Ações em datas especiais",
      "Atendimento no espaço Mãe Divina para grupo fechado",
    ],
    videoHref: "",
  },
  {
    slug: "palestras-e-comunicacao",
    numeral: "V",
    title: "Palestras e comunicação",
    summary:
      "Palestras com conteúdo claro, experiência guiada e ferramentas simples para continuar depois do encontro.",
    tagline: "As ideias iluminam o caminho, as palavras movem montanhas.",
    hideHeroTagline: true,
    intro: [
      "Cada palestra une conteúdo, vivência e diálogo. Em vez de só ouvir, os participantes experimentam na prática uma ferramenta que podem levar para o dia a dia.",
      "Os temas são ajustados ao momento da empresa — de campanhas como Janeiro Branco e Setembro Amarelo a SIPATs, convenções e encontros de liderança.",
    ],
    image: { src: "/images/empresas-reinor-apresentacao.jpg", alt: "Reinor conduzindo palestra para equipe em sala de reunião", position: "center 35%" },
    gallery: [
      { src: "/images/roda-da-vida.jpg", alt: "Auditório com colaboradores durante palestra", position: "center" },
      { src: "/images/laborais-sesc.jpg", alt: "Participantes em vivência prática após palestra", position: "center 55%" },
    ],
    forWhom: "SIPATs, campanhas de saúde, convenções, encontros de liderança, integração e desenvolvimento de equipes.",
    benefits: [
      "Conteúdo acessível e fala na linguagem da equipe, da alta direção até o chão de fábrica",
      "Vivência prática incluída em cada encontro",
      "Ferramentas validadas pela neurociência e PNL para conscientização e mudança reais",
      "Temas ajustados à realidade e ao momento da empresa",
    ],
    formats: [
      "Palestra de 40 a 90 min",
      "Palestra + vivência",
      "Presencial ou online",
      "Treinamento de oratória para líderes",
      "Grupos focais na empresa",
      "Equipes de vendas",
    ],
    mosaic: {
      stat: { prefix: "Mais de", value: "150", label: "equipes já treinadas" },
      photos: [
        palestrasPhoto("02", "Reinor conduzindo palestra para colaboradores em salão"),
        palestrasPhoto("01", "Equipe de uniforme reunida em sala de treinamento"),
        palestrasPhoto("03", "Equipe operacional reunida em oficina após treinamento"),
        palestrasPhoto("04", "Reinor apresentando conteúdo em auditório"),
        palestrasPhoto("06", "Colaboradores em sala de aula durante treinamento"),
        palestrasPhoto("07", "Equipe em galpão após treinamento"),
        palestrasPhoto("08", "Equipe reunida ao ar livre após treinamento"),
        palestrasPhoto("13", "Equipe de campo reunida ao lado de caminhões"),
        palestrasPhoto("09", "Equipe de campo com equipamentos de segurança"),
        palestrasPhoto("10", "Equipe de campo reunida em rua após treinamento"),
        palestrasPhoto("05", "Grande grupo de colaboradores após treinamento"),
        palestrasPhoto("11", "Equipe em oficina com transformador"),
        palestrasPhoto("12", "Equipe em galpão com equipamentos de trabalho"),
        palestrasPhoto("14", "Equipe de campo reunida em área rural"),
        palestrasPhoto("15", "Equipe trabalhando em campo junto à rede elétrica"),
      ],
    },
    highlight: {
      eyebrow: "Temas de palestra",
      title: "Alguns dos temas mais procurados.",
      items: [
        { title: "Relações humanas em tempo de IA", text: "Como a tecnologia está mudando as interações entre pessoas, seus benefícios e perigos — e como acompanhar a velocidade da vida atual sem perder a essência que nos torna humanos." },
        { title: "Segurança no trabalho como hábito", text: "Como criar uma cultura e comportamentos de segurança de modo consciente." },
        { title: "Atenção não é infinita", text: "Foco, fadiga mental e escolhas possíveis em ambientes de alta demanda." },
        { title: "Comunicação e presença nas relações", text: "Técnicas simples para se expressar de modo assertivo, no momento adequado e da forma certa — e para compreender a mensagem pela atenção dedicada. Conversas que transformam um simples diálogo em uma troca saudável e produtiva." },
      ],
    },
    videoHref: "",
    video: { src: "/videos/palestras.mp4", poster: "/videos/palestras-poster.jpg" },
  },
  {
    slug: "roda-da-vida",
    numeral: "VI",
    title: "Roda da Vida",
    summary:
      "Leitura visual de prioridades para reconhecer desequilíbrios e transformar percepção em próximos passos realistas.",
    tagline: "Enxergar o todo para escolher o próximo passo.",
    intro: [
      "A Roda da Vida é uma dinâmica de autoconhecimento que ajuda cada pessoa a olhar para as diferentes áreas da própria vida — saúde, trabalho, relações, lazer, propósito — e perceber onde há equilíbrio e onde falta atenção.",
      "Conduzida em grupo, a dinâmica abre espaço para reflexão, conversa e compromissos concretos, sempre respeitando a privacidade de cada participante.",
    ],
    image: { src: "/images/roda-da-vida.jpg", alt: "Colaboradores reunidos em auditório durante a dinâmica Roda da Vida", position: "center" },
    heroImage: { src: "/images/roda-da-vida-reinor.jpg", alt: "Reinor apresentando a dinâmica Roda da Vida", position: "70% 35%" },
    cardImage: { src: "/images/roda-da-vida-classica.jpg", alt: "Ilustração clássica da Roda da Vida", position: "center" },
    galleryCover: { src: "/images/roda-da-vida-reinor-palco.jpg", alt: "Reinor conduzindo palestra com microfone diante de uma projeção", position: "30% center" },
    gallery: [
      { src: "/images/roda-da-vida-participantes.jpg", alt: "Participantes preenchem a Roda da Vida durante uma vivência em sala", position: "center 45%" },
      { src: "/images/roda-da-vida-dinamica.jpg", alt: "Participantes preenchendo a Roda da Vida durante a dinâmica", position: "center 45%" },
      { src: "/images/roda-da-vida-preenchimento.jpg", alt: "Detalhe de uma participante preenchendo sua Roda da Vida", position: "center 62%" },
    ],
    forWhom: "Equipes em momentos de mudança, planejamento de ano, integração de novos colaboradores e programas de desenvolvimento.",
    benefits: [
      "Clareza sobre prioridades pessoais e profissionais",
      "Conversas mais honestas sobre equilíbrio e sobrecarga",
      "Metas pequenas, realistas e possíveis de acompanhar",
      "Fortalecimento da confiança entre as pessoas",
    ],
    formats: ["Dinâmica de 1h30 a 2h", "Módulo dentro de programas", "Encontros de liderança", "Presencial"],
    videoHref: "",
    video: { src: "/videos/roda-da-vida.mp4", poster: "/videos/roda-da-vida-poster.jpg" },
  },
];

/** Resultados gerais para a empresa, exibidos na página Para Empresas. */
export const corporateResults = [
  "Menor absenteísmo",
  "Equipes mais engajadas e produtivas",
  "Menor incidência de acidentes por distração",
  "Melhoria na comunicação e no respeito",
  "Diminuição de retrabalho e de perdas na linha de produção ou no serviço",
  "Criação de boas relações e melhor clima organizacional",
  "Desenvolvimento de líderes",
  "Descoberta e retenção de talentos",
];

export function getCorporateSolution(slug: string) {
  return corporateSolutions.find((item) => item.slug === slug);
}

export function solutionVideo(item: CorporateSolution): VideoLink {
  return {
    href: item.videoHref,
    src: item.video?.src,
    eyebrow: `Vídeo · ${item.title}`,
    title: `Veja ${item.title} na prática.`,
    text: "Um pouco de como essa ação acontece com as equipes.",
    poster: item.video?.poster ?? item.gallery[0]?.src ?? item.image.src,
    posterAlt: item.gallery[0]?.alt ?? item.image.alt,
    posterPosition: item.gallery[0]?.position,
  };
}
