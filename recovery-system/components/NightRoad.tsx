'use client'

import { useRef, useState } from 'react'

function RoadScene({ withGlasses }: { withGlasses: boolean }) {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#04110F]">
      {/* sky and distant lights */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_28%,#123B34_0%,#04110F_72%)]" />
      <div
        className={`absolute left-1/2 top-[34%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,#FFFFFF_0%,#FFE9A8_32%,transparent_70%)] blur-2xl transition-all duration-500 ${
          withGlasses ? 'h-24 w-44 opacity-40' : 'h-56 w-80 opacity-95'
        }`}
      />

      {/* road */}
      <div className="absolute inset-x-0 bottom-0 h-[60%] bg-[#0A0D0C]" style={{ clipPath: 'polygon(38% 0, 62% 0, 100% 100%, 0 100%)' }} />
      <div className="absolute bottom-0 left-1/2 h-[60%] w-[2px] -translate-x-1/2 bg-[repeating-linear-gradient(180deg,#F3EEE4_0_18px,transparent_18px_38px)] opacity-45" />
      <div className="absolute bottom-0 left-[12%] h-[46%] w-px rotate-[18deg] bg-[#F3EEE4]/20" />
      <div className="absolute bottom-0 right-[12%] h-[46%] w-px -rotate-[18deg] bg-[#F3EEE4]/20" />

      {/* rain */}
      <div className="absolute inset-0 opacity-20 bg-[repeating-linear-gradient(105deg,rgba(255,255,255,.35)_0_1px,transparent_1px_22px)]" />

      {/* cyclist on the left: only visible with the side lenses */}
      <div className={`absolute bottom-[26%] left-[3%] transition-opacity duration-500 ${withGlasses ? 'opacity-100' : 'opacity-0'}`}>
        <svg width="74" height="96" viewBox="0 0 74 96" fill="none" aria-hidden="true">
          <circle cx="37" cy="14" r="9" fill="#F3EEE4" opacity="0.85" />
          <path d="M30 26 L44 26 L48 52 L38 52 L37 44 L36 52 L26 52 Z" fill="#F3EEE4" opacity="0.8" />
          <path d="M33 52 L28 78 M41 52 L46 78" stroke="#F3EEE4" strokeWidth="4" opacity="0.8" />
          <circle cx="22" cy="82" r="10" stroke="#F3EEE4" strokeWidth="2.5" opacity="0.75" />
          <circle cx="52" cy="82" r="10" stroke="#F3EEE4" strokeWidth="2.5" opacity="0.75" />
          <circle cx="22" cy="82" r="2" fill="#F5B301" />
          <circle cx="52" cy="82" r="2" fill="#F5B301" />
        </svg>
        <span className="mt-1 block text-center text-[8px] font-bold uppercase tracking-[0.12em] text-[#F5B301]/80">lateral</span>
      </div>

      {/* glare without glasses */}
      {!withGlasses && (
        <>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_36%,rgba(255,255,255,.82)_0%,rgba(255,244,210,.35)_28%,transparent_52%)]" />
          <div className="absolute inset-0 shadow-[inset_0_0_150px_95px_rgba(4,17,15,.96)]" />
        </>
      )}

      {/* with glasses: amber filter and less peripheral vignette */}
      {withGlasses && (
        <>
          <div className="absolute inset-0 bg-[#F5B301]/10 mix-blend-screen" />
          <div className="absolute inset-0 shadow-[inset_0_0_90px_25px_rgba(4,17,15,.55)]" />
        </>
      )}

      {/* simulation label */}
      <span className="absolute right-4 top-4 rounded-full border border-white/20 bg-black/30 px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.16em] text-white/55">
        simulación
      </span>
    </div>
  )
}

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
        className="relative aspect-[16/11] w-full touch-none select-none overflow-hidden rounded-[22px] border border-[#F3EEE4]/12 sm:aspect-[16/10]"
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
        <RoadScene withGlasses={false} />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
          <RoadScene withGlasses />
        </div>

        <div className="absolute inset-y-0 z-10 w-px bg-[#F3EEE4]/80" style={{ left: `${pos}%` }}>
          <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#15211D]/20 bg-[#F3EEE4] text-[#15211D] shadow-[0_6px_20px_rgba(0,0,0,0.3)]">
            <svg width="18" height="12" viewBox="0 0 18 12" fill="none" aria-hidden="true">
              <path d="M6 1 1 6l5 5M12 1l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        <span className="absolute bottom-3 left-3 rounded-full bg-black/45 px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.14em] text-white/70">
          {isEs ? 'sin gafas' : 'without glasses'}
        </span>
        <span className="absolute bottom-3 right-3 rounded-full bg-[#F5B301] px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.14em] text-[#071A18]">
          {isEs ? 'con Nítida Visión' : 'with Nítida Visión'}
        </span>
      </div>

      <div className="mt-3 flex items-center justify-between gap-3">
        <p className="text-[10px] leading-[1.6] text-[#F3EEE4]/45">
          {isEs
            ? 'Desliza para comparar. El efecto se nota en los laterales y con las luces de frente.'
            : 'Slide to compare. The effect shows at the sides and with oncoming lights.'}
        </p>
        <span className="shrink-0 font-mono text-[8px] uppercase tracking-[0.16em] text-[#F3EEE4]/30">
          {isEs ? 'simulación visual' : 'visual simulation'}
        </span>
      </div>
    </div>
  )
}
