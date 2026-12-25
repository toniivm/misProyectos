'use client'

import { motion } from 'framer-motion'
import { useLocale } from 'next-intl'
import { Eye, Zap, Heart, Shield, Clock, Glasses } from 'lucide-react'

const EASE_OUT = [0.0, 0.0, 0.2, 1] as const

interface ProductBenefitsProps {
  slug: string
}

interface Benefit {
  icon: any
  title: string
  titleEn: string
  description: string
  descriptionEn: string
}

const BENEFITS: Record<string, Benefit[]> = {
  vision: [
    { icon: Eye, title: 'Más visión lateral', titleEn: 'Wider side vision', description: 'Las lentes laterales amplían tu campo de visión para ver lo que viene de los lados.', descriptionEn: 'Side lenses widen your field of view so you see what comes from the sides.' },
    { icon: Zap, title: 'Filtro amarillo UV400', titleEn: 'Yellow UV400 filter', description: 'Suaviza el resplandor de los faros y reduce la luz que molesta al conducir de noche.', descriptionEn: 'Softens headlight glare and cuts the light that gets in the way at night.' },
    { icon: Glasses, title: 'Sobre tus gafas graduadas', titleEn: 'Fits over prescription glasses', description: 'Te las pones encima de tus gafas. Sin instalación ni adaptaciones.', descriptionEn: 'They go right over your prescription glasses. No fitting or setup.' },
    { icon: Shield, title: 'Protección UV400', titleEn: 'UV400 protection', description: 'Filtro UV400 pensado para la conducción nocturna y la luz intensa.', descriptionEn: 'UV400 filter designed for night driving and harsh light.' },
    { icon: Clock, title: '30 días para probarlas', titleEn: '30 days to try', description: 'Pruébalas en tus trayectos reales. Si no te convencen, tienes 30 días.', descriptionEn: 'Try them on your real drives. You have 30 days to decide.' },
    { icon: Heart, title: '2 años de garantía', titleEn: '2-year warranty', description: 'Dos años de garantía para conducir con tranquilidad.', descriptionEn: 'Two years of warranty for peace of mind on the road.' },
  ],
}

export default function ProductBenefits({ slug }: ProductBenefitsProps) {
  const locale = useLocale()
  const isEs = locale === 'es'
  const benefits = BENEFITS[slug]

  if (!benefits) return null

  return (
    <section className="py-12 sm:py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.5, ease: EASE_OUT }}
      >
        <div className="text-center mb-8 sm:mb-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#10BFD8]/10 px-3 py-1 text-[10px] sm:text-[11px] font-semibold text-[#10BFD8] uppercase tracking-wide mb-3">
            {isEs ? 'Beneficios' : 'Benefits'}
          </span>
          <h2 className="font-heading text-[22px] sm:text-[28px] font-bold text-[#f2eee7]">
            {isEs ? 'Por qué te va a encantar' : 'Why you\'ll love it'}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {benefits.map((benefit, idx) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08, duration: 0.5, ease: EASE_OUT }}
              className="rounded-2xl border border-white/[0.06] bg-[#0d1219] p-5"
            >
              <div className="flex items-start gap-3 mb-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#10BFD8]/10">
                  <benefit.icon size={18} className="text-[#10BFD8]" />
                </div>
                <div>
                  <h3 className="text-[14px] font-bold text-[#f2eee7]">
                    {isEs ? benefit.title : benefit.titleEn}
                  </h3>
                  <p className="text-[12px] leading-[1.5] text-[#8791a1] mt-1">
                    {isEs ? benefit.description : benefit.descriptionEn}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
