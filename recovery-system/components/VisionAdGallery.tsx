'use client'

import { useEffect, useState } from 'react'
import { Play, X } from 'lucide-react'

type Ad = {
  id: string
  src: string
  poster: string
  label: string
  title: string
  line: string
}

const ADS: Ad[] = [
  {
    id: '01',
    src: '/videos/ads/nitida-vision-a.mp4',
    poster: '/images/vision/ads/ad-a.jpg',
    label: 'El faro',
    title: 'El faro de enfrente',
    line: 'El problema, en primera persona.',
  },
  {
    id: '02',
    src: '/videos/ads/nitida-vision-b.mp4',
    poster: '/images/vision/ads/ad-b.jpg',
    label: 'Sobre tus gafas',
    title: '¿Llevas gafas?',
    line: 'Se ponen encima. Sin graduación.',
  },
  {
    id: '03',
    src: '/videos/ads/nitida-vision-c.mp4',
    poster: '/images/vision/ads/ad-c.jpg',
    label: 'Como un caballo',
    title: 'Como un caballo',
    line: 'Más campo. Otra mirada.',
  },
]

const COPY = {
  es: {
    eyebrow: 'En 15 segundos',
    title: 'Tres formas de verlo.',
    sub: 'Los mismos vídeos que estamos probando en redes. Carretera real, sin actores y con la etiqueta de simulación donde toca.',
    note: 'Toca uno para verlo entero.',
    close: 'Cerrar vídeo',
  },
  en: {
    eyebrow: 'In 15 seconds',
    title: 'Three ways to see it.',
    sub: 'The same videos we are testing on social. Real road footage, no actors, and labelled as a simulation where it matters.',
    note: 'Tap one to watch it in full.',
    close: 'Close video',
  },
}

export default function VisionAdGallery({ isEs }: { isEs: boolean }) {
  const copy = isEs ? COPY.es : COPY.en
  const [open, setOpen] = useState<Ad | null>(null)

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <section id="videos" className="relative overflow-hidden bg-[#0C2B25] text-[#F3EEE4]">
      <div className="mx-auto max-w-[1360px] px-4 py-16 sm:px-6 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-[#F3EEE4]/30" />
              <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#F5B301]">{copy.eyebrow}</span>
            </div>
            <h2 className="font-display mt-5 text-[clamp(2.2rem,4.8vw,3.8rem)] font-normal leading-[0.96] tracking-[-0.04em]">
              {copy.title}
            </h2>
          </div>
          <p className="max-w-[330px] text-[12px] leading-[1.7] text-[#F3EEE4]/55">{copy.sub}</p>
        </div>

        <div className="-mx-4 mt-9 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-3 sm:-mx-6 sm:px-6 lg:mx-auto lg:grid lg:max-w-[1120px] lg:grid-cols-3 lg:gap-5 lg:overflow-visible lg:px-0 lg:pb-0">
          {ADS.map((ad) => (
            <button
              key={ad.id}
              onClick={() => setOpen(ad)}
              className="group relative w-[72%] shrink-0 snap-center overflow-hidden rounded-[24px] border border-[#F3EEE4]/12 bg-[#04110F] text-left transition duration-500 hover:border-[#F5B301]/45 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5B301] sm:w-[44%] lg:w-auto"
              aria-label={`${isEs ? 'Ver vídeo' : 'Watch video'}: ${ad.title}`}
            >
              <div className="relative aspect-[9/16] overflow-hidden">
                <img
                  src={ad.poster}
                  alt={`${ad.title} — Nítida Visión`}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  loading="lazy"
                  decoding="async"
                />

                <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/35 text-white backdrop-blur-md transition duration-300 group-hover:scale-110 group-hover:border-[#F5B301] group-hover:bg-[#F5B301] group-hover:text-[#071A18]">
                  <Play size={18} fill="currentColor" className="ml-0.5" />
                </span>
              </div>

              <div className="border-t border-[#F3EEE4]/10 px-4 pb-4 pt-3.5">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#F5B301]">
                    {ad.id} · {ad.label}
                  </span>
                  <span className="font-mono text-[9px] tracking-[0.14em] text-[#F3EEE4]/30">0:15</span>
                </div>
                <div className="font-display mt-1.5 text-[22px] leading-[0.98] tracking-[-0.03em] text-[#F3EEE4]">
                  {ad.title}
                </div>
                <div className="mt-1.5 text-[11px] leading-[1.5] text-[#F3EEE4]/50">{ad.line}</div>
              </div>
            </button>
          ))}
        </div>

        <p className="mt-4 text-[10px] uppercase tracking-[0.16em] text-[#F3EEE4]/30">{copy.note}</p>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#04110F]/95 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={open.title}
          onClick={() => setOpen(null)}
        >
          <div className="relative w-full max-w-[400px]" onClick={(e) => e.stopPropagation()}>
            <video
              key={open.src}
              src={open.src}
              poster={open.poster}
              className="aspect-[9/16] w-full rounded-[26px] border border-white/10 bg-black object-cover"
              controls
              autoPlay
              playsInline
              loop
            />
            <button
              onClick={() => setOpen(null)}
              className="absolute -top-3 -right-3 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#04110F] text-[#F3EEE4] transition hover:border-[#F5B301] hover:text-[#F5B301]"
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
