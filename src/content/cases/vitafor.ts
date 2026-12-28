import type { CaseStudy } from './types'

// Case Vitafor. Convenções de texto e de imagem: types.ts e public/images/cases/README.md.
export const vitafor: CaseStudy = {
  slug: 'vitafor',
  // Em revisão: abre por URL, mas não indexa nem entra no sitemap. Apagar esta linha publica.
  draft: true,
  client: {
    name: 'Vitafor',
    domain: 'vitafor.com.br',
    logo: '/images/partners/vitafor.svg',
  },
  since: 2023,
  publishedAt: '2026-12-28',

  meta: {
    title: { pt: 'Case Vitafor: parceria desde 2023' },
    description: {
      pt: 'Projeto da Sanders, agência responsável pela Vitafor, com a dup.agency na parte técnica da loja em VTEX IO desde 2023.',
    },
  },

  hero: {
    eyebrow: { pt: 'com a Sanders · desde 2023' },
    titleGradient: 'Vitafor',
    title: '',
    description: {
      pt: 'A Sanders é a agência responsável pela Vitafor e convidou a dup pro projeto. Ela cuida do crescimento da marca, e a gente cuida da parte técnica da loja.',
    },
    stats: [
      { value: { pt: 'VTEX' }, label: { pt: 'Plataforma' }, gradient: true },
      { value: { pt: 'Sanders' }, label: { pt: 'Agência responsável' } },
      { value: { pt: 'Evolução técnica' }, label: { pt: 'Nosso papel' } },
    ],
  },

  resumo: {
    title: { pt: 'Suplemento\n**com indicação**' },
    lead: {
      pt: 'A Vitafor é uma marca brasileira de suplementos, muito presente na prescrição de nutricionistas e médicos.',
    },
    body: {
      pt: 'A loja atende quem já sabe o que veio buscar, quem assina e o profissional que prescreve. São jornadas bem diferentes dentro do mesmo catálogo.',
    },
    chips: [{ pt: 'Suplementos' }, { pt: 'VTEX IO' }, { pt: 'Prescritores' }, { pt: 'Com a Sanders' }],
  },

  inicio: {
    statement: {
      pt: 'A Sanders nos convidou pra somar conhecimento técnico e **trazer segurança pra loja**, enquanto ela foca no crescimento da marca.',
    },
    body: {
      pt: 'Cada time no que faz de melhor. A estratégia e a marca ficam com a Sanders, e a evolução técnica da loja anda junto, sem parar a operação.',
    },
  },

  milestones: [
    {
      year: '2023 · 24',
      tag: { pt: 'Evolução' },
      title: { pt: 'Preço de prescritor e base da loja' },
      description: {
        pt: 'Preço e selos próprios para quem compra com indicação, compre junto, página de ofertas com contador, linha do tempo da marca e perguntas frequentes.',
      },
      result: { pt: 'Quem chega por um profissional já vê o preço certo na página.' },
    },
    {
      year: '2025',
      tag: { pt: 'Evolução' },
      title: { pt: 'Página de produto e SEO' },
      description: {
        pt: 'Botão de compra sempre visível, produtos similares, textos e perguntas frequentes nas categorias, paginação no lugar da rolagem infinita e popups ligados à ferramenta de e-mail.',
      },
      result: { pt: 'Loja mais fácil de encontrar e compra sempre à mão.' },
    },
    {
      year: '2026',
      tag: { pt: 'Projeto + Evolução' },
      title: { pt: 'Do minicart ao checkout' },
      description: {
        pt: 'Checkout novo, com cupom de prescritor, e minicart novo, com régua de frete grátis e sugestão de produtos.',
      },
      result: { pt: 'O fim da compra redesenhado de ponta a ponta.' },
    },
    {
      year: '2026',
      tag: { pt: 'Projeto + Evolução' },
      title: { pt: 'Categoria, institucionais e fidelidade' },
      description: {
        pt: 'Nova página de categoria, páginas sobre a marca, qualidade e conduta refeitas, programa de fidelidade e verificação de autenticidade do produto.',
      },
      result: { pt: 'Mais clareza pra escolher e mais motivo pra voltar.' },
    },
    {
      year: '2026',
      tag: { pt: 'Evolução' },
      title: { pt: 'Velocidade e busca' },
      description: {
        pt: 'Rodadas mensais de performance, limpeza do que a loja não usava mais e busca que sugere produtos já com o preço de cada cliente.',
      },
      result: { pt: 'Loja mais leve, com menos passos entre procurar e encontrar.' },
    },
  ],

  gallery: [
    { caption: { pt: 'Página de produto da Vitafor' } },
    { caption: { pt: 'Vitrine de mais vendidos na home da Vitafor' } },
  ],

  nextSteps: [],
}
