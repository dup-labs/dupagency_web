import type { CaseStudy } from './types'

// Case FOM. Convenções de texto e de imagem: types.ts e public/images/cases/README.md.
export const fom: CaseStudy = {
  slug: 'fom',
  // Em revisão: abre por URL, mas não indexa nem entra no sitemap. Apagar esta linha publica.
  draft: true,
  client: {
    name: 'FOM',
    domain: 'fom.com.br',
    logo: '/images/partners/fom.svg',
  },
  since: 2026,
  publishedAt: '2026-12-28',

  meta: {
    title: { pt: 'Case FOM: parceria desde 2026' },
    description: {
      pt: 'Menu, categorias, catálogos de mídia e páginas novas em menos de um ano: a evolução contínua da loja da FOM com a dup.agency.',
    },
  },

  hero: {
    eyebrow: { pt: 'parceria desde 2026' },
    titleGradient: 'FOM',
    title: '',
    description: {
      pt: 'Almofadas que todo mundo quer apertar. Desde 2026, a gente cuida da evolução da loja da FOM em VTEX, da navegação às páginas de campanha.',
    },
    stats: [
      { value: { pt: 'VTEX' }, label: { pt: 'Plataforma' }, gradient: true },
      { value: { pt: '*+*50' }, label: { pt: 'Entregas' } },
      { value: { pt: 'Evolução' }, label: { pt: 'Escopo' } },
    ],
  },

  resumo: {
    title: { pt: 'Conforto\nque **virou marca**' },
    lead: {
      pt: 'A FOM nasceu em 2004 e ficou conhecida pelas almofadas ergonômicas de micropérolas. Vende no online e em franquias.',
    },
    body: {
      pt: 'Tem produto pra viagem, pra casa, pra dormir, pra bebê e pra presente. O trabalho é fazer cada pessoa chegar rápido na parte da loja que interessa pra ela.',
    },
    chips: [{ pt: 'Casa e bem-estar' }, { pt: 'VTEX IO' }, { pt: 'Evolução contínua' }, { pt: 'Franquias' }],
  },

  inicio: {
    statement: {
      pt: 'A parceria começou em 2026 pelo que a pessoa usa primeiro: **busca, menu e categoria**.',
    },
    body: {
      pt: 'Com a navegação resolvida, entraram as páginas novas, os catálogos de mídia e as ferramentas de campanha.',
    },
  },

  milestones: [
    {
      year: 'mar · mai 2026',
      tag: { pt: 'Evolução' },
      title: { pt: 'Busca e categoria novas' },
      description: {
        pt: 'Ajustes na busca, atendimento por WhatsApp e uma nova página de categoria.',
      },
      result: { pt: 'Mais fácil de achar o produto e de pedir ajuda.' },
    },
    {
      year: 'jun · jul 2026',
      tag: { pt: 'Evolução' },
      title: { pt: 'Menu novo e catálogos' },
      description: {
        pt: 'Novo menu, categorias reorganizadas com os redirecionamentos certos e catálogos para Meta, Pinterest e Google.',
      },
      result: { pt: 'Mesma organização dentro da loja e nos canais de mídia.' },
    },
    {
      year: 'ago 2026',
      tag: { pt: 'Projeto + Evolução' },
      title: { pt: 'FOM Lab e vendas corporativas' },
      description: {
        pt: 'Página do FOM Lab e página para empresas, com formulário de contato.',
      },
      result: { pt: 'A marca ganhou espaço pra contar o que cria e pra vender em volume.' },
    },
    {
      year: 'set · nov 2026',
      tag: { pt: 'Evolução' },
      title: { pt: 'Ferramentas de campanha' },
      description: {
        pt: 'Aviso de reposição, barra de benefícios, banner editável, régua de brindes, vitrine com contador e destaque no menu.',
      },
      result: { pt: 'O time monta a promoção e a loja responde.' },
    },
  ],

  gallery: [
    { caption: { pt: 'Página de produto da FOM' } },
    { caption: { pt: 'Vitrines de produto na home da FOM' } },
  ],

  testimonial: {
    quote: {
      pt: 'Minha experiência com a Dup Agency é de parceria total. Cada entrega, projeto e melhorias foram sempre entregues com agilidade e excelência. Quando entrei na FOM, **fiz questão de trazê-los para me apoiar no novo projeto**, para trazer inovação e crescimento da performance. Muito obrigada por toda a dedicação de vocês!',
    },
    author: 'Vivian',
    role: { pt: 'Especialista de e-commerce · FOM' },
  },

  nextSteps: [],
}
