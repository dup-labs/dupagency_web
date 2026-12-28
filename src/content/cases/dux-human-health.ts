import type { CaseStudy } from './types'

// Case DUX Human Health. Convenções de texto e de imagem: types.ts e public/images/cases/README.md.
export const duxHumanHealth: CaseStudy = {
  slug: 'dux-human-health',
  // Em revisão: abre por URL, mas não indexa nem entra no sitemap. Apagar esta linha publica.
  draft: true,
  client: {
    name: 'DUX Human Health',
    domain: 'duxhumanhealth.com.br',
    logo: '/images/partners/duxhumanhealth.svg',
  },
  since: 2020,
  until: 2026,
  publishedAt: '2026-07-12',

  meta: {
    title: { pt: 'Case DUX Human Health: parceria de 2020 a 2026' },
    description: {
      pt: 'Nova loja, página de produto, prescritores e campanhas em VTEX: a parceria da dup.agency com a DUX Human Health, de 2020 a 2026.',
    },
  },

  hero: {
    eyebrow: { pt: 'parceria 2020 - 2026' },
    titleGradient: 'DUX',
    title: 'Human Health',
    description: {
      pt: 'Suplementos de alta performance em VTEX. Uma parceria de 2020 a 2026, com dois projetos de loja, um app próprio de descrição de produto e evolução contínua.',
    },
    stats: [
      { value: { pt: 'VTEX' }, label: { pt: 'Plataforma' }, gradient: true },
      { value: { pt: '*+*500' }, label: { pt: 'Entregas' } },
      { value: { pt: 'Projeto*+*Evolução' }, label: { pt: 'Escopo' } },
    ],
  },

  resumo: {
    title: { pt: 'Uma marca de\nsuplementos que\n**leva a sério**' },
    lead: {
      pt: 'A DUX Human Health é uma marca brasileira de suplementos criada em 2015, do grupo Dux Company.',
    },
    body: {
      pt: 'Campanha o ano inteiro, lançamento frequente e um público exigente. A loja precisava aguentar o ritmo e continuar evoluindo ao mesmo tempo.',
    },
    chips: [{ pt: 'Suplementos' }, { pt: 'VTEX IO' }, { pt: 'App próprio' }, { pt: 'Campanhas' }],
  },

  inicio: {
    statement: {
      pt: 'A DUX precisava de **suporte firme no dia a dia** e de fôlego pra construir as próximas versões da loja.',
    },
    body: {
      pt: 'A gente cuidou das duas frentes. O que aparecia na operação virava aprendizado pro projeto seguinte.',
    },
  },

  milestones: [
    {
      year: '2022',
      tag: { pt: 'Evolução' },
      title: { pt: 'Páginas que voltaram pra casa' },
      description: {
        pt: 'Atletas, nutricionistas, revenda e onde comprar saíram de uma ferramenta externa e passaram a fazer parte da loja.',
      },
      result: { pt: 'Tudo da marca no mesmo endereço, com a mesma cara.' },
    },
    {
      year: '2022',
      tag: { pt: 'Projeto' },
      title: { pt: 'Primeira loja em VTEX IO' },
      description: {
        pt: 'Projeto completo: home, busca, categoria, página de produto, minicart, área do cliente, páginas de atletas e cadastros de nutricionista e revenda.',
      },
      result: { pt: 'Uma base nova, pronta pra receber campanha e lançamento.' },
    },
    {
      year: '2023',
      tag: { pt: 'Evolução' },
      title: { pt: 'Objetivos, clínicas e calendário cheio' },
      description: {
        pt: 'Páginas por objetivo ligadas à ferramenta de relacionamento, página para clínicas, barra de frete grátis, atendimento por chat e home especial na Semana do Consumidor e na Black Friday.',
      },
      result: { pt: 'Cada público com a sua porta de entrada.' },
    },
    {
      year: '2024',
      tag: { pt: 'Evolução' },
      title: { pt: 'Home, menu e minicart' },
      description: {
        pt: 'Evolução da home, do menu e do minicart, seguida pelo suporte contínuo da loja.',
      },
      result: { pt: 'Uma navegação mais direta em toda a loja.' },
    },
    {
      year: '2024',
      tag: { pt: 'Evolução' },
      title: { pt: 'Campanhas e novas jornadas' },
      description: {
        pt: 'Live commerce, doação no checkout, área de prescritores, cashback, SEO e a preparação para a Black Friday.',
      },
      result: { pt: 'Mais jeitos de comprar e de se relacionar com a marca.' },
    },
    {
      year: '2025',
      tag: { pt: 'Projeto' },
      title: { pt: 'A loja nova' },
      description: {
        pt: 'Projeto completo, no ar em setembro, com home sazonal, busca com sugestão de produto e minicart com régua de brindes.',
      },
      result: { pt: 'Loja nova pronta antes da Black Friday.' },
    },
    {
      year: '2025',
      tag: { pt: 'Evolução' },
      title: { pt: 'Nova página de produto' },
      description: {
        pt: 'Página de produto refeita, página Nossa Filosofia e home especial de Black Friday.',
      },
      result: { pt: 'Mais espaço pra explicar cada produto.' },
    },
    {
      year: '2025',
      tag: { pt: 'Projeto' },
      title: { pt: 'App de descrição de produto' },
      description: {
        pt: 'Um app feito pra DUX dentro do painel da loja. O time monta a página do produto em blocos, com banners, tabela nutricional, ícones e perguntas frequentes, ou sobe tudo de uma vez por planilha.',
      },
      result: { pt: 'O time da DUX cria e atualiza a página de cada produto sozinho, sem mexer em código.' },
    },
    {
      year: '2026',
      tag: { pt: 'Evolução' },
      title: { pt: 'Conteúdo e lançamentos' },
      description: {
        pt: 'Página especial da linha DUX + DC, vídeo na home, perguntas frequentes nas categorias, compre junto e página para influenciadores.',
      },
      result: { pt: 'Produto mais fácil de encontrar e de entender.' },
    },
  ],

  gallery: [
    { caption: { pt: 'Categorias em destaque na home da DUX Human Health' } },
    { caption: { pt: 'Busca com sugestão de produtos da DUX Human Health' } },
    { caption: { pt: 'Página Nossa Filosofia da DUX Human Health' } },
  ],

  nextSteps: [],
}
