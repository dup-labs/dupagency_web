import type { CaseStudy } from './types'

// Case SharkNinja. Convenções de texto e de imagem: types.ts e public/images/cases/README.md.
export const sharkninja: CaseStudy = {
  slug: 'sharkninja',
  // Em revisão: abre por URL, mas não indexa nem entra no sitemap. Apagar esta linha publica.
  draft: true,
  client: {
    name: 'SharkNinja',
    domain: 'sharkninjabrasil.com.br',
    logo: '/images/partners/sharkninja.svg',
  },
  since: 2022,
  publishedAt: '2026-12-28',

  meta: {
    title: { pt: 'Case SharkNinja: parceria desde 2022' },
    description: {
      pt: 'Duas lojas que viraram uma só em VTEX IO: como a dup.agency uniu Shark e Ninja numa loja única e segue evoluindo a operação no Brasil.',
    },
  },

  hero: {
    eyebrow: { pt: 'parceria desde 2022' },
    titleGradient: 'Shark',
    title: 'Ninja',
    description: {
      pt: 'Duas marcas, uma loja. Beleza, cozinha e casa no mesmo lugar, em VTEX IO, depois de um projeto que juntou as operações de Shark e Ninja.',
    },
    stats: [
      { value: { pt: 'VTEX' }, label: { pt: 'Plataforma' }, gradient: true },
      { value: { pt: '*+*150' }, label: { pt: 'Entregas' } },
      { value: { pt: 'Projeto*+*Evolução' }, label: { pt: 'Escopo' } },
    ],
  },

  resumo: {
    title: { pt: 'Duas marcas\nfortes, **uma loja só**' },
    lead: {
      pt: 'A SharkNinja reúne a Ninja, de cozinha, e a Shark, de beleza e cuidados com a casa. No Brasil, a operação é da MCassab.',
    },
    body: {
      pt: 'São produtos que pedem explicação: o que faz, como usa, qual modelo escolher, qual voltagem. A página de produto tem um papel enorme na decisão de compra.',
    },
    chips: [{ pt: 'Eletroportáteis' }, { pt: 'Beleza' }, { pt: 'VTEX IO' }, { pt: 'Unificação de lojas' }],
  },

  inicio: {
    statement: {
      pt: 'Shark e Ninja começaram **em lojas separadas**. Com as marcas crescendo juntas, fez sentido trazer tudo pra um endereço só.',
    },
    body: {
      pt: 'A gente construiu as duas lojas, evoluiu as duas e depois cuidou da união. Conhecer cada uma por dentro deixou a mudança muito mais tranquila.',
    },
  },

  milestones: [
    {
      year: '2024',
      tag: { pt: 'Projeto' },
      title: { pt: 'Duas lojas em VTEX IO' },
      description: {
        pt: 'Projetos de Ninja e Shark, com carrinho novo, página de produto nova, e-mails e avaliações de clientes.',
      },
      result: { pt: 'Cada marca com a sua loja, em cima da mesma base técnica.' },
    },
    {
      year: '2025',
      tag: { pt: 'Evolução' },
      title: { pt: 'Página de produto que explica' },
      description: {
        pt: 'Descrições ricas, stories na página de produto, pré-venda, cashback e selos de destaque.',
      },
      result: { pt: 'Mais conteúdo pra ajudar na escolha, sem sair da página.' },
    },
    {
      year: '2026',
      tag: { pt: 'Projeto' },
      title: { pt: 'Shark e Ninja viram uma loja só' },
      description: {
        pt: 'Unificação das duas lojas e projeto de loja nova: vitrine, cabeçalho, home, página de produto e checkout.',
      },
      result: { pt: 'Uma navegação única pra beleza, cozinha e casa.' },
    },
    {
      year: '2026',
      tag: { pt: 'Evolução' },
      title: { pt: 'Refino depois da união' },
      description: {
        pt: 'Barra fixa de compra, produtos similares por cor e voltagem, avaliações unificadas, performance e e-mails de carrinho.',
      },
      result: { pt: 'A loja nova evoluindo desde a primeira semana.' },
    },
  ],

  gallery: [
    { caption: { pt: 'Lista de produtos Shark' } },
    { caption: { pt: 'Vitrines por ocasião de uso na home da SharkNinja' } },
  ],

  nextSteps: [],
}
