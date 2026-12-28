'use client'

import Image from 'next/image'
import { useState, useRef, useEffect } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { getPathname } from '@/i18n/navigation'
import { richTags } from '@/i18n/rich'
import { CLIENTES, TIPO_KEY } from '@/content/parceiros'

const total = CLIENTES.length

function getOpacity(index: number): number {
  return 1 - (index / (total - 1)) * 0.6
}

const IMG_W = 200
const IMG_H = 130

export default function Parceiros() {
  const t = useTranslations('home.parceiros')
  const tCases = useTranslations('cases.ui')
  const locale = useLocale()
  const [hovered, setHovered] = useState<string | null>(null)
  const listRef   = useRef<HTMLUListElement>(null)
  const imageRef  = useRef<HTMLDivElement>(null)
  const target    = useRef({ x: 0, y: 0 })
  const current   = useRef({ x: 0, y: 0 })
  const initialized = useRef(false)

  useEffect(() => {
    let raf = 0
    const tick = () => {
      current.current.x += (target.current.x - current.current.x) * 0.18
      current.current.y += (target.current.y - current.current.y) * 0.18
      if (imageRef.current) {
        imageRef.current.style.transform =
          `translate3d(${current.current.x}px, ${current.current.y}px, 0) rotate(-6deg)`
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  function handleMouseMove(e: React.MouseEvent<HTMLUListElement>) {
    const rect = listRef.current?.getBoundingClientRect()
    if (!rect) return
    target.current.x = e.clientX - rect.left + 20
    target.current.y = e.clientY - rect.top  + 20
    if (!initialized.current) {
      current.current.x = target.current.x
      current.current.y = target.current.y
      initialized.current = true
    }
  }

  useEffect(() => {
    window.dispatchEvent(new CustomEvent('cursor:shrink', { detail: !!hovered }))
    return () => {
      window.dispatchEvent(new CustomEvent('cursor:shrink', { detail: false }))
    }
  }, [hovered])

  return (
    <section
      id="parceiros"
      className="relative z-10 min-h-screen flex flex-col justify-center px-6 md:px-8 py-16 md:py-24"
    >
      <div className="max-w-5xl mx-auto w-full">

        <div className="text-center mb-16">
          <h2
            className="font-chillax font-bold text-white uppercase"
            style={{ fontSize: 'clamp(36px, 5vw, 48px)', lineHeight: 'var(--leading-display)' }}
          >
            {t.rich('headline', richTags)}
          </h2>
          <p
            className="mt-5 font-synonym text-body-md text-neutral-600 max-w-md mx-auto"
            style={{ lineHeight: 'var(--leading-body)' }}
          >
            {t('subheadline')}
          </p>
        </div>

        <div className="relative">
          <ul
            ref={listRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setHovered(null)}
          >
            {CLIENTES.map((cliente, i) => (
              <li key={cliente.slug} style={{ listStyle: 'none' }}>
                <a
                  href={getPathname({ href: `/cases/${cliente.caseSlug}`, locale })}
                  id={`parceiro-${cliente.slug}`}
                  data-parceiro={cliente.nome}
                  className="flex items-center gap-4 py-4"
                  style={{
                    borderBottom: '0.5px solid var(--neutral-800)',
                    opacity: getOpacity(i),
                    display: 'flex',
                    textDecoration: 'none',
                  }}
                  onMouseEnter={() => setHovered(cliente.slug)}
                >
                  <span className="font-synonym text-label-ui text-neutral-600 shrink-0 w-24 text-right text-grad-01 whitespace-nowrap">
                    {/desde/i.test(cliente.periodo)
                      ? cliente.periodo.replace(/desde/i, t('desde'))
                      : cliente.periodo}
                  </span>
                  <span
                    className="font-chillax font-bold text-white uppercase flex-1 transition-all duration-300"
                    style={{
                      fontSize: 'clamp(18px, 2.2vw, 26px)',
                      letterSpacing: hovered === cliente.slug ? '0.05em' : '0em',
                    }}
                  >
                    {cliente.nome}
                  </span>
                  <span className="font-synonym text-label-ui text-neutral-600 shrink-0 hidden md:block">
                    {t(`tipo.${TIPO_KEY[cliente.tipo] ?? 'evolucao'}`)}
                  </span>

                  {/* Imagem inline — mobile only */}
                  <div
                    className="flex md:hidden shrink-0 rounded-lg overflow-hidden relative justify-center items-center"
                    style={{ width: 80, height: 50, background: cliente.bg ?? 'var(--neutral-300)' }}
                  >
                    <Image
                      src={cliente.image}
                      alt={cliente.alt}
                      width={72}
                      height={45}
                      loading="lazy"
                      className="w-[90%] h-[90%] object-contain object-center"
                    />
                  </div>
                </a>
              </li>
            ))}
          </ul>

          <div
            ref={imageRef}
            className="hidden md:block absolute pointer-events-none top-0 left-0"
            style={{
              width: IMG_W,
              height: IMG_H,
              opacity: hovered ? 1 : 0,
              transition: 'opacity 0.25s ease',
              willChange: 'transform',
              zIndex: 20,
            }}
          >
            {CLIENTES.map((cliente) => (
              <div
                key={cliente.slug}
                className="absolute inset-0 rounded-xl overflow-hidden flex justify-center items-center"
                style={{
                  opacity: hovered === cliente.slug ? 1 : 0,
                  transition: 'opacity 0.2s ease',
                  background: cliente.bg ?? 'var(--neutral-900)',
                }}
              >
                {/* Hover-image desktop. Aspectos variam por logo, então
                    deixamos width/height auto e limitamos via maxW/maxH —
                    evita o warning de aspect-ratio errada do Lighthouse. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cliente.image}
                  alt={cliente.alt}
                  loading="lazy"
                  decoding="async"
                  style={{ maxWidth: '50%', maxHeight: '70%', width: 'auto', height: 'auto' }}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <a
            href={getPathname({ href: '/cases', locale })}
            id="parceiros-ver-cases"
            className="inline-flex items-center rounded-full border border-white/40 px-7 py-3.5 font-synonym text-body-md text-white transition-colors duration-200 hover:bg-white hover:text-black"
          >
            {tCases('allCases')}
          </a>
        </div>
      </div>
    </section>
  )
}
