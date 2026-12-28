import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import { ogLocale, type Locale } from '@/i18n/routing'
import { localizedAlternates, localizedPath } from '@/i18n/metadata'
import { richTags } from '@/i18n/rich'
import { getListedCases, pick } from '@/content/cases'
import { resolveCaseAssets } from '@/lib/caseAssets'
import { publicRobots } from '@/lib/robotsMeta'
import Reveal from '@/components/ui/Reveal'
import CTAFinal from '@/components/sections/CTAFinal'
import Footer from '@/components/sections/Footer'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'cases.list' })
  const title = t('metaTitle')
  const description = t('metaDescription')

  return {
    title,
    description,
    openGraph: {
      type: 'website',
      title,
      description,
      url: localizedPath('/cases', locale),
      siteName: 'dup.agency',
      locale: ogLocale[locale],
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: title }],
    },
    alternates: localizedAlternates('/cases', locale),
    robots: publicRobots,
  }
}

export default async function CasesPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  setRequestLocale(locale)

  // Em produção sem nenhum case publicado a lista não existe (ver getListedCases).
  const cases = getListedCases()
  if (cases.length === 0) notFound()

  const t = await getTranslations({ locale, namespace: 'cases.list' })

  return (
    <>
      {/* Reusa o id do hero dos cases: fundo branco e nav escuro. */}
      <section
        id="case-hero"
        className="relative z-10 px-6 md:px-8 pt-[128px] md:pt-[160px] pb-[clamp(80px,10vw,130px)]"
      >
        <div className="max-w-[1180px] mx-auto">
          <Reveal>
            <span
              className="font-synonym uppercase"
              style={{ fontSize: '11px', letterSpacing: '0.2em', color: 'var(--purple-vivid)' }}
            >
              {t('eyebrow')}
            </span>
            <h1
              className="font-chillax font-bold uppercase mt-[18px]"
              style={{ fontSize: 'clamp(32px,5vw,68px)', lineHeight: 1.04, letterSpacing: '-0.01em' }}
            >
              {t.rich('title', richTags)}
            </h1>
          </Reveal>

          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12 mt-[clamp(48px,6vw,80px)] list-none p-0">
            {cases.map((cs, i) => {
              const { heroMedia, heroPoster } = resolveCaseAssets(cs)
              const cover = heroMedia?.type === 'image' ? heroMedia.src : heroPoster

              return (
                <Reveal as="li" key={cs.slug} delay={(i % 3) * 80}>
                  {/* Parceria encerrada fica um tom abaixo das ativas. */}
                  <Link
                    href={`/cases/${cs.slug}`}
                    className={`group block text-black ${cs.until === undefined ? '' : 'opacity-80'}`}
                  >
                    <div className="case-hovercard relative rounded-2xl overflow-hidden aspect-[16/10] bg-lilac-100 border border-black/[.07]">
                      {cover ? (
                        <Image
                          src={cover}
                          alt=""
                          fill
                          preload={i < 3}
                          className="object-cover object-top"
                          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 380px"
                        />
                      ) : (
                        <div
                          className="absolute inset-0 flex items-center justify-center"
                          style={{
                            background:
                              'linear-gradient(155deg, var(--purple-mid-900), var(--purple-mid-800))',
                          }}
                        >
                          {cs.client.logo && (
                            <Image
                              src={cs.client.logo}
                              alt=""
                              width={150}
                              height={44}
                              style={{ filter: 'brightness(0) invert(1)' }}
                            />
                          )}
                        </div>
                      )}
                    </div>

                    <div className="flex items-baseline justify-between gap-4 mt-5">
                      <h2 className="font-chillax font-semibold" style={{ fontSize: '22px', lineHeight: 1.2 }}>
                        {cs.client.name}
                      </h2>
                      <span className="font-synonym shrink-0 text-[13px] text-[var(--neutral-600)]">
                        {cs.until === undefined
                          ? t('since', { since: String(cs.since) })
                          : t('ended', { since: String(cs.since), until: String(cs.until) })}
                      </span>
                    </div>
                    <p className="font-synonym text-[14px] text-[var(--neutral-600)] mt-1.5">
                      {cs.resumo.chips
                        .slice(0, 3)
                        .map((chip) => pick(chip, locale))
                        .join(', ')}
                    </p>
                  </Link>
                </Reveal>
              )
            })}
          </ul>
        </div>
      </section>

      <CTAFinal />
      <Footer />
    </>
  )
}
