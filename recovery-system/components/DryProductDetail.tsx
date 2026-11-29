'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useLocale } from 'next-intl'
import {
  ArrowRight, Check, ChevronDown, CreditCard, RotateCcw,
  ShieldCheck, Truck,
} from 'lucide-react'
import { useCart } from '../context/CartContext'
import Header from './Header'

const PLANS = [
  { slug: 'dry', qty: 1, price: 39.99, labelEs: '1 unidad', labelEn: '1 unit', perUnit: '39,99 €', saveEs: '', saveEn: '' },
  { slug: 'dry-duo', qty: 2, price: 69.99, labelEs: '2 unidades', labelEn: '2 units', perUnit: '35,00 €', saveEs: 'Ahorras 9,99 €', saveEn: 'Save €9.99' },
  { slug: 'dry-trio', qty: 3, price: 94.99, labelEs: '3 unidades', labelEn: '3 units', perUnit: '31,66 €', saveEs: 'Ahorras 24,98 €', saveEn: 'Save €24.98' },
]

const eur = (n: number) => n.toFixed(2).replace('.', ',') + ' €'

const GALLERY = [
  { kind: 'cut' as const },
  { kind: 'img' as const, src: '/images/dry/hero-boots.jpg' },
  { kind: 'img' as const, src: '/images/dry/studio.jpg' },
  { kind: 'img' as const, src: '/images/dry/folded.jpg' },
  { kind: 'img' as const, src: '/images/dry/detail-vents.jpg' },
]

