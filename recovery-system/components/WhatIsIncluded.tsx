'use client'

import { motion } from 'framer-motion'
import { useLocale } from 'next-intl'
import { Package, Check } from 'lucide-react'

const EASE_OUT = [0.0, 0.0, 0.2, 1] as const

interface WhatIsIncludedProps {
  slug: string
}

interface IncludedItem {
  name: string
  nameEn: string
}

const INCLUDED: Record<string, IncludedItem[]> = {
  vision: [
    { name: 'Gafas Noctip con lentes laterales', nameEn: 'Noctip glasses with side lenses' },
    { name: 'Filtro amarillo UV400', nameEn: 'Yellow UV400 filter' },
    { name: 'Manual de usuario', nameEn: 'User manual' },
  ],
}

const SPECS: Record<string, { label: string; labelEn: string; value: string; valueEn: string }[]> = {
  vision: [
    { label: 'Filtro', labelEn: 'Filter', value: 'Amarillo UV400', valueEn: 'Yellow UV400' },
    { label: 'Lentes', labelEn: 'Lenses', value: 'Frontales + laterales', valueEn: 'Front + side lenses' },
    { label: 'Uso', labelEn: 'Fit', value: 'Sobre gafas graduadas', valueEn: 'Over prescription glasses' },
    { label: 'Garantía', labelEn: 'Warranty', value: '2 años · 30 días de prueba', valueEn: '2 years · 30-day trial' },
  ],
}

export default function WhatIsIncluded({ slug }: WhatIsIncludedProps) {
  const locale = useLocale()
  const isEs = locale === 'es'
  const items = INCLUDED[slug]
  const specs = SPECS[slug]

  if (!items) return null

  return (
    <section className="py-12 sm:py-16 border-t border-white/[0.06]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.5, ease: EASE_OUT }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#10BFD8]/10">
            <Package size={18} className="text-[#10BFD8]" />
          </div>
          <h2 className="font-heading text-[20px] sm:text-[24px] font-bold text-[#f2eee7]">
            {isEs ? 'Qué incluye' : 'What\'s included'}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Items */}
          <div className="space-y-3">
            {items.map((item, idx) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.4, ease: EASE_OUT }}
                className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-[#0d1219] p-4"
              >
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#10BFD8]/10">
                  <Check size={12} className="text-[#10BFD8]" />
                </div>
                <span className="text-[13px] font-medium text-[#f2eee7]">
                  {isEs ? item.name : item.nameEn}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Specs */}
          {specs && (
            <div className="rounded-2xl border border-white/[0.06] bg-[#0d1219] p-5">
              <h3 className="text-[14px] font-bold text-[#f2eee7] mb-4">
                {isEs ? 'Especificaciones' : 'Specifications'}
              </h3>
              <div className="space-y-3">
                {specs.map((spec, idx) => (
                  <motion.div
                    key={spec.label}
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1, duration: 0.4, ease: EASE_OUT }}
                    className="flex items-center justify-between"
                  >
                    <span className="text-[12px] text-[#8791a1]">
                      {isEs ? spec.label : spec.labelEn}
                    </span>
                    <span className="text-[12px] font-semibold text-[#f2eee7]">
                      {isEs ? spec.value : spec.valueEn}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </section>
  )
}
