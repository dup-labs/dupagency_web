import type { CaseStudy } from './types'

// Case SodaStream. Convenções de texto e de imagem: types.ts e public/images/cases/README.md.
export const sodastream: CaseStudy = {
  slug: 'sodastream',
  // Em revisão: abre por URL, mas não indexa nem entra no sitemap. Apagar esta linha publica.
  draft: true,
  client: {
    name: 'SodaStream',
    domain: 'sodastream.com.br',
    logo: '/images/partners/sodastream.svg',
  },
  since: 2022,
  publishedAt: '2026-12-28',

  meta: {
    title: { pt: 'Case SodaStream: parceria desde 2022' },
    description: {
      pt: 'Migração para VTEX IO em sete etapas e troca de cilindro explicada até o checkout: a parceria da dup.agency com a SodaStream desde 2022.',
    },
  },

  hero: {
    eyebrow: { pt: 'parceria desde 2022' },
    titleGradient: 'Soda',
    title: 'Stream',
    description: {
      pt: 'Água com gás feita em casa. A gente acompanha a loja da SodaStream desde 2022 e conduziu a migração dela para VTEX IO.',
    },
    stats: [
      { value: { pt: 'VTEX' }, label: { pt: 'Plataforma' }, gradient: true },
      { value: { pt: '2022' }, label: { pt: 'Início' } },
      { value: { pt: 'Evolução' }, label: { pt: 'Escopo' } },
    ],
  },

  resumo: {
    title: { pt: 'Um produto\nque **continua**\ndepois da compra' },
    lead: {
      pt: 'A SodaStream é a marca das máquinas que gaseificam água em casa. No Brasil, a operação é da MCassab.',
    },
    body: {
      pt: 'A máquina é só o começo. Depois vem a troca de cilindro, que tem regra própria: qual serve em cada máquina e como devolver o vazio. A loja precisa explicar isso muito bem.',
    },
    chips: [{ pt: 'Casa e cozinha' }, { pt: 'VTEX IO' }, { pt: 'Recompra' }, { pt: 'Migração' }],
  },

  inicio: {
    statement: {
      pt: 'O ponto mais sensível da loja é **o cilindro**: é a recompra, e é onde aparece a dúvida.',
    },
    body: {
      pt: 'Por isso ele passou por melhorias desde o começo da parceria e ganhou atenção especial na loja nova.',
    },
  },

  milestones: [
    {
      year: '2023 · 24',
      tag: { pt: 'Evolução' },
      title: { pt: 'Cilindro mais fácil de comprar' },
      description: {
        pt: 'Ajustes na página de produto dos cilindros, menu, vídeo na home e informações de troca levadas até o checkout.',
      },
      result: { pt: 'As regras da troca mais claras em toda a jornada.' },
    },
    {
      year: '2026',
      tag: { pt: 'Projeto' },
      title: { pt: 'Migração para VTEX IO' },
      description: {
        pt: 'Reconstrução da loja sobre a tecnologia mais nova da plataforma, dividida em sete etapas de abril a outubro.',
      },
      result: { pt: 'Loja nova no ar, entregue por partes e com acompanhamento de perto.' },
    },
    {
      year: '2026',
      tag: { pt: 'Evolução' },
      title: { pt: 'Suporte e campanhas' },
      description: {
        pt: 'Página de suporte, orientação de troca de cilindro no checkout e banners sazonais.',
      },
      result: { pt: 'Quem já tem a máquina encontra ajuda sem precisar procurar.' },
    },
  ],

  gallery: [
    { caption: { pt: 'Página de produto de cilindro da SodaStream' } },
    { caption: { pt: 'Entradas de máquinas e cilindros na home da SodaStream' } },
  ],

  nextSteps: [],
}
