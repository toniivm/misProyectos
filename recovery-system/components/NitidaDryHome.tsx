'use client'

import { useEffect, useState, type ReactNode } from 'react'
import Link from 'next/link'
import { useLocale } from 'next-intl'
import {
  ArrowRight, Check, ChevronDown, CreditCard, Minus, RotateCcw,
  ShieldCheck, Truck, X,
} from 'lucide-react'
import { useCart } from '../context/CartContext'
import Header from './Header'

const PLANS = [
  { slug: 'dry', qty: 1, price: 39.99, labelEs: '1 unidad', labelEn: '1 unit', perUnit: '39,99 €', saveEs: '', saveEn: '' },
  { slug: 'dry-duo', qty: 2, price: 69.99, labelEs: '2 unidades', labelEn: '2 units', perUnit: '35,00 €', saveEs: 'Ahorras 9,99 €', saveEn: 'Save €9.99' },
  { slug: 'dry-trio', qty: 3, price: 94.99, labelEs: '3 unidades', labelEn: '3 units', perUnit: '31,66 €', saveEs: 'Ahorras 24,98 €', saveEn: 'Save €24.98' },
]

const eur = (n: number) => n.toFixed(2).replace('.', ',') + ' €'

const COPY = {
  es: {
    eyebrow: 'Nº 01 — Cuidado del calzado',
    titleA: 'Secos',
    titleB: 'antes del',
    titleC: 'primer café.',
    heroSub: 'El secador que trabaja de noche. Aire caliente a 360°, temporizador de 3, 6 o 9 horas y apagado automático. Tú solo lo enchufas.',
    heroMeta: '130 W · 360° · 3/6/9 h · Plegable',
    cta: 'Comprar Nítida Dry',
    secondary: 'Ver cómo funciona',
    priceNote: 'IVA incluido · Envío gratis',
    choose: 'Elige tu pack',
    recommended: 'Recomendado',
    ticker: ['Aire 360°', 'Temporizador 3/6/9 h', 'Apagado automático', '130 W', 'Se pliega', '2 años de garantía', 'Envío gratis'],
    problemLabel: 'El problema',
    problemTitle: 'La humedad no se va con un trapo.',
    problemIntro: 'El zapato se seca por fuera. La plantilla, la puntera y el talón siguen empapados. Y por la mañana vuelve el olor.',
    problems: [
      { n: '01', title: 'La plantilla sigue mojada', text: 'El agua se queda en la parte que no ves. El periódico no llega hasta ahí.' },
      { n: '02', title: 'El radiador seca por fuera', text: 'Calienta la piel y deforma el cuero. La humedad sigue dentro.' },
      { n: '03', title: 'El olor vuelve', text: 'La humedad y el calor son el sitio perfecto para las bacterias.' },
    ],
    ritualLabel: 'El ritual',
    ritualTitle: 'Llegas. Colocas. Te olvidas.',
    ritualIntro: 'Tres gestos y el trabajo lo hace el aire.',
    steps: [
      { n: '01', title: 'Coloca los tubos', text: 'Dentro del calzado, hasta la puntera y el talón. Sin herramientas.', chip: 'Sin herramientas' },
      { n: '02', title: 'Elige el tiempo', text: '3 horas para zapatillas. 6 o 9 para botas y calzado grueso.', chip: 'Temporizador' },
      { n: '03', title: 'Duerme tranquilo', text: 'Se apaga solo. Por la mañana está seco y sin olor a humedad.', chip: 'Apagado automático' },
    ],
    videoTitle: 'Así trabaja, sin que lo mires.',
    videoSub: 'Aire templado y constante por dos tubos perforados. No es un chorro de calor: es circulación.',
    detailLabel: 'El detalle',
    detailTitle: 'Lo que no se ve en la foto.',
    details: [
      { n: '01', img: '/images/dry/detail-vents.jpg', title: 'Dos tubos, no uno', text: 'El aire sale por toda la superficie perforada. Llega a la puntera y al talón.' },
      { n: '02', img: '/images/dry/detail-panel.jpg', title: 'Tres tiempos', text: '3, 6 o 9 horas. Un botón y se acabó.' },
      { n: '03', img: '/images/dry/folded.jpg', title: 'Se guarda plano', text: 'Se pliega y cabe en un cajón. 130 W y cable de 1,2 m.' },
    ],
    compareLabel: 'La comparativa',
    compareTitle: 'Radiador, periódico o Nítida Dry.',
    compareIntro: 'La diferencia no es la potencia: es que el aire llega donde el trapo no.',
    compareHead: ['', 'Nítida Dry', 'Radiador', 'Periódico'],
    compareRows: [
      ['Seca por dentro', true, false, false],
      ['No deforma el cuero', true, 'A veces', true],
      ['Se apaga solo', true, false, false],
      ['Sin olor a humedad', true, false, false],
      ['Se guarda en un cajón', true, false, false],
    ] as const,
    guaranteeLabel: 'La garantía',
    guaranteeTitle: '30 días para probarlo. 2 años para olvidarte.',
    guaranteeBody: 'Úsalo con tu calzado real. Si no notas la diferencia, lo recogemos y te devolvemos el dinero.',
    guaranteeSeal: '30 días · 2 años',
    faqLabel: 'Preguntas',
    faqTitle: 'Antes de comprar.',
    faqSupport: '¿Otra duda? Escríbenos a hola@noctip.com',
    faqs: [
      ['¿Cuánto tarda en secar?', 'Para unas zapatillas húmedas, 3 horas suelen bastar. Para botas gruesas o muy empapadas, usa 6 o 9 horas. El tiempo depende del material y de la humedad.'],
      ['¿Sirve para botas altas?', 'Sí. Los tubos llegan hasta la puntera y el aire sale por toda la superficie. Para botas muy altas, colócalas con la caña hacia arriba.'],
      ['¿Hace ruido?', 'Es un ventilador suave. Se puede dejar en el recibidor o en el baño por la noche.'],
      ['¿Es seguro dejarlo toda la noche?', 'Sí. Se apaga solo al terminar el tiempo y funciona a temperatura constante. No deja el calzado ardiendo.'],
      ['¿Se calienta mucho el calzado?', 'No. El aire es templado y constante, no un chorro de calor fuerte. Por eso vale para cuero, gamuza y tejidos.'],
      ['¿Qué incluye la caja?', 'El secador, dos tubos de aire, el manual y el cable de 1,2 m. Llega montado.'],
      ['¿Cuánto tarda el envío?', 'Preparamos el pedido en 24 horas laborables. La entrega suele tardar entre 3 y 7 días laborables con seguimiento.'],
      ['¿Puedo devolverlo?', 'Sí. Tienes 30 días desde la entrega. Nos escribes y te indicamos cómo devolverlo.'],
    ],
    finalLabel: 'Nítida Dry',
    finalTitle: 'Mañana te pones zapatos secos.',
    finalSub: '130 W · Temporizador 3/6/9 h · Garantía de 2 años.',
    finalCta: 'Comprar ahora',
    reviewsNote: 'Producto nuevo. Aún no hay reseñas: las que veas aquí serán de compras reales.',
  },
  en: {
    eyebrow: 'No. 01 — Footwear care',
    titleA: 'Dry',
    titleB: 'before the',
    titleC: 'first coffee.',
    heroSub: 'The dryer that works overnight. 360° warm air, a 3, 6 or 9-hour timer and automatic shut-off. You just plug it in.',
    heroMeta: '130 W · 360° · 3/6/9 h · Foldable',
    cta: 'Buy Nítida Dry',
    secondary: 'See how it works',
    priceNote: 'VAT included · Free shipping',
    choose: 'Choose your pack',
    recommended: 'Recommended',
    ticker: ['360° air', '3/6/9 h timer', 'Auto shut-off', '130 W', 'Folds flat', '2-year warranty', 'Free shipping'],
    problemLabel: 'The problem',
    problemTitle: 'Damp does not leave with a cloth.',
    problemIntro: 'The shoe dries on the outside. The insole, the toe and the heel stay soaked. And the smell comes back in the morning.',
    problems: [
      { n: '01', title: 'The insole stays wet', text: 'Water stays where you cannot see it. Newspaper never reaches there.' },
      { n: '02', title: 'The radiator dries the outside', text: 'It heats the leather and warps it. The damp stays inside.' },
      { n: '03', title: 'The smell returns', text: 'Damp and warmth are the perfect place for bacteria.' },
    ],
    ritualLabel: 'The ritual',
    ritualTitle: 'Arrive. Place. Forget.',
    ritualIntro: 'Three gestures and the air does the work.',
    steps: [
      { n: '01', title: 'Place the tubes', text: 'Inside the footwear, all the way to the toe and heel. No tools.', chip: 'No tools' },
      { n: '02', title: 'Choose the time', text: '3 hours for trainers. 6 or 9 for boots and thick footwear.', chip: 'Timer' },
      { n: '03', title: 'Sleep easy', text: 'It switches off by itself. Dry and damp-free in the morning.', chip: 'Auto shut-off' },
    ],
    videoTitle: 'It works while you look away.',
    videoSub: 'Gentle, constant warm air through two perforated tubes. Not a blast of heat: circulation.',
    detailLabel: 'The detail',
    detailTitle: 'What the photo does not show.',
    details: [
      { n: '01', img: '/images/dry/detail-vents.jpg', title: 'Two tubes, not one', text: 'Air comes out along the whole perforated surface. It reaches the toe and the heel.' },
      { n: '02', img: '/images/dry/detail-panel.jpg', title: 'Three times', text: '3, 6 or 9 hours. One button and done.' },
      { n: '03', img: '/images/dry/folded.jpg', title: 'Folds flat', text: 'It folds into a drawer. 130 W and a 1.2 m cable.' },
    ],
    compareLabel: 'The comparison',
    compareTitle: 'Radiator, newspaper or Nítida Dry.',
    compareIntro: 'The difference is not power: it is that air reaches where a cloth cannot.',
    compareHead: ['', 'Nítida Dry', 'Radiator', 'Newspaper'],
    compareRows: [
      ['Dries from the inside', true, false, false],
      ['Does not warp leather', true, 'Sometimes', true],
      ['Switches off by itself', true, false, false],
      ['No damp smell', true, false, false],
      ['Fits in a drawer', true, false, false],
    ] as const,
    guaranteeLabel: 'The guarantee',
    guaranteeTitle: '30 days to try it. 2 years to forget about it.',
    guaranteeBody: 'Use it with your real footwear. If you do not notice a difference, we collect it and refund you.',
    guaranteeSeal: '30 days · 2 years',
    faqLabel: 'Questions',
    faqTitle: 'Before you buy.',
    faqSupport: 'Another question? Write to hola@noctip.com',
    faqs: [
      ['How long does it take to dry?', 'For damp trainers, 3 hours is usually enough. For thick or soaked boots, use 6 or 9 hours. Time depends on the material and the dampness.'],
      ['Does it work with tall boots?', 'Yes. The tubes reach the toe and air comes out along the whole surface. For very tall boots, place them with the shaft up.'],
      ['Is it noisy?', 'It is a gentle fan. You can leave it in the hallway or bathroom overnight.'],
      ['Is it safe to leave on all night?', 'Yes. It switches off automatically when the timer ends and runs at a constant temperature. It does not leave footwear burning hot.'],
      ['Does it get the shoes very hot?', 'No. The air is warm and constant, not a blast of heat. That is why it is suitable for leather, suede and fabrics.'],
      ['What is in the box?', 'The dryer, two air tubes, the manual and the 1.2 m cable. It arrives assembled.'],
      ['How long does shipping take?', 'We prepare the order within 24 working hours. Delivery usually takes 3 to 7 working days with tracking.'],
      ['Can I return it?', 'Yes. You have 30 days from delivery. Write to us and we will tell you how to return it.'],
    ],
    finalLabel: 'Nítida Dry',
    finalTitle: 'Dry shoes tomorrow morning.',
    finalSub: '130 W · 3/6/9 h timer · 2-year warranty.',
    finalCta: 'Buy now',
    reviewsNote: 'New product. No reviews yet: any you see here will come from real purchases.',
  },
}

