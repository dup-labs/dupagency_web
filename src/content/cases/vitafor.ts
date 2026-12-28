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
  since: 2025,
  publishedAt: '2026-12-28',

  meta: {
    title: { pt: 'Case Vitafor: parceria desde 2025' },
    description: {
      pt: 'Checkout, categorias, minicart e fidelidade: a evolução contínua da loja da Vitafor em VTEX IO com a dup.agency.',
    },
  },

  hero: {
    eyebrow: { pt: 'parceria desde 2025' },
    titleGradient: 'Vitafor',
    title: '',
    description: {
      pt: 'Suplementos que chegam por indicação de quem entende. A gente evolui a loja da Vitafor em VTEX IO, da categoria ao checkout.',
    },
    stats: [
      { value: { pt: 'VTEX' }, label: { pt: 'Plataforma' }, gradient: true },
      { value: { pt: '2025' }, label: { pt: 'Início' } },
      { value: { pt: 'Evolução' }, label: { pt: 'Escopo' } },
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
    chips: [{ pt: 'Suplementos' }, { pt: 'VTEX IO' }, { pt: 'Assinatura' }, { pt: 'Prescritores' }],
  },

  inicio: {
    statement: {
      pt: 'O trabalho aqui é **etapa por etapa da compra**, sem parar a operação.',
    },
    body: {
      pt: 'Primeiro o conteúdo que ajuda a loja a ser encontrada. Depois o caminho inteiro até o pagamento.',
    },
  },

  milestones: [
    {
      year: '2025',
      tag: { pt: 'Evolução' },
      title: { pt: 'SEO e relacionamento' },
      description: {
        pt: 'Perguntas frequentes nas categorias, revisão de títulos, paginação no lugar da rolagem infinita e popups ligados à ferramenta de e-mail.',
      },
      result: { pt: 'Categorias com mais conteúdo e uma estrutura mais clara pra busca.' },
    },
    {
      year: '2026',
      tag: { pt: 'Projeto + Evolução' },
      title: { pt: 'Do minicart ao checkout' },
      description: {
        pt: 'Checkout novo e minicart novo, com régua de frete grátis e sugestão de produtos.',
      },
      result: { pt: 'O fim da compra redesenhado de ponta a ponta.' },
    },
    {
      year: '2026',
      tag: { pt: 'Projeto + Evolução' },
      title: { pt: 'Categoria, institucionais e fidelidade' },
      description: {
        pt: 'Nova página de categoria, institucionais refeitas, página do programa de fidelidade e verificação de autenticidade do produto.',
      },
      result: { pt: 'Mais clareza pra escolher e mais motivo pra voltar.' },
    },
    {
      year: '2026',
      tag: { pt: 'Evolução' },
      title: { pt: 'Rotina de performance' },
      description: {
        pt: 'Acompanhamento mensal de velocidade e uma rodada dedicada de experiência e conversão.',
      },
      result: { pt: 'Velocidade virou rotina.' },
    },
  ],

  gallery: [
    { caption: { pt: 'Página de produto da Vitafor' } },
    { caption: { pt: 'Vitrine de mais vendidos na home da Vitafor' } },
  ],

  nextSteps: [],
}
