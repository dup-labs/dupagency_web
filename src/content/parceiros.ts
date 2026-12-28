// Fonte única dos parceiros: lista da home (Parceiros.tsx) e grid do manifesto (Hero.tsx).
// A ordem do array é a ordem da lista.

// Mapeia o `tipo` do dado (string PT) pra chave de tradução em home.parceiros.tipo.
export const TIPO_KEY: Record<string, string> = {
  'Projeto + Evolução': 'projetoEvolucao',
  'Evolução': 'evolucao',
}

export interface Cliente {
  nome: string
  periodo: string
  tipo: string
  slug: string
  /** Slug do case em src/content/cases — destino do clique na lista da home. */
  caseSlug: string
  href: string
  image: string
  alt: string
  bg?: string
}

// `image` aponta pra /public/images/clients/{slug}.png — solte os arquivos lá.
// `bg` é opcional: cor de fundo do card de hover (fallback: var(--neutral-900)).
export const CLIENTES: Cliente[] = [
  {
    nome: 'LEGO',
    periodo: 'desde 2022',
    tipo: 'Projeto + Evolução',
    slug: 'lego',
    caseSlug: 'lego',
    href: 'https://www.lego.com.br',
    image: '/images/partners/lego.svg',
    bg: '#ffcf00',
    alt: 'LEGO — marca dinamarquesa fundada em 1932, líder global em brinquedos de construção presente em mais de 130 países. Operação brasileira gerida pela Mcassab. Cliente dup.agency desde 2022.',
  },
  {
    nome: 'OneUp',
    periodo: 'desde 2023',
    tipo: 'Projeto + Evolução',
    slug: 'oneup',
    caseSlug: 'oneup',
    href: 'https://www.oneup.com.br',
    image: '/images/partners/oneup.webp',
    bg: '#000000',
    alt: 'OneUp — grife de moda feminina fundada em 1976. Uma das mais tradicionais do segmento de luxo no Brasil, com mais de 40 anos valorizando a sofisticação e originalidade da mulher contemporânea. Cliente dup.agency desde 2023.',
  },
  {
    nome: 'Authen',
    periodo: 'desde 2024',
    tipo: 'Projeto + Evolução',
    slug: 'authen',
    caseSlug: 'authen',
    href: 'https://www.authen.com.br',
    image: '/images/partners/authen.svg',
    bg: '#ffffff',
    alt: 'Authen — marca brasileira de roupas esportivas tecnológicas com foco no público feminino. Especializada em corrida e alta performance. Eleita referência entre corredoras brasileiras. Cliente dup.agency desde 2024.',
  },
  {
    nome: 'SharkNinja',
    periodo: 'desde 2022',
    tipo: 'Projeto + Evolução',
    slug: 'sharkninja',
    caseSlug: 'sharkninja',
    href: 'https://www.sharkninjabrasil.com.br/',
    image: '/images/partners/sharkninja.svg',
    bg: '#ffffff',
    alt: 'SharkNinja — empresa global presente em mais de 32 países. Duas divisões no Brasil: Ninja (eletrodomésticos de cozinha de alta performance) e Shark Beauty (secadores e modeladores multifuncionais, com Marina Ruy Barbosa como embaixadora). Operação brasileira gerida pela Mcassab. Cliente dup.agency desde 2022.',
  },
  {
    nome: 'Max Festa',
    periodo: 'desde 2022',
    tipo: 'Projeto + Evolução',
    slug: 'maxfesta',
    caseSlug: 'max-festa',
    href: 'https://www.maxfesta.com.br',
    image: '/images/partners/maxfesta.svg',
    bg: '#F23160',
    alt: 'Max Festa — loja especializada em artigos de festa e decoração, do básico ao personalizado. Com loja física em São Bernardo do Campo/SP e envios para todo o Brasil. Cliente dup.agency desde 2022.',
  },
  {
    nome: 'FOM',
    periodo: 'desde 2026',
    tipo: 'Evolução',
    slug: 'fom',
    caseSlug: 'fom',
    href: 'https://www.fom.com.br',
    image: '/images/partners/fom.svg',
    bg: '#fba382',
    alt: 'FOM — marca 100% brasileira fundada em 2004, especializada em almofadas e acessórios de conforto com design ergonômico e enchimento de micropérolas hipoalergênicas. Com e-commerce, franquias e pontos próprios pelo Brasil. Cliente dup.agency desde 2026.',
  },
  {
    nome: 'Spicy',
    periodo: 'desde 2022',
    tipo: 'Evolução',
    slug: 'spicy',
    caseSlug: 'spicy',
    href: 'https://www.spicy.com.br',
    image: '/images/partners/spicy.svg',
    bg: '#76232f',
    alt: 'Spicy — marca do grupo Mcassab especializada em utensílios de cozinha, mesa posta, decoração e acessórios para bar. Com lojas físicas em shoppings pelo Brasil e e-commerce próprio. Cliente dup.agency desde 2022.',
  },
  {
    nome: 'SodaStream',
    periodo: 'desde 2022',
    tipo: 'Evolução',
    slug: 'sodastream',
    caseSlug: 'sodastream',
    href: 'https://www.sodastream.com.br',
    image: '/images/partners/sodastream.svg',
    bg: '#75a7ad',
    alt: 'SodaStream — marca global líder em máquinas de carbonatação doméstica. Operação brasileira gerida pela Mcassab. Cliente dup.agency desde 2022.',
  },
  {
    nome: 'Mga',
    periodo: 'desde 2022',
    tipo: 'Evolução',
    slug: 'mga',
    caseSlug: 'bloom-toys',
    href: 'https://www.mgastorebrasil.com.br',
    image: '/images/partners/mga.webp',
    bg: '#75a7ad',
    alt: 'MGA Store — loja oficial das marcas MGA Entertainment no Brasil, distribuídas pela Mcassab. Portfólio com LOL Surprise, Rainbow High, Bratz e Miniverse. Cliente dup.agency desde 2022.',
  },
  {
    nome: 'Vitafor',
    periodo: 'desde 2023',
    tipo: 'Evolução',
    slug: 'vitafor',
    caseSlug: 'vitafor',
    href: 'https://www.vitafor.com.br',
    image: '/images/partners/vitafor.svg',
    bg: '#370101',
    alt: 'Vitafor — marca brasileira líder em suplementos nutricionais prescritos por nutricionistas e médicos no Brasil. Com laboratório de análises próprio. Projeto da Sanders, agência responsável pela marca, com a dup.agency na parte técnica desde 2023.',
  },
  {
    nome: 'EatClean',
    periodo: '2024 - 2026',
    tipo: 'Projeto + Evolução',
    slug: 'eatclean',
    caseSlug: 'eatclean',
    href: 'https://www.eatclean.com.br',
    image: '/images/partners/eatclean.svg',
    bg: '#00291C',
    alt: 'EatClean — marca vegana de suplementos alimentares e naturais, parte do grupo Dux Company. Para quem busca nutrição de qualidade com ingredientes limpos e sem origem animal. Cliente dup.agency de 2024 a 2026.',
  },
  {
    nome: 'Bennemann',
    periodo: '2021 - 2026',
    tipo: 'Projeto + Evolução',
    slug: 'bennemann',
    caseSlug: 'bennemann',
    href: 'https://www.bennemann.com.br',
    image: '/images/partners/bennemann.svg',
    bg: '#204239',
    alt: 'Bennemann — marca gaúcha fundada em 2002, especialista em mochilas, pastas, bolsas e acessórios em couro bovino legítimo com design funcional e minimalista. Produção 100% brasileira, garantia vitalícia e presença em mais de 20 países. Cliente dup.agency de 2021 a 2026.',
  },
  {
    nome: 'dux human health',
    periodo: '2020 - 2026',
    tipo: 'Projeto + Evolução',
    slug: 'dux',
    caseSlug: 'dux-human-health',
    href: 'https://www.duxhumanhealth.com',
    image: '/images/partners/duxhumanhealth.svg',
    bg: '#151521',
    alt: 'Dux Human Health — marca brasileira de suplementos nutricionais fundada em 2015, com mais de 300 produtos que conectam ciência e natureza. Referência em whey protein, creatina, vitaminas e bem-estar. Parte do grupo Dux Company. Cliente dup.agency de 2020 a 2026.',
  },
]