function Reveal({ children, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return <div className={className}>{children}</div>
}

export default function NitidaDryHome() {
  const locale = useLocale()
  const isEs = locale === 'es'
  const copy = isEs ? COPY.es : COPY.en
  const { add, open } = useCart()
  const [plan, setPlan] = useState(0)
  const selected = PLANS[plan]
  const [showSticky, setShowSticky] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowSticky(window.scrollY > 760)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const buy = () => {
    add({
      slug: selected.slug,
      name: selected.qty === 1 ? 'Nítida Dry' : `Nítida Dry — Pack ${selected.qty}`,
      price: selected.price,
      icon: '',
    })
    open()
  }

  return (
    <div className="min-h-screen bg-[#F3EEE4] text-[#15211D]">
      <Header />
      <main className="pb-24 lg:pb-0">
        {/* HERO */}
        <section className="grain relative overflow-hidden">
          <div className="relative z-[2] mx-auto max-w-[1360px] px-4 pt-8 sm:px-6 sm:pt-12 lg:pt-16">
            <div className="grid items-end gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-6">
              <div className="relative z-10">
                <div className="flex items-center gap-3">
                  <span className="h-px w-10 bg-[#15211D]/35" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#15211D]/60">{copy.eyebrow}</span>
                </div>

                <h1 className="font-display mt-5 text-[clamp(3.5rem,8.4vw,7rem)] font-normal leading-[0.86] tracking-[-0.045em] text-[#15211D]">
                  {copy.titleA}
                  <br />
                  {copy.titleB}
                  <br />
                  <em className="text-[#B64E2E]">{copy.titleC}</em>
                </h1>

                <p className="mt-6 max-w-[440px] text-[15px] leading-[1.7] text-[#4B5A54] sm:text-[16px]">
                  {copy.heroSub}
                </p>

                <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#15211D]/55">{copy.heroMeta}</p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <button
                    onClick={buy}
                    className="group inline-flex min-h-[56px] items-center justify-center gap-2 rounded-full bg-[#15211D] px-7 py-4 text-[14px] font-bold text-[#F3EEE4] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0C2B25] active:scale-[0.99]"
                  >
                    {selected.qty === 1 ? copy.cta : (isEs ? 'Comprar pack' : 'Buy pack')} — {eur(selected.price)}
                    <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </button>
                  <a
                    href="#ritual"
                    className="inline-flex min-h-[56px] items-center justify-center gap-2 rounded-full border border-[#15211D]/25 px-6 py-4 text-[13px] font-semibold text-[#15211D] transition hover:border-[#15211D]/60"
                  >
                    {copy.secondary}
                  </a>
                </div>
              </div>

              {/* COMPOSITION */}
              <div className="relative -mx-4 h-[400px] sm:mx-0 sm:h-[500px] lg:h-[620px]">
                <div className="absolute right-0 top-0 h-[78%] w-[74%] rounded-t-[999px] bg-[#C25A36]" />
                <div className="absolute right-[6%] top-[4%] h-[70%] w-[60%] rounded-t-[999px] border border-[#F3EEE4]/30" />

                <div className="absolute bottom-0 left-0 h-[64%] w-[46%] overflow-hidden rounded-[26px] border border-[#15211D]/10 shadow-[0_30px_60px_rgba(21,33,29,0.18)] sm:w-[42%]">
                  <img
                    src="/images/dry/hero-boots.jpg"
                    alt={isEs ? 'Botas con el secador Nítida Dry dentro' : 'Boots with the Nítida Dry dryer inside'}
                    className="h-full w-full object-cover"
                    loading="eager"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#15211D]/60 to-transparent" />
                  <span className="absolute bottom-3 left-3 text-[9px] font-bold uppercase tracking-[0.2em] text-white/80">
                    {isEs ? 'Dentro del calzado' : 'Inside the shoe'}
                  </span>
                </div>

                <img
                  src="/images/dry/cut-g6.png"
                  alt={isEs ? 'Nítida Dry, secador de calzado con dos tubos' : 'Nítida Dry footwear dryer with two tubes'}
                  className="animate-drift absolute bottom-[2%] right-[10%] w-[72%] drop-shadow-[0_35px_45px_rgba(21,33,29,0.28)] sm:right-[2%] sm:w-[76%] lg:right-[4%] lg:w-[70%]"
                  loading="eager"
                />

                <div className="absolute left-[2%] top-[18%] rounded-full border border-[#15211D]/15 bg-[#F3EEE4]/90 px-4 py-2 backdrop-blur-sm">
                  <span className="font-display text-[20px] leading-none text-[#15211D]">3 h</span>
                  <span className="ml-2 text-[9px] font-bold uppercase tracking-[0.14em] text-[#15211D]/50">{isEs ? 'zapatillas' : 'trainers'}</span>
                </div>

                <div className="absolute right-[2%] top-[52%] rounded-full border border-[#15211D]/15 bg-[#F3EEE4]/90 px-4 py-2 backdrop-blur-sm">
                  <span className="font-display text-[20px] leading-none text-[#15211D]">130 W</span>
                  <span className="ml-2 text-[9px] font-bold uppercase tracking-[0.14em] text-[#15211D]/50">{isEs ? 'bajo consumo' : 'low power'}</span>
                </div>

                <div className="absolute bottom-[8%] left-[2%] hidden rotate-[-90deg] text-[9px] font-bold uppercase tracking-[0.3em] text-[#15211D]/35 sm:block" style={{ transformOrigin: 'left bottom' }}>
                  Nítida Dry · 360°
                </div>              </div>
            </div>
          </div>

          {/* BUY BAR */}
          <div className="relative z-[2] mt-8 border-y border-[#15211D]/12 bg-[#EDE6D8]/60 backdrop-blur-sm sm:mt-10">
            <div className="mx-auto grid max-w-[1360px] gap-4 px-4 py-5 sm:px-6 lg:grid-cols-[auto_1fr_auto] lg:items-center lg:gap-8">
              <div>
                <div className="font-display text-[30px] leading-none tracking-[-0.03em]">{eur(selected.price)}</div>
                <div className="mt-1 text-[10px] uppercase tracking-[0.12em] text-[#15211D]/50">{copy.priceNote}</div>
              </div>

              <div>
                <div className="mb-2 text-[9px] font-bold uppercase tracking-[0.18em] text-[#15211D]/45">{copy.choose}</div>
                <div className="grid grid-cols-3 gap-1.5">
                  {PLANS.map((p, i) => (
                    <button
                      key={p.slug}
                      onClick={() => setPlan(i)}
                      aria-pressed={plan === i}
                      className={`relative rounded-lg border px-3 py-2.5 text-left transition ${plan === i ? 'border-[#15211D] bg-[#15211D] text-[#F3EEE4]' : 'border-[#15211D]/15 bg-transparent hover:border-[#15211D]/40'}`}
                    >
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-bold uppercase tracking-[0.06em]">{isEs ? p.labelEs : p.labelEn}</span>
                        {i === 1 && (
                          <span className={`rounded-full px-1.5 py-0.5 text-[7px] font-bold uppercase tracking-wide ${plan === 1 ? 'bg-[#D98A63] text-[#15211D]' : 'bg-[#15211D] text-[#F3EEE4]'}`}>
                            {copy.recommended}
                          </span>
                        )}
                      </div>
                      <div className="mt-1 flex items-baseline gap-1.5">
                        <span className="text-[12px] font-bold">{eur(p.price)}</span>
                        {p.qty > 1 && (
                          <span className={`text-[9px] ${plan === i ? 'text-[#F3EEE4]/55' : 'text-[#15211D]/45'}`}>{p.perUnit}/ud</span>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={buy}
                className="group inline-flex min-h-[54px] items-center justify-center gap-2 rounded-full bg-[#B64E2E] px-7 py-4 text-[14px] font-bold text-[#FDF8EF] transition-all hover:-translate-y-0.5 hover:bg-[#9F3F23] active:scale-[0.99]"
              >
                {copy.cta} — {eur(selected.price)}
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </section>

        {/* TICKER */}
        <div className="overflow-hidden border-b border-[#15211D]/10 bg-[#0C2B25] py-3 text-[#F3EEE4]">
          <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
            {[...copy.ticker, ...copy.ticker, ...copy.ticker, ...copy.ticker].map((item, i) => (
              <span key={i} className="flex items-center gap-8 text-[10px] font-bold uppercase tracking-[0.22em] text-[#F3EEE4]/70">
                {item}
                <span className="h-1 w-1 rotate-45 bg-[#D98A63]" />
              </span>
            ))}
          </div>
        </div>

        {/* PROBLEM */}
        <section id="problema" className="bg-[#0C2B25] text-[#F3EEE4]">
          <div className="mx-auto max-w-[1360px] px-4 py-20 sm:px-6 sm:py-28">
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-[#F3EEE4]/30" />
                <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#D98A63]">{copy.problemLabel}</span>
              </div>
              <h2 className="font-display mt-6 max-w-[920px] text-[clamp(2.6rem,6.2vw,5.2rem)] font-normal leading-[0.94] tracking-[-0.04em]">
                {copy.problemTitle}
              </h2>
              <p className="mt-6 max-w-[520px] text-[15px] leading-[1.7] text-[#F3EEE4]/60">{copy.problemIntro}</p>
            </Reveal>

            <div className="mt-14 grid gap-8 border-t border-[#F3EEE4]/15 pt-8 md:grid-cols-3 md:gap-10">
              {copy.problems.map((p, i) => (
                <Reveal key={p.n} delay={i * 0.08}>
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-[42px] leading-none text-[#D98A63]">{p.n}</span>
                    <h3 className="text-[15px] font-bold uppercase tracking-[0.04em] text-[#F3EEE4]">{p.title}</h3>
                  </div>
                  <p className="mt-3 pl-[54px] text-[13px] leading-[1.7] text-[#F3EEE4]/55">{p.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* RITUAL */}
        <section id="ritual" className="scroll-mt-24">
          <div className="mx-auto max-w-[1360px] px-4 py-20 sm:px-6 sm:py-28">
            <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
              <div className="relative order-2 lg:order-none">
                <div className="lg:sticky lg:top-28">
                  <div className="relative mx-auto flex h-[420px] max-w-[520px] items-end justify-center rounded-t-[999px] bg-[#E4D8C6] sm:h-[540px]">
                    <img
                      src="/images/dry/cut-studio.png"
                      alt={isEs ? 'Nítida Dry con aire caliente' : 'Nítida Dry with warm air'}
                      className="w-[92%] translate-y-[-2%] drop-shadow-[0_30px_40px_rgba(21,33,29,0.25)]"
                      loading="lazy"
                    />
                    <div className="absolute left-6 top-8 rounded-full bg-[#F3EEE4]/90 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-[#15211D]/60">
                      {isEs ? 'Aire 360°' : '360° air'}
                    </div>
                  </div>
                  <p className="mt-4 text-center font-mono text-[9px] uppercase tracking-[0.26em] text-[#15211D]/40">
                    Nítida Dry — 130 W
                  </p>
                </div>
              </div>

              <div>
                <Reveal>
                  <div className="flex items-center gap-3">
                    <span className="h-px w-10 bg-[#15211D]/30" />
                    <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#B64E2E]">{copy.ritualLabel}</span>
                  </div>
                  <h2 className="font-display mt-6 text-[clamp(2.4rem,5.2vw,4.4rem)] font-normal leading-[0.94] tracking-[-0.04em]">
                    {copy.ritualTitle}
                  </h2>
                  <p className="mt-4 max-w-[420px] text-[15px] leading-[1.7] text-[#4B5A54]">{copy.ritualIntro}</p>
                </Reveal>

                <div className="mt-10 divide-y divide-[#15211D]/12 border-t border-[#15211D]/12">
                  {copy.steps.map((s, i) => (
                    <Reveal key={s.n} delay={i * 0.06}>
                      <div className="flex gap-5 py-7">
                        <span className="font-display w-12 shrink-0 text-[34px] leading-none text-[#B64E2E]">{s.n}</span>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-[17px] font-bold tracking-[-0.01em]">{s.title}</h3>
                            <span className="rounded-full border border-[#15211D]/15 px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.12em] text-[#15211D]/45">{s.chip}</span>
                          </div>
                          <p className="mt-1.5 text-[13px] leading-[1.7] text-[#4B5A54]">{s.text}</p>
                        </div>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* VIDEO BAND */}
        <section className="relative overflow-hidden bg-[#0C2B25]">
          <div className="mx-auto grid max-w-[1360px] items-center gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:py-20">
            <div className="overflow-hidden rounded-[24px] border border-[#F3EEE4]/15">
              <video
                className="aspect-[16/9] w-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster="/images/dry/studio.jpg"
                aria-label={isEs ? 'Nítida Dry funcionando' : 'Nítida Dry in use'}
              >
                <source src="/videos/dry-loop-wide.mp4" type="video/mp4" />
              </video>
            </div>
            <div>
              <h2 className="font-display text-[clamp(2rem,4vw,3.2rem)] font-normal leading-[0.98] tracking-[-0.03em] text-[#F3EEE4]">
                {copy.videoTitle}
              </h2>
              <p className="mt-4 max-w-[360px] text-[13px] leading-[1.7] text-[#F3EEE4]/55">{copy.videoSub}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {[isEs ? '130 W' : '130 W', isEs ? '3/6/9 h' : '3/6/9 h', isEs ? 'Se apaga solo' : 'Auto shut-off'].map((t) => (
                  <span key={t} className="rounded-full border border-[#F3EEE4]/20 px-3 py-1.5 text-[10px] font-semibold text-[#F3EEE4]/70">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* DETAIL */}
        <section id="detalle" className="bg-[#EAE2D4]">
          <div className="mx-auto max-w-[1360px] px-4 py-20 sm:px-6 sm:py-28">
            <Reveal>
              <div className="flex flex-wrap items-end justify-between gap-6">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="h-px w-10 bg-[#15211D]/30" />
                    <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#B64E2E]">{copy.detailLabel}</span>
                  </div>
                  <h2 className="font-display mt-5 text-[clamp(2.4rem,5vw,4.2rem)] font-normal leading-[0.94] tracking-[-0.04em]">{copy.detailTitle}</h2>
                </div>
                <p className="max-w-[300px] text-[12px] leading-[1.7] text-[#4B5A54]/70">{copy.reviewsNote}</p>
              </div>
            </Reveal>

            <div className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5">
              {copy.details.map((d, i) => (
                <Reveal key={d.n} delay={i * 0.08}>
                  <figure className="group">
                    <div className={`overflow-hidden rounded-[20px] bg-[#F3EEE4] ${i === 1 ? 'md:mt-10' : ''}`}>
                      <img
                        src={d.img}
                        alt={d.title}
                        className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        loading="lazy"
                      />
                    </div>
                    <figcaption className="mt-4 flex items-start gap-3">
                      <span className="font-display text-[22px] leading-none text-[#B64E2E]">{d.n}</span>
                      <div>
                        <h3 className="text-[14px] font-bold tracking-[-0.01em]">{d.title}</h3>
                        <p className="mt-1 text-[12px] leading-[1.6] text-[#4B5A54]/75">{d.text}</p>
                      </div>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* COMPARISON */}
        <section>
          <div className="mx-auto max-w-[1100px] px-4 py-20 sm:px-6 sm:py-28">
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-[#15211D]/30" />
                <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#B64E2E]">{copy.compareLabel}</span>
              </div>
              <h2 className="font-display mt-5 max-w-[760px] text-[clamp(2.2rem,4.8vw,3.8rem)] font-normal leading-[0.96] tracking-[-0.04em]">{copy.compareTitle}</h2>
              <p className="mt-4 max-w-[520px] text-[14px] leading-[1.7] text-[#4B5A54]">{copy.compareIntro}</p>
            </Reveal>

            <div className="mt-10 border-t border-[#15211D]/20">
              <div className="grid grid-cols-4 gap-2 py-3">
                {copy.compareHead.map((h, i) => (
                  <div key={i} className={`text-[9px] font-bold uppercase tracking-[0.12em] sm:text-[10px] ${i === 1 ? 'text-[#B64E2E]' : 'text-[#15211D]/45'}`}>{h}</div>
                ))}
              </div>
              {copy.compareRows.map((row, idx) => (
                <div key={idx} className="grid grid-cols-4 items-center gap-2 border-t border-[#15211D]/10 py-4">
                  {row.map((cell, i) => (
                    <div key={i} className={`text-[11px] sm:text-[13px] ${i === 0 ? 'pr-2 font-semibold text-[#15211D]' : 'flex justify-center'}`}>
                      {cell === true ? (
                        <Check size={16} className={i === 1 ? 'text-[#B64E2E]' : 'text-[#15211D]/45'} />
                      ) : cell === false ? (
                        <X size={15} className="text-[#15211D]/20" />
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[10px] text-[#15211D]/50"><Minus size={11} />{cell}</span>
                      )}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* GUARANTEE */}
        <section id="garantia" className="bg-[#B64E2E] text-[#FDF8EF]">
          <div className="mx-auto grid max-w-[1360px] items-center gap-10 px-4 py-20 sm:px-6 sm:py-24 lg:grid-cols-[1.2fr_0.8fr]">
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-[#FDF8EF]/40" />
                <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#FDF8EF]/70">{copy.guaranteeLabel}</span>
              </div>
              <h2 className="font-display mt-6 max-w-[760px] text-[clamp(2.4rem,5.4vw,4.6rem)] font-normal leading-[0.94] tracking-[-0.04em]">
                {copy.guaranteeTitle}
              </h2>
              <p className="mt-5 max-w-[480px] text-[14px] leading-[1.7] text-[#FDF8EF]/75">{copy.guaranteeBody}</p>
            </Reveal>

            <div className="flex justify-center lg:justify-end">
              <div className="relative flex h-[190px] w-[190px] items-center justify-center rounded-full border border-[#FDF8EF]/45">
                <div className="absolute inset-3 rounded-full border border-[#FDF8EF]/20" />
                <div className="text-center">
                  <ShieldCheck size={26} className="mx-auto text-[#FDF8EF]" />
                  <div className="font-display mt-2 text-[17px] leading-tight">{copy.guaranteeSeal}</div>
                  <div className="mt-1 text-[8px] font-bold uppercase tracking-[0.24em] text-[#FDF8EF]/60">Nítida</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="mx-auto max-w-[1200px] px-4 py-20 sm:px-6 sm:py-28">
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <Reveal>
              <div className="lg:sticky lg:top-28">
                <div className="flex items-center gap-3">
                  <span className="h-px w-10 bg-[#15211D]/30" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#B64E2E]">{copy.faqLabel}</span>
                </div>
                <h2 className="font-display mt-5 text-[clamp(2.2rem,4.6vw,3.6rem)] font-normal leading-[0.96] tracking-[-0.04em]">{copy.faqTitle}</h2>
                <a href="mailto:hola@noctip.com" className="mt-5 inline-block border-b border-[#15211D]/30 pb-0.5 text-[12px] text-[#4B5A54] transition hover:border-[#15211D] hover:text-[#15211D]">
                  {copy.faqSupport}
                </a>
              </div>
            </Reveal>

            <div className="border-t border-[#15211D]/15">
              {copy.faqs.map(([q, a]) => (
                <details key={q} className="group border-b border-[#15211D]/12">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-[14px] font-semibold text-[#15211D] [&::-webkit-details-marker]:hidden">
                    {q}
                    <ChevronDown size={16} className="shrink-0 text-[#B64E2E] transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="pb-5 pr-6 text-[13px] leading-[1.75] text-[#4B5A54]">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="relative overflow-hidden bg-[#0C2B25] text-[#F3EEE4]">
          <div className="mx-auto grid max-w-[1360px] items-center gap-6 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="py-16 sm:py-24">
              <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#D98A63]">{copy.finalLabel}</span>
              <h2 className="font-display mt-4 max-w-[620px] text-[clamp(2.6rem,5.8vw,4.8rem)] font-normal leading-[0.92] tracking-[-0.04em]">
                {copy.finalTitle}
              </h2>
              <p className="mt-4 text-[12px] text-[#F3EEE4]/55">{copy.finalSub}</p>
              <button
                onClick={buy}
                className="group mt-7 inline-flex min-h-[54px] items-center gap-2 rounded-full bg-[#F3EEE4] px-7 py-4 text-[14px] font-bold text-[#15211D] transition hover:-translate-y-0.5 hover:bg-[#D98A63]"
              >
                {copy.finalCta} — {eur(selected.price)}
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </button>
            </div>
            <div className="relative h-[320px] sm:h-[420px] lg:h-[520px]">
              <img
                src="/images/dry/cut-g6.png"
                alt="Nítida Dry"
                className="absolute bottom-0 right-[-8%] w-[105%] max-w-none drop-shadow-[0_30px_50px_rgba(0,0,0,0.4)] sm:right-[-4%] sm:w-[92%]"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        {/* TRUST STRIP */}
        <section className="border-t border-[#15211D]/10 bg-[#EAE2D4]">
          <div className="mx-auto grid max-w-[1360px] grid-cols-2 gap-4 px-4 py-8 sm:grid-cols-4 sm:px-6">
            {[
              { icon: Truck, t: isEs ? 'Envío gratis' : 'Free shipping', s: isEs ? 'Con seguimiento' : 'Tracked' },
              { icon: RotateCcw, t: isEs ? '30 días' : '30 days', s: isEs ? 'Devolución sencilla' : 'Easy returns' },
              { icon: ShieldCheck, t: isEs ? '2 años' : '2 years', s: isEs ? 'Garantía' : 'Warranty' },
              { icon: CreditCard, t: isEs ? 'Pago seguro' : 'Secure payment', s: 'Stripe · Bizum' },
            ].map(({ icon: Icon, t, s }) => (
              <div key={t} className="flex items-center gap-2.5">
                <Icon size={16} className="text-[#B64E2E]" />
                <div>
                  <div className="text-[11px] font-bold">{t}</div>
                  <div className="text-[9px] uppercase tracking-[0.08em] text-[#15211D]/45">{s}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* STICKY MOBILE CTA */}
      {showSticky && (
        <div className="sticky-cta fixed inset-x-0 bottom-0 z-40 border-t border-[#15211D]/12 bg-[#F3EEE4]/95 px-3 py-2.5 backdrop-blur-md lg:hidden">
          <div className="mx-auto flex max-w-[520px] items-center gap-3">
            <div className="min-w-0 flex-1">
              <div className="font-display text-[18px] leading-none">{eur(selected.price)}</div>
              <div className="mt-0.5 truncate text-[9px] uppercase tracking-[0.08em] text-[#15211D]/45">{copy.priceNote}</div>
            </div>
            <button
              onClick={buy}
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#15211D] px-5 py-3 text-[12px] font-bold text-[#F3EEE4] active:scale-[0.99]"
            >
              {copy.cta}
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
