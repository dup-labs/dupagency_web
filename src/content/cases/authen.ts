import type { CaseStudy } from './types'

// Case Authen. Convenções de texto e de imagem: types.ts e public/images/cases/README.md.
export const authen: CaseStudy = {
  slug: 'authen',
  // Em revisão: abre por URL, mas não indexa nem entra no sitemap. Apagar esta linha publica.
  draft: true,
  client: {
    name: 'Authen',
    domain: 'authen.com.br',
    logo: '/images/partners/authen.svg',
  },
  since: 2024,
  publishedAt: '2026-12-28',

  meta: {
    title: { pt: 'Case Authen: parceria desde 2024' },
    description: {
      pt: 'Lançamento da linha masculina, compra rápida por tamanho e loja dos Estados Unidos em Shopify: a parceria da dup.agency com a Authen desde 2024.',
    },
  },

  hero: {
    eyebrow: { pt: 'parceria desde 2024' },
    titleGradient: 'Authen',
    title: '',
    description: {
      pt: 'Roupa esportiva feita pra quem corre. A gente cuida da evolução da loja brasileira em VTEX e da loja dos Estados Unidos em Shopify.',
    },
    stats: [
      { value: { pt: 'VTEX*+*Shopify' }, label: { pt: 'Plataforma' }, gradient: true },
      { value: { pt: '2024' }, label: { pt: 'Início' } },
      { value: { pt: 'Projeto*+*Evolução' }, label: { pt: 'Escopo' } },
    ],
  },

  resumo: {
    title: { pt: 'Uma marca\nque nasceu pra\n**correr**' },
    lead: {
      pt: 'A Authen é uma marca brasileira de roupas esportivas tecnológicas, referência entre corredoras.',
    },
    body: {
      pt: 'O calendário é puxado: coleção nova, prova, data promocional. E quem corre sabe o que procura, então cor, tamanho e modelo precisam estar a poucos cliques.',
    },
    chips: [{ pt: 'Moda esportiva' }, { pt: 'VTEX' }, { pt: 'Shopify' }, { pt: 'Brasil + EUA' }],
  },

  inicio: {
    statement: {
      pt: 'Um dos primeiros desafios foi **abrir espaço pro masculino** sem tirar o lugar de quem já era da marca.',
    },
    body: {
      pt: 'A solução passou por duas homes, menu e filtros revistos. A pessoa escolhe por onde entrar e a loja acompanha.',
    },
  },

  milestones: [
    {
      year: '2025',
      tag: { pt: 'Projeto + Evolução' },
      title: { pt: 'O masculino chega na loja' },
      description: {
        pt: 'Homes separadas para feminino e masculino, com menu e filtros reorganizados para os dois públicos.',
      },
      result: { pt: 'Duas linhas na mesma loja, cada uma com a sua vitrine.' },
    },
    {
      year: '2025',
      tag: { pt: 'Evolução' },
      title: { pt: 'Compra rápida e pós-venda' },
      description: {
        pt: 'Escolha de tamanho direto na categoria, e-mails de rastreio, blog e preparação da loja para a Black Friday.',
      },
      result: { pt: 'Menos cliques até a sacola e mais informação depois da compra.' },
    },
    {
      year: '2025 · 26',
      tag: { pt: 'Projeto + Evolução' },
      title: { pt: 'Loja dos Estados Unidos' },
      description: {
        pt: 'Evolução da loja americana em Shopify: seleção de cor, coleção organizada por modelo e cor, página de produto no celular e medição.',
      },
      result: { pt: 'A marca vendendo em dois países, com o mesmo time cuidando das duas lojas.' },
    },
    {
      year: '2026',
      tag: { pt: 'Evolução' },
      title: { pt: 'Navegação e campanha' },
      description: {
        pt: 'Novo menu no celular, banner com chamada, página de cupons, contador e ajustes de SEO, além da home especial de Black Friday.',
      },
      result: { pt: 'Campanha no ar com a loja vestida pra ocasião.' },
    },
  ],

  gallery: [
    { caption: { pt: 'Página de produto da Authen' } },
    { caption: { pt: 'Entradas feminina e masculina na home da Authen' } },
  ],

  testimonial: {
    quote: {
      pt: 'Quase todo mundo fala de parceria, mas com vocês **isso realmente acontece no dia a dia!** Eu amo trabalhar com o time.. São ágeis, prestativos e sempre disponíveis quando a gente precisa. Dá uma tranquilidade enorme saber que posso confiar 100% no que vocês entregam. Isso faz muita diferença na rotina e no crescimento do nosso e-commerce.',
    },
    author: 'Helena Guimarães',
    role: { pt: 'Coordenadora de E-commerce · Authen' },
  },

  nextSteps: [],
}
