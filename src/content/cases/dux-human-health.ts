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
      pt: 'Suplementos de alta performance em VTEX. Uma parceria de 2020 a 2026, com um time sênior do suporte do dia a dia ao projeto da loja nova.',
    },
    stats: [
      { value: { pt: 'VTEX' }, label: { pt: 'Plataforma' }, gradient: true },
      { value: { pt: '2020 - 2026' }, label: { pt: 'Período' } },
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
    chips: [{ pt: 'Suplementos' }, { pt: 'VTEX IO' }, { pt: 'Prescritores' }, { pt: 'Campanhas' }],
  },

  inicio: {
    statement: {
      pt: 'A DUX precisava de **suporte firme no dia a dia** e de fôlego pra construir a próxima versão da loja.',
    },
    body: {
      pt: 'A gente cuidou das duas frentes. O que aparecia na operação virava aprendizado pro projeto novo.',
    },
  },

  milestones: [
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
        pt: 'Projeto completo, no ar em setembro, com home sazonal e minicart com régua de brindes.',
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
      year: '2026',
      tag: { pt: 'Evolução' },
      title: { pt: 'Conteúdo e lançamentos' },
      description: {
        pt: 'Dados estruturados, perguntas frequentes nas categorias, compre junto e aviso de lançamento.',
      },
      result: { pt: 'Produto mais fácil de encontrar e de entender.' },
    },
  ],

  gallery: [],

  nextSteps: [],
}
