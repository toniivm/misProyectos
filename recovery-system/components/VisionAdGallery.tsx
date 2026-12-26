'use client'

import { useEffect, useState } from 'react'
import { ArrowRight, Check, Play, X } from 'lucide-react'

const AD = {
  src: '/videos/ads/noctip-ugc-9x16.mp4',
  poster: '/images/vision/ads/noctip-poster.jpg',
}

const AD2 = {
  src: '/videos/ads/noctip-frame-ad-9x16.mp4',
  poster: '/images/vision/frame-dark.jpg',
}

const COPY = {
  es: {
    eyebrow: 'El anuncio',
    title: 'Así se ve el tip para la noche.',
    sub: '17 segundos. El problema real, el producto en varios ángulos, una foto real puesto encima de unas gafas y una simulación honesta del efecto etiquetada como tal.',
    bullets: [
      'El faro que te deja a ciegas, en primera persona',
      'El producto real en tres ángulos, con el filtro UV400',
      'Foto real del encaje encima de unas gafas graduadas',
    ],
    play: 'Ver el anuncio',
    play2: 'Ver el anuncio nuevo',
    watch: 'Ver anuncio',
    note: 'Los mismos vídeos que estamos probando en Meta, TikTok y YouTube Shorts.',
    sim: 'simulación visual',
    close: 'Cerrar anuncio',
  },
  en: {
    eyebrow: 'The ad',
    title: 'This is what the night tip looks like.',
    sub: '17 seconds. The real problem, the product from several angles, a real photo of it over prescription glasses and an honest, labelled simulation of the effect.',
    bullets: [
      'The headlight that leaves you blind, first person',
      'The real product from three angles, with the UV400 filter',
      'Real photo of it fitting over prescription glasses',
    ],
    play: 'Watch the ad',
    play2: 'Watch the new ad',
    watch: 'Watch ad',
    note: 'The same videos we are testing on Meta, TikTok and YouTube Shorts.',
    sim: 'visual simulation',
    close: 'Close ad',
  },
}

export default function VisionAdGallery({ isEs }: { isEs: boolean }) {
  const copy = isEs ? COPY.es : COPY.en
  const [openSrc, setOpenSrc] = useState<string | null>(null)

  useEffect(() => {
    if (!openSrc) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenSrc(null)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [openSrc])

  return (
    <section id="videos" className="relative overflow-hidden bg-[#0C2B25] text-[#F3EEE4]">
      <div className="mx-auto grid max-w-[1360px] items-center gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[minmax(0,400px)_1fr] lg:gap-16">
        <button
          onClick={() => setOpenSrc(AD.src)}
          className="group relative mx-auto w-full max-w-[380px] overflow-hidden rounded-[28px] border border-[#F3EEE4]/12 bg-[#04110F] text-left transition hover:border-[#F5B301]/45 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5B301]"
          aria-label={`${copy.watch} — Noctip`}
        >
          <div className="relative aspect-[9/16] overflow-hidden">
            <img
              src={AD.poster}
              alt={isEs ? 'Anuncio de Noctip en carretera nocturna' : 'Noctip ad on a night road'}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              loading="lazy"
              decoding="async"
            />
            <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/35 text-white backdrop-blur-md transition duration-300 group-hover:scale-110 group-hover:border-[#F5B301] group-hover:bg-[#F5B301] group-hover:text-[#071A18]">
              <Play size={20} fill="currentColor" className="ml-0.5" />
            </span>
            <span className="absolute bottom-3 left-3 rounded-full bg-[#04110F]/70 px-2.5 py-1 font-mono text-[9px] tracking-[0.16em] text-white/60 backdrop-blur-sm">
              0:17
            </span>
            <span className="absolute bottom-3 right-3 rounded-full border border-white/20 bg-black/35 px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.16em] text-white/55 backdrop-blur-sm">
              {copy.sim}
            </span>
          </div>
        </button>

        <div>
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-[#F3EEE4]/30" />
            <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#F5B301]">{copy.eyebrow}</span>
          </div>

          <h2 className="font-display mt-5 text-[clamp(2.2rem,4.8vw,3.8rem)] font-normal leading-[0.96] tracking-[-0.04em]">
            {copy.title}
          </h2>
          <p className="mt-4 max-w-[460px] text-[13.5px] leading-[1.7] text-[#F3EEE4]/60">{copy.sub}</p>

          <ul className="mt-7 space-y-3 border-t border-[#F3EEE4]/12 pt-6">
            {copy.bullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-2.5 text-[12.5px] leading-[1.55] text-[#F3EEE4]/75">
                <Check size={14} className="mt-0.5 shrink-0 text-[#F5B301]" />
                {bullet}
              </li>
            ))}
          </ul>

          <button
            onClick={() => setOpenSrc(AD.src)}
            className="group mt-8 inline-flex min-h-[54px] items-center gap-2 rounded-full bg-[#F5B301] px-7 py-4 text-[14px] font-bold text-[#071A18] transition hover:-translate-y-0.5 hover:bg-[#FFC72C]"
          >
            {copy.play}
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </button>
          <button
            onClick={() => setOpenSrc(AD2.src)}
            className="group ml-3 mr-3 mt-4 inline-flex min-h-[54px] items-center gap-2 rounded-full border border-[#F3EEE4]/25 px-7 py-4 text-[14px] font-semibold text-[#F3EEE4] transition hover:border-[#F5B301] hover:text-[#F5B301] sm:mt-8"
          >
            {copy.play2}
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </button>
          <p className="mt-3 max-w-[420px] text-[10px] leading-[1.6] text-[#F3EEE4]/35">{copy.note}</p>
        </div>
      </div>

      {openSrc && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#04110F]/95 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={copy.watch}
          onClick={() => setOpenSrc(null)}
        >
          <div className="relative w-full max-w-[400px]" onClick={(event) => event.stopPropagation()}>
            <video
              key={openSrc}
              src={openSrc}
              poster={openSrc === AD2.src ? AD2.poster : AD.poster}
              className="aspect-[9/16] w-full rounded-[26px] border border-white/10 bg-black object-cover"
              controls
              autoPlay
              playsInline
              loop
            />
            <button
              onClick={() => setOpenSrc(null)}
              className="absolute -right-3 -top-3 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#04110F] text-[#F3EEE4] transition hover:border-[#F5B301] hover:text-[#F5B301]"
              aria-label={copy.close}
            >
              <X size={18} />
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