const COPY = {
  es: {
    breadcrumb: 'Calzado seco',
    eyebrow: 'NÍTIDA DRY · 130 W',
    titleA: 'Secos antes',
    titleB: 'del primer café.',
    sub: 'Aire caliente a 360° que seca tus botas y zapatillas por dentro. Temporizador de 3, 6 o 9 horas y apagado automático. Sin radiadores. Sin periódicos.',
    priceNote: 'IVA incluido · Envío gratis',
    choose: 'Elige tu pack',
    recommended: 'Recomendado',
    add: 'Añadir al carrito',
    added: 'Añadido',
    buyNow: 'Comprar ahora',
    bullets: [
      'Seca el calzado por dentro con aire caliente a 360°',
      'Temporizador de 3, 6 o 9 horas con apagado automático',
      'Dos tubos perforados: llegan a la puntera y al talón',
      '130 W de bajo consumo · se pliega y cabe en un cajón',
    ],
    trust: [
      { icon: Truck, title: 'Envío gratis', sub: 'Con seguimiento' },
      { icon: RotateCcw, title: '30 días', sub: 'Devolución completa' },
      { icon: ShieldCheck, title: '2 años', sub: 'Garantía' },
    ],
    videoTitle: 'Así trabaja, sin que lo mires.',
    videoSub: 'Aire templado y constante por dos tubos perforados. No es un chorro de calor: es circulación.',
    detailTitle: 'Lo que no se ve en la foto.',
    details: [
      { n: '01', img: '/images/dry/detail-vents.jpg', title: 'Dos tubos, no uno', text: 'El aire sale por toda la superficie perforada. Llega a la puntera y al talón.' },
      { n: '02', img: '/images/dry/detail-panel.jpg', title: 'Tres tiempos', text: '3, 6 o 9 horas. Un botón y se acabó.' },
      { n: '03', img: '/images/dry/folded.jpg', title: 'Se guarda plano', text: 'Se pliega y cabe en un cajón. 130 W y cable de 1,2 m.' },
    ],
    specsTitle: 'Ficha técnica',
    specs: [
      ['Potencia', '130 W'],
      ['Voltaje', '220-240 V'],
      ['Temporizador', '3 / 6 / 9 horas'],
      ['Apagado', 'Automático al terminar'],
      ['Salidas de aire', '2 tubos perforados, 360°'],
      ['Plegable', 'Sí'],
      ['Cable', '1,2 m'],
      ['Uso', 'Calzado, botas, guantes y calcetines'],
      ['Certificado', 'CE'],
      ['Garantía', '2 años'],
    ],
    faqTitle: 'Preguntas frecuentes',
    faqs: [
      ['¿Cuánto tarda en secar?', 'Para unas zapatillas húmedas, 3 horas suelen bastar. Para botas gruesas o muy empapadas, usa 6 o 9 horas. El tiempo depende del material y de la humedad.'],
      ['¿Sirve para botas altas?', 'Sí. Los tubos llegan hasta la puntera y el aire sale por toda la superficie. Para botas muy altas, colócalas con la caña hacia arriba.'],
      ['¿Hace ruido?', 'Es un ventilador suave. Se puede dejar en el recibidor o en el baño por la noche.'],
      ['¿Es seguro dejarlo toda la noche?', 'Sí. Se apaga solo al terminar el tiempo y funciona a temperatura constante. No deja el calzado ardiendo.'],
      ['¿Se calienta mucho el calzado?', 'No. El aire es templado y constante, no un chorro de calor fuerte. Por eso vale para cuero, gamuza y tejidos.'],
      ['¿Cómo va el envío y el pago?', 'Preparamos el pedido en 24 horas laborables. La entrega suele tardar entre 3 y 7 días laborables con seguimiento. Pagas con tarjeta, Bizum o PayPal en un checkout seguro de Stripe.'],
      ['¿Y si no me convence?', 'Tienes 30 días desde la entrega. Nos escribes, te damos la dirección de devolución y te devolvemos el importe del producto.'],
    ],
    guaranteeTitle: '30 días para probarlo. 2 años para olvidarte.',
    guaranteeSub: 'Si no seca como esperabas, lo recogemos y te devolvemos el dinero.',
    reviewsNote: 'Producto nuevo. Aún no hay reseñas: las que veas aquí serán de compras reales.',
  },
  en: {
    breadcrumb: 'Dry footwear',
    eyebrow: 'NÍTIDA DRY · 130 W',
    titleA: 'Dry before',
    titleB: 'the first coffee.',
    sub: '360° warm air that dries your boots and trainers from the inside. 3, 6 or 9-hour timer and automatic shut-off. No radiators. No newspaper.',
    priceNote: 'VAT included · Free shipping',
    choose: 'Choose your pack',
    recommended: 'Recommended',
    add: 'Add to cart',
    added: 'Added',
    buyNow: 'Buy now',
    bullets: [
      'Dries footwear from the inside with 360° warm air',
      '3, 6 or 9-hour timer with automatic shut-off',
      'Two perforated tubes reach the toe and the heel',
      'Low 130 W consumption · folds flat into a drawer',
    ],
    trust: [
      { icon: Truck, title: 'Free shipping', sub: 'Tracked delivery' },
      { icon: RotateCcw, title: '30 days', sub: 'Full refund' },
      { icon: ShieldCheck, title: '2 years', sub: 'Warranty' },
    ],
    videoTitle: 'It works while you look away.',
    videoSub: 'Gentle, constant warm air through two perforated tubes. Not a blast of heat: circulation.',
    detailTitle: 'What the photo does not show.',
    details: [
      { n: '01', img: '/images/dry/detail-vents.jpg', title: 'Two tubes, not one', text: 'Air comes out along the whole perforated surface. It reaches the toe and the heel.' },
      { n: '02', img: '/images/dry/detail-panel.jpg', title: 'Three times', text: '3, 6 or 9 hours. One button and done.' },
      { n: '03', img: '/images/dry/folded.jpg', title: 'Folds flat', text: 'It folds into a drawer. 130 W and a 1.2 m cable.' },
    ],
    specsTitle: 'Specs',
    specs: [
      ['Power', '130 W'],
      ['Voltage', '220-240 V'],
      ['Timer', '3 / 6 / 9 hours'],
      ['Shut-off', 'Automatic when finished'],
      ['Air outlets', '2 perforated tubes, 360°'],
      ['Foldable', 'Yes'],
      ['Cable', '1.2 m'],
      ['Use', 'Footwear, boots, gloves and socks'],
      ['Certification', 'CE'],
      ['Warranty', '2 years'],
    ],
    faqTitle: 'FAQ',
    faqs: [
      ['How long does it take to dry?', 'For damp trainers, 3 hours is usually enough. For thick or soaked boots, use 6 or 9 hours. Time depends on the material and the dampness.'],
      ['Does it work with tall boots?', 'Yes. The tubes reach the toe and air comes out along the whole surface. For very tall boots, place them with the shaft up.'],
      ['Is it noisy?', 'It is a gentle fan. You can leave it in the hallway or bathroom overnight.'],
      ['Is it safe to leave on all night?', 'Yes. It switches off automatically when the timer ends and runs at a constant temperature. It does not leave footwear burning hot.'],
      ['Does it get the shoes very hot?', 'No. The air is warm and constant, not a blast of heat. That is why it is suitable for leather, suede and fabrics.'],
      ['How do shipping and payment work?', 'We prepare the order within 24 working hours. Delivery usually takes 3 to 7 working days with tracking. Pay by card, Bizum or PayPal in a secure Stripe checkout.'],
      ['What if I do not like it?', 'You have 30 days from delivery. Write to us, we send you the return address and refund the product price.'],
    ],
    guaranteeTitle: '30 days to try it. 2 years to forget about it.',
    guaranteeSub: 'If it does not dry as expected, we collect it and refund you.',
    reviewsNote: 'New product. No reviews yet: any you see here will come from real purchases.',
  },
}

