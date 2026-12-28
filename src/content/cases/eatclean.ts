import type { CaseStudy } from './types'

// Case EatClean. Convenções de texto e de imagem: types.ts e public/images/cases/README.md.
export const eatclean: CaseStudy = {
  slug: 'eatclean',
  // Em revisão: abre por URL, mas não indexa nem entra no sitemap. Apagar esta linha publica.
  draft: true,
  client: {
    name: 'EatClean',
    domain: 'eatclean.com.br',
    logo: '/images/partners/eatclean.svg',
  },
  since: 2023,
  until: 2026,
  publishedAt: '2026-12-28',

  meta: {
    title: { pt: 'Case EatClean: parceria de 2023 a 2026' },
    description: {
      pt: 'Loja em VTEX, integração, catálogo e rebranding: a parceria da dup.agency com a EatClean, de 2023 a 2026.',
    },
  },

  hero: {
    eyebrow: { pt: 'parceria 2023 - 2026' },
    titleGradient: 'Eat',
    title: 'Clean',
    description: {
      pt: 'Alimentação vegana e prática, com loja própria em VTEX. Uma parceria que foi da estrutura inicial ao rebranding da marca.',
    },
    stats: [
      { value: { pt: 'VTEX' }, label: { pt: 'Plataforma' }, gradient: true },
      { value: { pt: '*+*50' }, label: { pt: 'Entregas' } },
      { value: { pt: 'Projeto*+*Evolução' }, label: { pt: 'Escopo' } },
    ],
  },

  resumo: {
    title: { pt: 'Comer bem,\n**sem complicar**' },
    lead: {
      pt: 'A EatClean é uma marca de suplementos e alimentos veganos da Dux Company.',
    },
    body: {
      pt: 'Dividir a estrutura com uma marca irmã acelera muita coisa, mas cada loja precisa ter a própria cara, o próprio catálogo e as próprias regras.',
    },
    chips: [{ pt: 'Alimentação vegana' }, { pt: 'VTEX IO' }, { pt: 'Rebranding' }, { pt: 'Dux Company' }],
  },

  inicio: {
    statement: {
      pt: 'A ideia era aproveitar o que já funcionava na marca irmã e **dar vida própria** à EatClean.',
    },
    body: {
      pt: 'A gente cuidou da operação completa da loja: integração, catálogo, visual, pagamento e páginas institucionais.',
    },
  },

  milestones: [
    {
      year: '2024',
      tag: { pt: 'Projeto' },
      title: { pt: 'A loja da EatClean em VTEX' },
      description: {
        pt: 'Estrutura da conta, integração com o sistema de gestão, catálogo, visual, pagamento e páginas institucionais.',
      },
      result: { pt: 'Loja própria, aproveitando a base que já existia no grupo.' },
    },
    {
      year: '2024',
      tag: { pt: 'Evolução' },
      title: { pt: 'Checkout e atendimento' },
      description: {
        pt: 'Ajustes no checkout, cadastro ligado à ferramenta de relacionamento e botão de atendimento na loja.',
      },
      result: { pt: 'Ajuda por perto na hora de fechar a compra.' },
    },
    {
      year: '2025',
      tag: { pt: 'Evolução' },
      title: { pt: 'Compra mais rápida e cashback' },
      description: {
        pt: 'Botão de compra direto na vitrine, cashback no checkout, sugestão de produtos antes do pagamento e nova central de atendimento.',
      },
      result: { pt: 'Menos cliques pra comprar e mais motivo pra voltar.' },
    },
    {
      year: '2026',
      tag: { pt: 'Projeto + Evolução' },
      title: { pt: 'Migração e marca nova' },
      description: {
        pt: 'Migração da loja em quatro etapas junto com o rebranding, com e-mails de pedido e central de ajuda na identidade nova.',
      },
      result: { pt: 'Marca nova presente da home ao e-mail de entrega.' },
    },
  ],

  gallery: [],

  nextSteps: [],
}
