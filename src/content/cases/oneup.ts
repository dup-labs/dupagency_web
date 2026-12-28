import type { CaseStudy } from './types'

// Case OneUp. Convenções de texto e de imagem: types.ts e public/images/cases/README.md.
export const oneup: CaseStudy = {
  slug: 'oneup',
  // Em revisão: abre por URL, mas não indexa nem entra no sitemap. Apagar esta linha publica.
  draft: true,
  client: {
    name: 'OneUp',
    domain: 'oneup.com.br',
    logo: '/images/partners/oneup.webp',
  },
  since: 2022,
  publishedAt: '2026-12-28',

  meta: {
    title: { pt: 'Case OneUp: parceria desde 2022' },
    description: {
      pt: 'Loja nova em VTEX IO, venda assistida por vendedoras e evolução contínua: a parceria da dup.agency com a grife feminina OneUp desde 2022.',
    },
  },

  hero: {
    eyebrow: { pt: 'parceria desde 2022' },
    titleGradient: 'OneUp',
    title: '',
    description: {
      pt: 'Moda feminina de luxo com loja nova em VTEX IO. A mesma sofisticação da marca, com a tecnologia trabalhando a favor de quem compra e de quem vende.',
    },
    stats: [
      { value: { pt: 'VTEX' }, label: { pt: 'Plataforma' }, gradient: true },
      { value: { pt: '*+*100' }, label: { pt: 'Entregas' } },
      { value: { pt: 'Projeto*+*Evolução' }, label: { pt: 'Escopo' } },
    ],
  },

  resumo: {
    title: { pt: 'Grife de 1976,\nloja no ritmo\n**de hoje**' },
    lead: {
      pt: 'A OneUp é uma grife brasileira de moda feminina fundada em 1976, uma das mais tradicionais do segmento de luxo no país.',
    },
    body: {
      pt: 'A venda aqui tem um lado muito humano: a vendedora faz parte da compra, inclusive no online. A loja precisa valorizar a peça, funcionar bem no celular e dar ferramenta pra esse atendimento.',
    },
    chips: [{ pt: 'Moda feminina' }, { pt: 'VTEX IO' }, { pt: 'Venda assistida' }, { pt: 'Luxo' }],
  },

  inicio: {
    statement: {
      pt: 'Antes da loja nova, a gente **arrumou a casa**: checkout, filtros, vitrine e o código que liga cada venda à vendedora.',
    },
    body: {
      pt: 'Conhecer a operação por dentro primeiro fez diferença. Quando chegou a hora do projeto novo, o time já sabia o que não podia se perder no caminho.',
    },
  },

  milestones: [
    {
      year: '2022',
      tag: { pt: 'Evolução' },
      title: { pt: 'Vídeo e atendimento na vitrine' },
      description: {
        pt: 'Vídeo nos banners, na vitrine e na página de produto, banner de filtro por tamanho, código de vendedora e home de Natal.',
      },
      result: { pt: 'A peça em movimento e a vendedora presente na compra online.' },
    },
    {
      year: '2023',
      tag: { pt: 'Evolução' },
      title: { pt: 'Checkout, filtros e vitrine com vídeo' },
      description: {
        pt: 'Revisão do checkout, melhoria dos filtros, vídeo na vitrine, código de vendedora e as ações mensais de aniversário.',
      },
      result: { pt: 'Compra mais direta e vendedora reconhecida em cada pedido.' },
    },
    {
      year: '2023',
      tag: { pt: 'Evolução' },
      title: { pt: 'Pedido na palma da mão' },
      description: {
        pt: 'Atendimento automático no WhatsApp para consultar pedido, código de rastreio, código de barras e retirada em loja.',
      },
      result: { pt: 'A cliente acompanha a compra sem precisar esperar alguém responder.' },
    },
    {
      year: '2024',
      tag: { pt: 'Projeto' },
      title: { pt: 'A loja nova' },
      description: {
        pt: 'Projeto completo em VTEX IO, com home animada, compre junto e fluxo de vendedora pensado desde o começo. Aviso de reposição e e-mails de pedido também foram refeitos.',
      },
      result: { pt: 'Loja nova no ar no segundo semestre, com a cara da marca.' },
    },
    {
      year: '2025',
      tag: { pt: 'Evolução' },
      title: { pt: 'Evolução mês a mês' },
      description: {
        pt: 'Vídeo na página de produto, página de tecidos, compre o look revisto, pop-up de primeira compra e página de Black Friday.',
      },
      result: { pt: 'A loja acompanha o calendário da moda sem precisar de um novo projeto.' },
    },
    {
      year: '2026',
      tag: { pt: 'Evolução' },
      title: { pt: 'Vendedoras, velocidade e recuperação' },
      description: {
        pt: 'Novo layout para as vendedoras, rodada de performance e nova régua de carrinho abandonado.',
      },
      result: { pt: 'Mais apoio pra quem atende e pra quem deixou a compra no meio.' },
    },
  ],

  gallery: [
    { caption: { pt: 'Página de produto da OneUp' } },
    { caption: { pt: 'Categorias e novidades na home da OneUp' } },
  ],

  testimonial: {
    quote: {
      pt: 'O trabalho é de excelência. São extremamente ágeis, entendem rapidamente a criticidade de cada demanda e, acima de tudo, **pensam sempre na experiência do cliente final**. É uma parceria de alto nível, baseada em confiança e entrega consistente.',
    },
    author: 'Rodrigo Schenkman',
    role: { pt: 'CEO · OneUp' },
  },

  nextSteps: [],
}