export default function DryProductDetail() {
  const locale = useLocale()
  const isEs = locale === 'es'
  const copy = isEs ? COPY.es : COPY.en
  const { add, open } = useCart()
  const [plan, setPlan] = useState(0)
  const selected = PLANS[plan]
  const [added, setAdded] = useState(false)
  const [activeImg, setActiveImg] = useState(0)
  const [showSticky, setShowSticky] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowSticky(window.scrollY > 620)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const addToCart = (goCheckout = false) => {
    add({
      slug: selected.slug,
      name: selected.qty === 1 ? 'Nítida Dry' : `Nítida Dry — Pack ${selected.qty}`,
      price: selected.price,
      icon: '',
    })
    setAdded(true)
    open()
    window.setTimeout(() => setAdded(false), 2200)
    if (goCheckout) {
      window.setTimeout(() => { window.location.href = `/${locale}/checkout` }, 350)
    }
  }

  const active = GALLERY[activeImg]

  return (
    <div className="min-h-screen bg-[#F3EEE4] text-[#15211D]">
      <Header showBackButton backLabel={isEs ? 'Volver' : 'Back'} backHref={`/${locale}`} />
      <main className="pb-24 lg:pb-0">
        <div className="mx-auto max-w-[1360px] px-4 py-6 sm:px-6 sm:py-10">
          <nav className="flex items-center gap-2 text-[10px] uppercase tracking-[0.12em] text-[#15211D]/45">
            <Link href={`/${locale}`} className="hover:text-[#15211D]">{isEs ? 'Inicio' : 'Home'}</Link>
            <span>/</span>
            <span>{copy.breadcrumb}</span>
          </nav>

          <div className="mt-6 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            {/* GALLERY */}
            <div>
              <div className="relative flex h-[440px] items-end justify-center overflow-hidden rounded-[30px] bg-[#E4D8C6] sm:h-[560px]">
                {active.kind === 'cut' ? (
                  <>
                    <div className="absolute right-0 top-0 h-[76%] w-[62%] rounded-tl-[999px] bg-[#C25A36]" />
                    <img
                      src="/images/dry/cut-g6.png"
                      alt={isEs ? 'Nítida Dry, secador de calzado con dos tubos' : 'Nítida Dry footwear dryer with two tubes'}
                      className="relative z-[2] w-[86%] translate-y-[-1%] drop-shadow-[0_30px_45px_rgba(21,33,29,0.25)]"
                    />
                    <span className="absolute left-5 top-5 z-[3] rounded-full border border-[#15211D]/15 bg-[#F3EEE4]/90 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-[#15211D]/55">
                      {isEs ? 'Llega montado' : 'Arrives assembled'}
                    </span>
                  </>
                ) : (
                  <img
                    src={active.src}
                    alt={isEs ? 'Nítida Dry' : 'Nítida Dry'}
                    className="h-full w-full object-cover"
                  />
                )}
              </div>

              <div className="mt-3 grid grid-cols-5 gap-2">
                {GALLERY.map((g, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImg(idx)}
                    className={`overflow-hidden rounded-xl border bg-[#E4D8C6] transition ${activeImg === idx ? 'border-[#15211D]' : 'border-[#15211D]/10 hover:border-[#15211D]/35'}`}
                    aria-label={`${isEs ? 'Ver imagen' : 'View image'} ${idx + 1}`}
                  >
                    {g.kind === 'cut' ? (
                      <img src="/images/dry/cut-g6.png" alt="" className="aspect-square w-full object-contain p-1" loading="lazy" />
                    ) : (
                      <img src={g.src} alt="" className="aspect-square w-full object-cover" loading="lazy" decoding="async" />
                    )}
                  </button>
                ))}
              </div>

              <div className="mt-4 grid grid-cols-3 divide-x divide-[#15211D]/12 border-y border-[#15211D]/12">
                {[
                  ['3/6/9 h', isEs ? 'temporizador' : 'timer'],
                  ['130 W', isEs ? 'consumo' : 'power'],
                  ['360°', isEs ? 'aire' : 'air'],
                ].map(([k, v]) => (
                  <div key={k} className="px-3 py-3 text-center">
                    <div className="font-display text-[22px] leading-none">{k}</div>
                    <div className="mt-1 text-[9px] uppercase tracking-[0.14em] text-[#15211D]/45">{v}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* BUY BOX */}
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#B64E2E]">{copy.eyebrow}</p>
              <h1 className="font-display mt-3 text-[clamp(2.4rem,4.8vw,4.2rem)] font-normal leading-[0.9] tracking-[-0.045em]">
                {copy.titleA}
                <br />
                <em className="text-[#B64E2E]">{copy.titleB}</em>
              </h1>
              <p className="mt-4 max-w-[480px] text-[14px] leading-[1.7] text-[#4B5A54]">{copy.sub}</p>

              <div className="mt-5 flex items-end gap-3 border-b border-[#15211D]/12 pb-4">
                <div className="font-display text-[40px] leading-none tracking-[-0.03em]">{eur(selected.price)}</div>
                <div className="pb-1 text-[10px] uppercase tracking-[0.12em] text-[#15211D]/45">{copy.priceNote}</div>
              </div>

              <ul className="mt-4 space-y-2">
                {copy.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-[12.5px] leading-[1.55] text-[#3E4F4B]">
                    <Check size={14} className="mt-0.5 shrink-0 text-[#B64E2E]" />
                    {b}
                  </li>
                ))}
              </ul>

              <div className="mt-5">
                <div className="mb-2 text-[9px] font-bold uppercase tracking-[0.18em] text-[#15211D]/45">{copy.choose}</div>
                <div className="space-y-2">
                  {PLANS.map((p, i) => (
                    <button
                      key={p.slug}
                      onClick={() => setPlan(i)}
                      aria-pressed={plan === i}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition ${plan === i ? 'border-[#15211D] bg-[#15211D] text-[#F3EEE4]' : 'border-[#15211D]/15 bg-transparent hover:border-[#15211D]/40'}`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-[0.06em]">{isEs ? p.labelEs : p.labelEn}</span>
                        {i === 1 && (
                          <span className={`rounded-full px-2 py-0.5 text-[7px] font-bold uppercase tracking-wide ${plan === 1 ? 'bg-[#D98A63] text-[#15211D]' : 'bg-[#15211D] text-[#F3EEE4]'}`}>
                            {copy.recommended}
                          </span>
                        )}
                      </div>
                      <div className="flex items-baseline gap-2">
                        {p.saveEs && <span className={`text-[9px] ${plan === i ? 'text-[#D98A63]' : 'text-[#B64E2E]'}`}>{isEs ? p.saveEs : p.saveEn}</span>}
                        <span className="text-[14px] font-bold">{eur(p.price)}</span>
                        {p.qty > 1 && (
                          <span className={`text-[9px] ${plan === i ? 'text-[#F3EEE4]/50' : 'text-[#15211D]/40'}`}>{p.perUnit}/ud</span>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4 space-y-2">
                <button
                  onClick={() => addToCart(false)}
                  className="flex min-h-[56px] w-full items-center justify-center gap-2 rounded-full bg-[#B64E2E] px-6 py-4 text-[14px] font-bold text-[#FDF8EF] transition-all hover:bg-[#9F3F23] active:scale-[0.99]"
                >
                  {added ? <Check size={16} /> : null}
                  {added ? copy.added : copy.add}
                  {!added && <ArrowRight size={16} />}
                </button>
                <button
                  onClick={() => addToCart(true)}
                  className="flex min-h-[50px] w-full items-center justify-center rounded-full border border-[#15211D]/25 px-6 py-3.5 text-[12px] font-semibold text-[#15211D] transition hover:border-[#15211D]"
                >
                  {copy.buyNow}
                </button>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2">
                {copy.trust.map(({ icon: Icon, title, sub }) => (
                  <div key={title} className="flex items-center gap-2">
                    <Icon size={14} className="shrink-0 text-[#B64E2E]" />
                    <div>
                      <div className="text-[10px] font-bold">{title}</div>
                      <div className="text-[8px] uppercase tracking-[0.06em] text-[#15211D]/40">{sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* VIDEO */}
          <section className="mt-14 overflow-hidden rounded-[26px] bg-[#0C2B25] sm:mt-20">
            <div className="grid items-center gap-6 lg:grid-cols-[1.25fr_0.75fr]">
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
              <div className="px-6 pb-7 lg:py-8 lg:pr-8">
                <h2 className="font-display text-[clamp(1.8rem,3.4vw,2.7rem)] font-normal leading-[1] tracking-[-0.03em] text-[#F3EEE4]">
                  {copy.videoTitle}
                </h2>
                <p className="mt-3 max-w-[360px] text-[12px] leading-[1.7] text-[#F3EEE4]/55">{copy.videoSub}</p>
              </div>
            </div>
          </section>

          {/* DETAIL */}
          <section className="mt-14 sm:mt-20">
            <h2 className="font-display text-[clamp(2rem,4vw,3.2rem)] font-normal leading-[0.96] tracking-[-0.04em]">{copy.detailTitle}</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {copy.details.map((d, i) => (
                <figure key={d.n} className={i === 1 ? 'md:mt-8' : ''}>
                  <div className="overflow-hidden rounded-[20px] bg-[#E4D8C6]">
                    <img src={d.img} alt={d.title} className="aspect-[4/5] w-full object-cover" loading="lazy" />
                  </div>
                  <figcaption className="mt-3 flex items-start gap-3">
                    <span className="font-display text-[20px] leading-none text-[#B64E2E]">{d.n}</span>
                    <div>
                      <h3 className="text-[13px] font-bold">{d.title}</h3>
                      <p className="mt-1 text-[11px] leading-[1.6] text-[#4B5A54]/75">{d.text}</p>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>

          {/* SPECS + FAQ */}
          <section className="mt-14 grid gap-10 sm:mt-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <h2 className="font-display text-[clamp(1.8rem,3.4vw,2.8rem)] font-normal leading-[1] tracking-[-0.03em]">{copy.specsTitle}</h2>
              <div className="mt-5 border-t border-[#15211D]/15">
                {copy.specs.map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between gap-4 border-b border-[#15211D]/10 py-3 text-[12px]">
                    <span className="text-[#15211D]/50">{k}</span>
                    <span className="text-right font-semibold">{v}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-display text-[clamp(1.8rem,3.4vw,2.8rem)] font-normal leading-[1] tracking-[-0.03em]">{copy.faqTitle}</h2>
              <div className="mt-5 border-t border-[#15211D]/15">
                {copy.faqs.map(([q, a]) => (
                  <details key={q} className="group border-b border-[#15211D]/10">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-4 text-[12.5px] font-semibold [&::-webkit-details-marker]:hidden">
                      {q}
                      <ChevronDown size={15} className="shrink-0 text-[#B64E2E] transition-transform group-open:rotate-180" />
                    </summary>
                    <p className="pb-4 pr-5 text-[12px] leading-[1.7] text-[#4B5A54]">{a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>

          {/* GUARANTEE */}
          <section className="mt-14 rounded-[26px] bg-[#B64E2E] px-6 py-10 text-[#FDF8EF] sm:mt-20 sm:px-10">
            <div className="flex flex-wrap items-center gap-6">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#FDF8EF]/40">
                <ShieldCheck size={22} />
              </div>
              <div className="min-w-[240px] flex-1">
                <div className="font-display text-[clamp(1.5rem,3vw,2.2rem)] leading-[1.05]">{copy.guaranteeTitle}</div>
                <div className="mt-1.5 text-[12px] text-[#FDF8EF]/75">{copy.guaranteeSub}</div>
              </div>
              <div className="flex items-center gap-1.5 rounded-full border border-[#FDF8EF]/30 px-3 py-1.5 text-[10px]">
                <CreditCard size={12} /> Stripe · Bizum
              </div>
            </div>
          </section>

          <p className="mt-4 text-[10px] leading-relaxed text-[#15211D]/45">{copy.reviewsNote}</p>
        </div>
      </main>

      {showSticky && (
        <div className="sticky-cta fixed inset-x-0 bottom-0 z-40 border-t border-[#15211D]/12 bg-[#F3EEE4]/95 px-3 py-2.5 backdrop-blur-md lg:hidden">
          <div className="mx-auto flex max-w-[520px] items-center gap-3">
            <div className="min-w-0 flex-1">
              <div className="font-display text-[18px] leading-none">{eur(selected.price)}</div>
              <div className="mt-0.5 truncate text-[9px] uppercase tracking-[0.08em] text-[#15211D]/45">{copy.priceNote}</div>
            </div>
            <button
              onClick={() => addToCart(false)}
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#15211D] px-5 py-3 text-[12px] font-bold text-[#F3EEE4] active:scale-[0.99]"
            >
              {copy.add}
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
