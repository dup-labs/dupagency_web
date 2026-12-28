'use client'

import Image from 'next/image'
import { useTranslations } from 'next-intl'

// ─────────────────────────────────────────────────────────────────────────────
// CaseHeroMedia — janela de browser do hero
// ─────────────────────────────────────────────────────────────────────────────
// Prioridade: vídeo real > print real > poster (logo do cliente sobre o fundo
// da marca). O vídeo é o estado normal desta seção — o poster é só o intervalo
// entre publicar o case e ter o arquivo, e por isso é sóbrio em vez de chamativo.
// Basta soltar hero.mp4 em public/images/cases/<slug>/ (ver lib/caseAssets).
//
// O badge "no ar" é label fixo do template — vem de cases.ui, nunca do content file.
// ─────────────────────────────────────────────────────────────────────────────

interface CaseHeroMediaProps {
  domain: string
  media?: { type: 'video' | 'image'; src: string }
  /** Logo do cliente — usado no poster enquanto não há vídeo/print. */
  logo?: string
  /** Print estático mostrado no 1º frame do vídeo (evita retângulo preto). */
  poster?: string
  /** Parceria encerrada: a loja atual pode não ser mais a nossa, então o badge some. */
  ended?: boolean
}

export default function CaseHeroMedia({ domain, media, logo, poster, ended }: CaseHeroMediaProps) {
  const t = useTranslations('cases.ui')

  return (
    <div className="relative">
      <div
        className="relative rounded-2xl overflow-hidden bg-black"
        style={{ boxShadow: '0 30px 80px rgba(13,13,13,.28), 0 8px 24px rgba(137,123,188,.2)' }}
      >
        {/* cromo do browser */}
        <div className="flex items-center gap-2 px-4 py-[13px] bg-[#161616] border-b border-white/[.06]">
          <span className="w-[11px] h-[11px] rounded-pill" style={{ background: '#ff5f57' }} />
          <span className="w-[11px] h-[11px] rounded-pill" style={{ background: '#febc2e' }} />
          <span className="w-[11px] h-[11px] rounded-pill" style={{ background: '#28c840' }} />
          <div className="flex-1 min-w-0 ml-1 sm:ml-3 h-6 rounded-pill bg-white/[.07] px-2.5 sm:px-3.5 flex items-center gap-2">
            <span className="shrink-0 w-[9px] h-[9px] rounded-pill border-[1.5px] border-white/35" />
            <span className="font-synonym text-white/50 truncate" style={{ fontSize: '11px', letterSpacing: '0.02em' }}>
              {domain}
            </span>
            {/* "no ar": só com a parceria ativa. Fica na barra pra não cobrir a loja. */}
            {!ended && (
              <span className="ml-auto inline-flex items-center gap-1.5 shrink-0">
                <span
                  className="case-live-dot w-[7px] h-[7px] rounded-pill"
                  style={{ background: '#28c840', animation: 'case-live-pulse 1.8s infinite' }}
                />
                <span
                  className="font-synonym uppercase text-white/80"
                  style={{ fontSize: '10px', letterSpacing: '0.14em' }}
                >
                  {t('liveBadge')}
                </span>
              </span>
            )}
          </div>
        </div>

        {/* A moldura segue a proporção do arquivo: a tela da loja aparece inteira,
            sem corte. width/height só reservam o espaço até a mídia carregar. */}
        <div className="relative overflow-hidden bg-black">
          {media?.type === 'video' ? (
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster={poster}
              width={1280}
              height={713}
              className="block w-full h-auto"
              src={media.src}
            />
          ) : media?.type === 'image' ? (
            <Image
              src={media.src}
              alt={domain}
              width={1440}
              height={900}
              preload
              className="block w-full h-auto"
              sizes="(max-width: 1024px) 90vw, 45vw"
            />
          ) : (
            <div
              aria-hidden
              className="aspect-[16/10] flex items-center justify-center"
              style={{ background: 'linear-gradient(155deg, var(--purple-mid-900), var(--purple-mid-800))' }}
            >
              {logo && (
                <Image
                  src={logo}
                  alt=""
                  width={140}
                  height={40}
                  className="opacity-25"
                  style={{ filter: 'brightness(0) invert(1)' }}
                />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
