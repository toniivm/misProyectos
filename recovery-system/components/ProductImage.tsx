'use client'

import { useState } from 'react'

type ProductType = 'vision' | 'vision-duo' | 'vision-trio'

type Props = {
  slug: ProductType
  color: string
  icon: string
  images?: string[]
  alt?: string
  className?: string
  activeIndex?: number
}

const VISION_GRAPHICS = {
  gradient: 'from-[#0d1828] via-[#0a1a2e] to-[#0d1828]',
  elements: (
    <svg viewBox="0 0 400 400" className="w-full h-full" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="vision-glow">
          <stop offset="0%" stopColor="#10BFD8" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#10BFD8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="vision-lens" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5CE6B" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#10BFD8" stopOpacity="0.35" />
        </linearGradient>
      </defs>
      <circle cx="200" cy="200" r="150" fill="url(#vision-glow)" />
      {/* Front frame */}
      <rect x="70" y="165" width="260" height="76" rx="32" fill="#0d1219" stroke="#10BFD8" strokeOpacity="0.4" strokeWidth="2" />
      <rect x="86" y="177" width="104" height="52" rx="22" fill="url(#vision-lens)" stroke="#F5CE6B" strokeOpacity="0.5" strokeWidth="1.5" />
      <rect x="210" y="177" width="104" height="52" rx="22" fill="url(#vision-lens)" stroke="#F5CE6B" strokeOpacity="0.5" strokeWidth="1.5" />
      <path d="M190 190 Q200 182 210 190" stroke="#10BFD8" strokeOpacity="0.7" strokeWidth="3" />
      {/* Side lenses */}
      <path d="M70 175 Q48 180 44 205 Q48 230 70 235 Z" fill="url(#vision-lens)" stroke="#10BFD8" strokeOpacity="0.5" strokeWidth="1.5" />
      <path d="M330 175 Q352 180 356 205 Q352 230 330 235 Z" fill="url(#vision-lens)" stroke="#10BFD8" strokeOpacity="0.5" strokeWidth="1.5" />
      {/* Light rays */}
      <g stroke="#10BFD8" strokeOpacity="0.25" strokeWidth="1.5">
        <line x1="30" y1="140" x2="60" y2="160" />
        <line x1="370" y1="140" x2="340" y2="160" />
        <line x1="30" y1="270" x2="60" y2="250" />
        <line x1="370" y1="270" x2="340" y2="250" />
      </g>
    </svg>
  ),
}

export default function ProductImage({ slug, color, icon, images, alt, className = '', activeIndex = 0 }: Props) {
  const [imgError, setImgError] = useState<Record<number, boolean>>({})

  const hasRealImage = images && images.length > activeIndex && !imgError[activeIndex]

  return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: hasRealImage ? '#f5f0eb' : color }}>
      {!hasRealImage && (
        <>
          <div className={`absolute inset-0 bg-gradient-to-br ${VISION_GRAPHICS.gradient}`} />
          <div className="absolute inset-0 flex items-center justify-center">
            {VISION_GRAPHICS.elements}
          </div>
        </>
      )}

      {hasRealImage && (
        <img
          key={`${slug}-${activeIndex}`}
          src={images![activeIndex]}
          alt={alt || 'Product'}
          onError={() => setImgError(prev => ({ ...prev, [activeIndex]: true }))}
          className="absolute inset-0 h-full w-full object-contain p-3 sm:p-4"
          style={{ objectPosition: 'center center' }}
        />
      )}
    </div>
  )
}
