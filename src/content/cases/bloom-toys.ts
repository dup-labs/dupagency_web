import type { CaseStudy } from './types'

// Case Bloom Toys. Convenções de texto e de imagem: types.ts e public/images/cases/README.md.
export const bloomToys: CaseStudy = {
  slug: 'bloom-toys',
  // Em revisão: abre por URL, mas não indexa nem entra no sitemap. Apagar esta linha publica.
  draft: true,
  client: {
    name: 'Bloom Toys',
    domain: 'bloomtoys.com.br',
  },
  since: 2022,
  publishedAt: '2026-12-28',

  meta: {
    title: { pt: 'Case Bloom Toys: parceria desde 2022' },
    description: {
      pt: 'De loja LOL a Bloom Toys: projeto em VTEX IO, rebranding e evolução contínua com a dup.agency.',
    },
  },

  hero: {
    eyebrow: { pt: 'parceria desde 2022' },
    titleGradient: 'Bloom',
    title: 'Toys',
    description: {
      pt: 'Uma loja de brinquedos que mudou de nome sem perder o ritmo. A gente cuidou da loja em VTEX IO e da virada de MGA para Bloom Toys.',
    },
    stats: [
      { value: { pt: 'VTEX' }, label: { pt: 'Plataforma' }, gradient: true },
      { value: { pt: '2022' }, label: { pt: 'Início' } },
      { value: { pt: 'Evolução' }, label: { pt: 'Escopo' } },
    ],
  },

  resumo: {
    title: { pt: 'Nova marca,\n**mesma loja**\nfuncionando' },
    lead: {
      pt: 'A Bloom Toys é a nova fase da antiga MGA Store: uma loja de brinquedos com LOL Surprise, Rainbow High, Pokémon, LEGO e outras marcas.',
    },
    body: {
      pt: 'É um público que acompanha lançamento de perto e corre quando chega coleção nova. A loja precisa dar destaque pra cada marca e aguentar a procura.',
    },
    chips: [{ pt: 'Brinquedos' }, { pt: 'VTEX IO' }, { pt: 'Rebranding' }, { pt: 'Lançamentos' }],
  },

  inicio: {
    statement: {
      pt: 'Tudo começou com a **loja da LOL Surprise**. Em 2026, ela ganhou nome e identidade novos.',
    },
    body: {
      pt: 'Como a base já era nossa conhecida, a troca de marca aconteceu em cima dela, sem precisar reconstruir a loja.',
    },
  },

  milestones: [
    {
      year: '2024',
      tag: { pt: 'Projeto' },
      title: { pt: 'Loja LOL em VTEX IO' },
      description: {
        pt: 'Projeto da loja da marca, seguido por uma rodada de evolução e novos e-mails de pedido.',
      },
      result: { pt: 'Uma base flexível, que serviu pra tudo o que veio depois.' },
    },
    {
      year: '2026',
      tag: { pt: 'Projeto + Evolução' },
      title: { pt: 'De MGA para Bloom Toys' },
      description: {
        pt: 'Rebranding da loja: logo, cabeçalho e e-mails com a identidade nova.',
      },
      result: { pt: 'Nome novo em toda a comunicação, com a loja no ar.' },
    },
    {
      year: '2026',
      tag: { pt: 'Evolução' },
      title: { pt: 'Lançamentos com controle' },
      description: {
        pt: 'Limite de unidades por pedido e medição mais completa das vendas.',
      },
      result: { pt: 'Lançamento concorrido chega pra mais gente.' },
    },
  ],

  gallery: [
    { caption: { pt: 'Página da linha Grossmos na Bloom Toys' } },
    { caption: { pt: 'Vitrine de lançamentos na home da Bloom Toys' } },
  ],

  nextSteps: [],
}
