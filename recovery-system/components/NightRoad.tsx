'use client'

import { useRef, useState } from 'react'

export default function NightRoad({ isEs }: { isEs: boolean }) {
  const [pos, setPos] = useState(52)
  const [dragging, setDragging] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  const update = (clientX: number) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const next = ((clientX - rect.left) / rect.width) * 100
    setPos(Math.min(94, Math.max(6, next)))
  }

  return (
    <div>
      <div
        ref={ref}
        className="relative aspect-[16/10] w-full touch-none select-none overflow-hidden rounded-[22px] border border-[#F3EEE4]/12 bg-[#04110F]"
        onPointerDown={(e) => {
          setDragging(true)
          e.currentTarget.setPointerCapture(e.pointerId)
          update(e.clientX)
        }}
        onPointerMove={(e) => {
          if (dragging) update(e.clientX)
        }}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
        role="group"
        aria-label={isEs ? 'Comparación del efecto sin gafas y con Nítida Visión' : 'Comparison without glasses and with Nítida Visión'}
      >
        {/* Without glasses: narrower field, blown-out headlight, heavy vignette */}
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/images/vision/vision-night.jpg"
            alt=""
            className="h-full w-full scale-[1.32] object-cover brightness-[0.74] contrast-[1.14] saturate-[0.84]"
            draggable={false}
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_51%_44%,rgba(255,255,255,0.9)_0%,rgba(255,242,205,0.38)_22%,rgba(255,230,180,0.06)_40%,transparent_58%)]" />
          <div className="absolute inset-0 shadow-[inset_0_0_150px_90px_rgba(4,17,15,0.94)]" />
        </div>

        {/* With Nítida Visión: wider field, yellow filter, softer vignette */}
        <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
          <img
            src="/images/vision/vision-night.jpg"
            alt=""
            className="h-full w-full object-cover brightness-[1.16] contrast-[1.02] saturate-[1.06]"
            draggable={false}
          />
          <div className="absolute inset-0 bg-[#F5B301]/10 mix-blend-screen" />
          <div className="absolute inset-0 shadow-[inset_0_0_80px_18px_rgba(4,17,15,0.48)]" />
        </div>

        <div className="absolute inset-y-0 z-10 w-px bg-[#F3EEE4]/85" style={{ left: `${pos}%` }}>
          <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#15211D]/20 bg-[#F3EEE4] text-[#15211D] shadow-[0_6px_20px_rgba(0,0,0,0.35)]">
            <svg width="18" height="12" viewBox="0 0 18 12" fill="none" aria-hidden="true">
              <path d="M6 1 1 6l5 5M12 1l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        <span className="absolute bottom-3 left-3 rounded-full bg-black/50 px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.14em] text-white/70 backdrop-blur-sm">
          {isEs ? 'sin gafas' : 'without glasses'}
        </span>
        <span className="absolute bottom-3 right-3 rounded-full bg-[#F5B301] px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.14em] text-[#071A18]">
          {isEs ? 'con Nítida Visión' : 'with Nítida Visión'}
        </span>
        <span className="absolute right-3 top-3 rounded-full border border-white/20 bg-black/35 px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.16em] text-white/55 backdrop-blur-sm">
          {isEs ? 'simulación' : 'simulation'}
        </span>
      </div>

      <div className="mt-3 flex items-center justify-between gap-3">
        <p className="text-[10px] leading-[1.6] text-[#F3EEE4]/45">
          {isEs
            ? 'Desliza para comparar. Sin gafas solo entra el centro; con las ventanas laterales entra lo que pasa al lado.'
            : 'Slide to compare. Without them only the centre comes in; with the side windows you see what happens beside you.'}
        </p>
        <span className="shrink-0 font-mono text-[8px] uppercase tracking-[0.16em] text-[#F3EEE4]/30">
          {isEs ? 'simulación visual' : 'visual simulation'}
        </span>
      </div>
    </div>
  )
}
