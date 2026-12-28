import type { CaseStudy } from './types'

// Case LEGO. Convenções de texto e de imagem: types.ts e public/images/cases/README.md.
export const lego: CaseStudy = {
  slug: 'lego',
  // Em revisão: abre por URL, mas não indexa nem entra no sitemap. Apagar esta linha publica.
  draft: true,
  client: {
    name: 'LEGO',
    domain: 'lego.com.br',
    logo: '/images/partners/lego.svg',
  },
  since: 2022,
  publishedAt: '2026-12-28',

  meta: {
    title: { pt: 'Case LEGO: parceria desde 2022' },
    description: {
      pt: 'Nova loja em VTEX IO, landing pages por tema, localizador de presentes e evolução contínua: como a dup.agency cuida da loja online da LEGO no Brasil desde 2022.',
    },
  },

  hero: {
    eyebrow: { pt: 'parceria desde 2022' },
    titleGradient: 'LEGO',
    title: 'Brasil',
    description: {
      pt: 'A loja oficial da LEGO no Brasil, em VTEX IO. Do projeto da loja nova às páginas de cada universo da marca, é o mesmo time sênior cuidando da evolução.',
    },
    stats: [
      { value: { pt: 'VTEX' }, label: { pt: 'Plataforma' }, gradient: true },
      { value: { pt: '*+*100' }, label: { pt: 'Entregas' } },
      { value: { pt: 'Projeto*+*Evolução' }, label: { pt: 'Escopo' } },
    ],
  },

  resumo: {
    title: { pt: 'Uma marca que\ntodo mundo conhece,\n**de perto**' },
    lead: {
      pt: 'A LEGO nasceu na Dinamarca em 1932 e é uma das marcas de brinquedo mais conhecidas do mundo. No Brasil, a operação é da MCassab.',
    },
    body: {
      pt: 'A loja precisa falar com a criança, com quem dá o presente e com o colecionador adulto. São dezenas de temas, lançamentos o ano inteiro e uma identidade global que tem que ser respeitada em cada tela.',
    },
    chips: [{ pt: 'Brinquedos' }, { pt: 'VTEX IO' }, { pt: 'Landing pages por tema' }, { pt: 'Lançamentos' }],
  },

  inicio: {
    statement: {
      pt: 'O primeiro grande passo foi **construir a loja nova** em VTEX IO, com componentes que o time da marca consegue reaproveitar.',
    },
    body: {
      pt: 'A base ficou pronta em 2023. A partir dela, cada tema novo, campanha ou funcionalidade entra sem precisar recomeçar do zero.',
    },
  },

  milestones: [
    {
      year: '2023',
      tag: { pt: 'Projeto' },
      title: { pt: 'Loja nova em VTEX IO' },
      description: {
        pt: 'Construção da loja: home, páginas de produto, institucionais e as primeiras páginas de tema. A página de produto ganhou consulta de frete e acesso às instruções de montagem.',
      },
      result: { pt: 'Uma base própria, pronta pra crescer junto com o catálogo.' },
    },
    {
      year: '2024',
      tag: { pt: 'Evolução' },
      title: { pt: 'Um espaço pra cada universo' },
      description: {
        pt: 'Mais de 15 páginas de tema, de Ninjago e Friends a Harry Potter, Minecraft e Super Mario. No mesmo ano entraram login com a conta LEGO, avaliações de produto, compre junto, pré-venda e aviso de reposição.',
      },
      result: { pt: 'Cada tema com página própria e uma jornada de compra mais completa.' },
    },
    {
      year: '2025',
      tag: { pt: 'Evolução' },
      title: { pt: 'Ajudar a escolher' },
      description: {
        pt: 'Localizador de presentes em formato de quiz, área de inspirações, vídeo na página de produto e páginas para lançamentos como Fórmula 1, Bluey e One Piece.',
      },
      result: { pt: 'Quem não sabe o que comprar também encontra um caminho na loja.' },
    },
    {
      year: '2026',
      tag: { pt: 'Evolução' },
      title: { pt: 'Campanhas, SMART Play e SEO' },
      description: {
        pt: 'Página da campanha Ela Constrói Isso, lançamento do SMART Play, melhorias de SEO e sitemap e novo e-mail de carrinho abandonado.',
      },
      result: { pt: 'Lançamento, busca e relacionamento evoluindo no mesmo ritmo.' },
    },
  ],

  gallery: [
    { caption: { pt: 'Página de produto da loja LEGO' } },
    { caption: { pt: 'Vitrine da home da loja LEGO' } },
  ],

  testimonial: {
    quote: {
      pt: 'A Dup Agency é uma parceira indispensável para a evolução de todos os sites que operamos. Sempre atenta às novas tendências do mercado, se atualizando para trazer sugestões de melhorias, dispostos para discutir ideias que também sejam um desafio. […] É um alívio encontrar profissionais assim, que entregam **excelência no trabalho e honestidade nas tratativas**, deixando nossa preocupação nos resultados, como deve ser. Por esse motivo a indico de olhos fechados!',
    },
    author: 'Renan Lima',
    role: { pt: 'Coordenador de Ecommerce · Lego.com.br' },
  },

  nextSteps: [],
}
