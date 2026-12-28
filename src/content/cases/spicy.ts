import type { CaseStudy } from './types'

// Case Spicy. Convenções de texto e de imagem: types.ts e public/images/cases/README.md.
export const spicy: CaseStudy = {
  slug: 'spicy',
  // Em revisão: abre por URL, mas não indexa nem entra no sitemap. Apagar esta linha publica.
  draft: true,
  client: {
    name: 'Spicy',
    domain: 'spicy.com.br',
    logo: '/images/partners/spicy.svg',
  },
  since: 2022,
  publishedAt: '2026-12-28',

  meta: {
    title: { pt: 'Case Spicy: parceria desde 2022' },
    description: {
      pt: 'Conteúdo, busca de lojas por CEP, performance e SEO: a evolução contínua da loja da Spicy com a dup.agency desde 2022.',
    },
  },

  hero: {
    eyebrow: { pt: 'parceria desde 2022' },
    titleGradient: 'Spicy',
    title: '',
    description: {
      pt: 'Tudo pra cozinha, da taça à batedeira. Desde 2022 a gente evolui a loja da Spicy em VTEX, ligando catálogo, conteúdo e lojas físicas.',
    },
    stats: [
      { value: { pt: 'VTEX' }, label: { pt: 'Plataforma' }, gradient: true },
      { value: { pt: '*+*150' }, label: { pt: 'Entregas' } },
      { value: { pt: 'Evolução' }, label: { pt: 'Escopo' } },
    ],
  },

  resumo: {
    title: { pt: 'A cozinha\ncomo lugar\n**de encontro**' },
    lead: {
      pt: 'A Spicy nasceu em 1996 e é referência em utensílios e eletros de cozinha. Faz parte da MCassab.',
    },
    body: {
      pt: 'O catálogo vai de copo a forno e reúne marcas que o cliente já conhece pelo nome. E a compra pode começar no site e terminar na loja física, com retirada.',
    },
    chips: [{ pt: 'Casa e cozinha' }, { pt: 'VTEX IO' }, { pt: 'Lojas físicas' }, { pt: 'Conteúdo' }],
  },

  inicio: {
    statement: {
      pt: 'Aqui o trabalho é **evolução contínua**: melhoria toda hora, sem parar a loja pra refazer tudo.',
    },
    body: {
      pt: 'Cada ano teve um foco. Primeiro as ferramentas de venda, depois informação de produto, conteúdo e, agora, busca e experiência.',
    },
  },

  milestones: [
    {
      year: '2023',
      tag: { pt: 'Evolução' },
      title: { pt: 'Ferramentas de venda' },
      description: {
        pt: 'Compartilhamento de carrinho com código de vendedor, barra de frete grátis, cashback, avaliações e vídeo na home.',
      },
      result: { pt: 'Loja física e online trabalhando na mesma venda.' },
    },
    {
      year: '2024',
      tag: { pt: 'Evolução' },
      title: { pt: 'Mais informação pra decidir' },
      description: {
        pt: 'Avaliações de clientes, preço no Pix, compre junto, página de lojas, página da Grill Academy e e-mails de carrinho e reposição.',
      },
      result: { pt: 'O cliente encontra o que precisa sem sair da página.' },
    },
    {
      year: '2025',
      tag: { pt: 'Evolução' },
      title: { pt: 'Conteúdo e velocidade' },
      description: {
        pt: 'Rodada de performance, blog, stories e conteúdo em destaque na página de produto.',
      },
      result: { pt: 'Uma loja que ensina a usar, além de vender.' },
    },
    {
      year: '2026',
      tag: { pt: 'Evolução' },
      title: { pt: 'Busca, lojas e experiência' },
      description: {
        pt: 'Busca de loja por CEP, produtos similares, ajustes de SEO, página da Illy, vídeo no carrossel e uma rodada dedicada de experiência de compra.',
      },
      result: { pt: 'Mais caminhos pra chegar no produto e na loja mais perto.' },
    },
  ],

  gallery: [
    { caption: { pt: 'Página de produto da Spicy' } },
    { caption: { pt: 'Navegação por categoria na home da Spicy' } },
  ],

  testimonial: {
    quote: {
      pt: 'A relação de confiança construída ao longo do tempo é um dos grandes valores da parceria e flui de forma muito positiva e natural. Desde as demandas mais simples até grandes projetos, a troca constante de ideias nos ajuda a tomar decisões e **nos deixa seguros sobre a entrega e a execução**.',
    },
    author: 'Gian Pedrosa',
    role: { pt: 'Analista de Projetos E-commerce · Spicy' },
  },

  nextSteps: [],
}
