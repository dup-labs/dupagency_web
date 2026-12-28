import type { CaseStudy } from './types'

// Case Max Festa. Convenções de texto e de imagem: types.ts e public/images/cases/README.md.
export const maxFesta: CaseStudy = {
  slug: 'max-festa',
  // Em revisão: abre por URL, mas não indexa nem entra no sitemap. Apagar esta linha publica.
  draft: true,
  client: {
    name: 'Max Festa',
    domain: 'maxfesta.com.br',
    logo: '/images/partners/maxfesta.svg',
  },
  since: 2022,
  publishedAt: '2026-12-28',

  meta: {
    title: { pt: 'Case Max Festa: parceria desde 2022' },
    description: {
      pt: 'De VTEX IO para Nuvemshop, com páginas que o próprio time da loja edita: a parceria da dup.agency com a Max Festa desde 2022.',
    },
  },

  hero: {
    eyebrow: { pt: 'parceria desde 2022' },
    titleGradient: 'Max',
    title: 'Festa',
    description: {
      pt: 'Artigos de festa pra todo tipo de comemoração. Uma parceria que passou por VTEX IO e hoje segue na Nuvemshop, com loja nova no ar.',
    },
    stats: [
      { value: { pt: 'Nuvemshop' }, label: { pt: 'Plataforma' }, gradient: true },
      { value: { pt: '*+*100' }, label: { pt: 'Entregas' } },
      { value: { pt: 'Projeto*+*Evolução' }, label: { pt: 'Escopo' } },
    ],
  },

  resumo: {
    title: { pt: 'Tem festa\n**o ano inteiro**' },
    lead: {
      pt: 'A Max Festa vende artigos de festa no online e na loja física de São Bernardo do Campo, em São Paulo.',
    },
    body: {
      pt: 'Natal, Carnaval, festa infantil, festa temática, chá revelação. O catálogo é enorme e muda de protagonista toda hora, então o time precisa conseguir trocar a vitrine com autonomia.',
    },
    chips: [{ pt: 'Artigos de festa' }, { pt: 'Nuvemshop' }, { pt: 'Catálogo grande' }, { pt: 'Datas sazonais' }],
  },

  inicio: {
    statement: {
      pt: 'O desafio sempre foi o mesmo: **muito produto, muita data** e pouco tempo pra trocar a loja de roupa.',
    },
    body: {
      pt: 'Primeiro a gente organizou os departamentos e criou um modelo de página de campanha. Depois levou esse aprendizado pra uma loja nova, em outra plataforma.',
    },
  },

  milestones: [
    {
      year: '2022',
      tag: { pt: 'Projeto' },
      title: { pt: 'Uma loja pra cada festa' },
      description: {
        pt: 'Site novo com menu por departamento e categorias próprias para Festa Junina, Páscoa, Natal, Carnaval, Copa e lembrancinhas.',
      },
      result: { pt: 'O cliente entra pela festa que vai fazer e encontra tudo junto.' },
    },
    {
      year: '2023',
      tag: { pt: 'Evolução' },
      title: { pt: 'Busca e celular em primeiro plano' },
      description: {
        pt: 'Rodadas de SEO, textos para datas sazonais, menu fixo, página de produto revista no celular e vídeo de produto.',
      },
      result: { pt: 'Loja mais fácil de encontrar e de usar na palma da mão.' },
    },
    {
      year: '2024',
      tag: { pt: 'Projeto' },
      title: { pt: 'Loja em VTEX IO' },
      description: {
        pt: 'Projeto da loja com departamentos organizados e um modelo reaproveitável de página de campanha.',
      },
      result: { pt: 'Uma estrutura pronta pra receber cada data do calendário.' },
    },
    {
      year: '2025',
      tag: { pt: 'Evolução' },
      title: { pt: 'Carnaval, vídeo e checkout' },
      description: {
        pt: 'Página de Carnaval, vídeo de produto, compre junto, perguntas frequentes e melhorias de menu e checkout.',
      },
      result: { pt: 'Mais apoio pra escolher e menos etapa pra comprar.' },
    },
    {
      year: '2026',
      tag: { pt: 'Projeto' },
      title: { pt: 'Loja nova na Nuvemshop' },
      description: {
        pt: 'Tema personalizado, com menu por departamento, filtros em gaveta e páginas de banners que o time da loja edita sozinho.',
      },
      result: { pt: 'Loja nova no ar e campanha publicada direto pelo time da Max Festa.' },
    },
  ],

  gallery: [
    { caption: { pt: 'Página de produto da Max Festa' } },
    { caption: { pt: 'Vitrine de Natal na home da Max Festa' } },
  ],

  testimonial: {
    quote: {
      pt: 'Ter uma equipe parceira faz toda a diferença no e-commerce, e foi exatamente isso que encontramos com a Dup. Sempre muito ágeis e comprometidos em buscar soluções que realmente impactam a performance da loja. O suporte próximo, a visão estratégica e a qualidade das entregas nos trazem **muita confiança para evoluir continuamente** nosso projeto online.',
    },
    author: 'Camila Bertozzi',
    role: { pt: 'Proprietária · Max Festa' },
  },

  nextSteps: [],
}
