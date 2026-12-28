import type { CaseStudy } from './types'

// Case Bennemann. Convenções de texto e de imagem: types.ts e public/images/cases/README.md.
export const bennemann: CaseStudy = {
  slug: 'bennemann',
  client: {
    name: 'Bennemann',
    domain: 'bennemann.com.br',
    logo: '/images/partners/bennemann.svg',
  },
  since: 2021,
  until: 2026,
  publishedAt: '2026-12-28',

  meta: {
    title: { pt: 'Case Bennemann: parceria de 2021 a 2026' },
    description: {
      pt: 'Loja em VTEX IO com personalização de produto em couro: a parceria da dup.agency com a Bennemann, de 2021 a 2026.',
    },
  },

  hero: {
    eyebrow: { pt: 'parceria 2021 - 2026' },
    titleGradient: 'Bennemann',
    title: '',
    description: {
      pt: 'Mochilas, pastas e acessórios em couro legítimo, feitos no Rio Grande do Sul. Construímos a loja em VTEX IO e a personalização que leva o nome do cliente até a peça.',
    },
    stats: [
      { value: { pt: 'VTEX' }, label: { pt: 'Plataforma' }, gradient: true },
      { value: { pt: '*+*150' }, label: { pt: 'Entregas' } },
      { value: { pt: 'Projeto*+*Evolução' }, label: { pt: 'Escopo' } },
    ],
  },

  resumo: {
    title: { pt: 'Couro legítimo,\n**feito aqui**' },
    lead: {
      pt: 'A Bennemann é uma marca gaúcha criada em 2002, com design autoral e produção própria em couro.',
    },
    body: {
      pt: 'É um produto de detalhe: cor, textura, medida, gravação. A loja precisava mostrar tudo isso e deixar o cliente personalizar a peça sem ter que chamar ninguém.',
    },
    chips: [{ pt: 'Couro' }, { pt: 'VTEX IO' }, { pt: 'Personalização' }, { pt: 'Produção brasileira' }],
  },

  inicio: {
    statement: {
      pt: 'O projeto da loja nova partiu de uma pergunta simples: como **levar o cuidado da peça pra tela**?',
    },
    body: {
      pt: 'A resposta passou por fotos grandes, cores visíveis já na vitrine e a gravação de nome ou logo dentro da própria página de produto.',
    },
  },

  milestones: [
    {
      year: '2021 · 22',
      tag: { pt: 'Evolução' },
      title: { pt: 'Calendário comercial em dia' },
      description: {
        pt: 'Black Friday, Cyber Monday, Dia das Mães e Pais, compre e ganhe, promoções de frete e Pix, além de vídeo na página de produto e personalização com logo.',
      },
      result: { pt: 'Campanha no ar no dia combinado, com menu, preço e frete acompanhando.' },
    },
    {
      year: '2023 · 24',
      tag: { pt: 'Projeto' },
      title: { pt: 'Loja nova em VTEX IO' },
      description: {
        pt: 'Projeto da loja com cores na vitrine, avaliações de clientes e personalização direto na página de produto.',
      },
      result: { pt: 'O cliente escolhe a cor, escreve o que quer gravar e compra na mesma tela.' },
    },
    {
      year: '2024',
      tag: { pt: 'Evolução' },
      title: { pt: 'Franquias, garantia e novas lojas' },
      description: {
        pt: 'Página de franquias com formulário, página de garantia, vídeo de produto, kits, selo de pré-lançamento e novos endereços na página de lojas.',
      },
      result: { pt: 'A loja online também abre caminho pra quem quer ser parceiro da marca.' },
    },
    {
      year: '2025',
      tag: { pt: 'Evolução' },
      title: { pt: 'A história da marca na loja' },
      description: {
        pt: 'Página Sobre Nós, página sobre o couro, lojas físicas, personalizados, coleções de Namorados e Pais e o destaque Produzido no Brasil.',
      },
      result: { pt: 'Quem compra entende de onde a peça vem.' },
    },
    {
      year: '2026',
      tag: { pt: 'Evolução' },
      title: { pt: 'Cashback e campanhas' },
      description: {
        pt: 'Cashback, nova página institucional e campanhas do calendário.',
      },
      result: { pt: 'Loja evoluindo até o fim da parceria.' },
    },
  ],

  gallery: [
    { caption: { pt: 'Página de produto com personalização da Bennemann' } },
    { caption: { pt: 'Mais vendidos na home da Bennemann' } },
    { caption: { pt: 'Categoria de mochilas da Bennemann' } },
    { caption: { pt: 'Página de personalizados corporativos da Bennemann' } },
  ],

  testimonial: {
    quote: {
      pt: 'Ótimos parceiros. Desenvolvimento, acompanhamento, evolução e suporte da loja online. Atendimento rápido e qualificado, sempre trazendo a visão técnica e de performance com dicas e orientações que trazem **segurança para a tomada de decisões**. Pontos fundamentais na parceria e para o bom desempenho do e-commerce.',
    },
    author: 'Eduardo Bennemann',
    role: { pt: 'Diretor E-commerce · Bennemann' },
  },

  nextSteps: [],
}
