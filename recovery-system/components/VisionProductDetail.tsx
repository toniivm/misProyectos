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
import NightRoad from './NightRoad'
import VisionAdGallery from './VisionAdGallery'
import VisionReviews from './VisionReviews'
import WaitlistForm from './WaitlistForm'
import { SALES_PAUSED } from '../lib/commerce'

const PLANS = [
  { slug: 'vision', qty: 1, price: 24.99, nameEs: 'Noctip', nameEn: 'Noctip', labelEs: '1 par', labelEn: '1 pair', perUnit: '24,99 €', saveEs: '', saveEn: '' },
  { slug: 'vision-duo', qty: 2, price: 39.99, nameEs: 'Noctip — Pack Dúo', nameEn: 'Noctip — Duo Pack', labelEs: '2 pares', labelEn: '2 pairs', perUnit: '20,00 €', saveEs: 'Ahorras 9,99 €', saveEn: 'Save €9.99' },
  { slug: 'vision-trio', qty: 3, price: 54.99, nameEs: 'Noctip — Pack Familia', nameEn: 'Noctip — Family Pack', labelEs: '3 pares', labelEn: '3 pairs', perUnit: '18,33 €', saveEs: 'Ahorras 19,98 €', saveEn: 'Save €19.98' },
]

const eur = (n: number) => n.toFixed(2).replace('.', ',') + ' €'

const GALLERY = [
  { kind: 'cut' as const },
  { kind: 'img' as const, src: '/images/vision/frame-fit.jpg' },
  { kind: 'img' as const, src: '/images/vision/vision-detail-night.jpg' },
  { kind: 'img' as const, src: '/images/vision/vision-detail-side.jpg' },
  { kind: 'img' as const, src: '/images/vision/frame-road.jpg' },
  { kind: 'img' as const, src: '/images/vision/frame-dark.jpg' },
  { kind: 'img' as const, src: '/images/vision/frame-glare.jpg' },
]

const COPY = {
  es: {
    breadcrumb: 'Visión al volante',
    eyebrow: 'NOCTIP · UV400',
    titleA: 'Ve lo que pasa',
    titleB: 'a los lados.',
    sub: 'Gafas con lentes laterales que amplían tu campo de visión y filtran el deslumbramiento. Se ponen encima de tus gafas. Nada que instalar.',
    priceNote: 'IVA incluido · Envío gratis',
    priceNotePaused: 'Precio previsto · Sin cobro',
    choose: 'Elige tu pack',
    recommended: 'Recomendado',
    add: 'Añadir al carrito',
    added: 'Añadido',
    buyNow: 'Comprar ahora',
    bullets: [
      'Lentes laterales que amplían la visión periférica',
      'Lente amarilla UV400 que reduce el resplandor',
      'Se ponen encima de tus gafas graduadas',
      'Montura envolvente y ligera',
    ],
    trust: [
      { icon: Truck, title: 'Envío gratis', sub: 'Con seguimiento' },
      { icon: RotateCcw, title: '30 días', sub: 'Devolución completa' },
      { icon: ShieldCheck, title: '2 años', sub: 'Garantía' },
    ],
    videoTitle: 'La noche, con más margen.',
    videoSub: 'Lentes laterales para lo que pasa al lado. Filtro amarillo para lo que viene de frente. Y todo encima de tus gafas.',
    detailTitle: 'Lo que no se ve en la foto.',
    details: [
      { n: '01', img: '/images/vision/vision-detail-side.jpg', title: 'Lente lateral', text: 'Una ventana en el lateral que amplía la visión periférica.', dark: false },
      { n: '02', img: '/images/vision/vision-detail-filter.jpg', title: 'Filtro amarillo', text: 'Corta el exceso de luz azul y el resplandor de los faros.', dark: false },
      { n: '03', img: '/images/vision/vision-detail-night.jpg', title: 'Se pone encima', text: 'Montura grande y ligera, compatible con tus gafas graduadas.', dark: false },
    ],
    specsTitle: 'Ficha técnica',
    specs: [
      ['Lentes', 'Amarillas, UV400'],
      ['Laterales', 'Ventanas panorámicas'],
      ['Montura', 'Envolvente, sobre gafas'],
      ['Uso', 'Noche, lluvia y días grises'],
      ['Graduación', 'No son gafas graduadas'],
      ['Instalación', 'Ninguna'],
      ['Garantía', '2 años'],
    ],
    faqTitle: 'Preguntas frecuentes',
    faqs: [
      ['¿Valen si llevo gafas graduadas?', 'Sí. Están diseñadas para ponerse por encima de tus gafas. No sustituyen a tus gafas ni a tu graduación.'],
      ['¿Puedo conducir de día?', 'Sí, aunque están pensadas para noche, lluvia y días grises. La lente amarilla reduce el contraste y el resplandor.'],
      ['¿Son legales para conducir?', 'Son gafas de sol con filtro UV400, no un dispositivo médico. Respeta la normativa de tu país y no las uses si notas que reducen tu visión.'],
      ['¿Se oscurecen con el sol?', 'No. La lente es amarilla fija. Para el sol directo fuerte, usa tus gafas de sol habituales.'],
      ['¿Pesan mucho?', 'Son ligeras y están pensadas para llevarlas encima de las gafas sin presión.'],
      ['¿Cuánto tarda el envío?', 'Preparamos el pedido en 24 horas laborables. La entrega suele tardar entre 5 y 9 días laborables con seguimiento.'],
      ['¿Puedo devolverlas?', 'Sí. Tienes 30 días desde la entrega. Nos escribes y te indicamos cómo devolverlas.'],
    ],
    guaranteeTitle: '30 días para probarlas. 2 años para olvidarte.',
    guaranteeSub: 'Si no notas la diferencia, las recogemos y te devolvemos el dinero.',
    reviewsNote: 'Producto nuevo. Aún no hay reseñas: las que veas aquí serán de compras reales.',
  },
  en: {
    breadcrumb: 'Vision on the road',
    eyebrow: 'NOCTIP · UV400',
    titleA: 'See what happens',
    titleB: 'to the sides.',
    sub: 'Glasses with side lenses that widen your field of view and cut glare. They fit over your own glasses. Nothing to install.',
    priceNote: 'VAT included · Free shipping',
    priceNotePaused: 'Expected price · No charge',
    choose: 'Choose your pack',
    recommended: 'Recommended',
    add: 'Add to cart',
    added: 'Added',
    buyNow: 'Buy now',
    bullets: [
      'Side lenses that widen peripheral vision',
      'Yellow UV400 lens that reduces glare',
      'Fits over your prescription glasses',
      'Lightweight wraparound frame',
    ],
    trust: [
      { icon: Truck, title: 'Free shipping', sub: 'Tracked delivery' },
      { icon: RotateCcw, title: '30 days', sub: 'Full refund' },
      { icon: ShieldCheck, title: '2 years', sub: 'Warranty' },
    ],
    videoTitle: 'The night, with more room.',
    videoSub: 'Side lenses for what happens beside you. A yellow filter for what comes head-on. And all of it over your glasses.',
    detailTitle: 'What the photo does not show.',
    details: [
      { n: '01', img: '/images/vision/vision-detail-side.jpg', title: 'Side lens', text: 'A window on the side that widens peripheral vision.', dark: false },
      { n: '02', img: '/images/vision/vision-detail-filter.jpg', title: 'Yellow filter', text: 'Cuts excess blue light and headlight glare.', dark: false },
      { n: '03', img: '/images/vision/vision-detail-night.jpg', title: 'Fits over', text: 'Large, lightweight frame compatible with your prescription glasses.', dark: false },
    ],
    specsTitle: 'Specs',
    specs: [
      ['Lenses', 'Yellow, UV400'],
      ['Sides', 'Panoramic windows'],
      ['Frame', 'Wraparound, fits over glasses'],
      ['Use', 'Night, rain and grey days'],
      ['Prescription', 'Not prescription glasses'],
      ['Installation', 'None'],
      ['Warranty', '2 years'],
    ],
    faqTitle: 'FAQ',
    faqs: [
      ['Do they work if I wear prescription glasses?', 'Yes. They are designed to go over your glasses. They do not replace your glasses or your prescription.'],
      ['Can I drive during the day?', 'Yes, although they are intended for night, rain and grey days. The yellow lens reduces contrast and glare.'],
      ['Are they legal for driving?', 'They are sunglasses with a UV400 filter, not a medical device. Follow your local rules and do not use them if you feel they reduce your vision.'],
      ['Do they darken in the sun?', 'No. The lens is fixed yellow. For strong direct sun, use your usual sunglasses.'],
      ['Are they heavy?', 'They are lightweight and designed to sit over your glasses without pressure.'],
      ['How long does shipping take?', 'We prepare the order within 24 working hours. Delivery usually takes 5 to 9 working days with tracking.'],
      ['Can I return them?', 'Yes. You have 30 days from delivery. Write to us and we will tell you how to return them.'],
    ],
    guaranteeTitle: '30 days to try them. 2 years to forget about it.',
    guaranteeSub: 'If you do not notice a difference, we collect them and refund you.',
    reviewsNote: 'New product. No reviews yet: any you see here will come from real purchases.',
  },
}

export default function VisionProductDetail() {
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
      name: isEs ? selected.nameEs : selected.nameEn,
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
            <Link href={`/${locale}`} className="-mx-2 inline-flex min-h-[44px] items-center px-2 hover:text-[#15211D]">{isEs ? 'Inicio' : 'Home'}</Link>
            <span>/</span>
            <span>{copy.breadcrumb}</span>
          </nav>

          <div className="mt-6 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            {/* GALLERY */}
            <div>
              <div className="relative flex h-[420px] items-center justify-center overflow-hidden rounded-[30px] bg-[#071A18] sm:h-[540px]">
                {active.kind === 'cut' ? (
                  <>
                    <div className="absolute left-1/2 top-1/2 h-[82%] w-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F5B301]" />
                    <div className="absolute inset-x-[-10%] bottom-[22%] h-[2px] bg-[repeating-linear-gradient(90deg,#F3EEE4_0_24px,transparent_24px_48px)] opacity-25" />
                    <img
                      src="/images/vision/vision-cut.png"
                      alt={isEs ? 'Noctip, gafas con lentes laterales amarillas' : 'Noctip glasses with yellow side lenses'}
                      className="relative z-[2] w-[98%] rotate-[-3deg] drop-shadow-[0_30px_45px_rgba(0,0,0,0.5)]"
                    />
                    <span className="absolute left-5 top-5 z-[3] rounded-full border border-[#F3EEE4]/20 bg-[#071A18]/55 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-[#F3EEE4]/70 backdrop-blur-sm">
                      {isEs ? 'Lente lateral' : 'Side lens'}
                    </span>
                  </>
                ) : (
                  <img src={active.src} alt="Noctip" className="h-full w-full object-cover" />
                )}
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2">
                {GALLERY.map((g, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImg(idx)}
                    className={`overflow-hidden rounded-xl border bg-[#071A18] transition ${activeImg === idx ? 'border-[#071A18]' : 'border-[#15211D]/10 hover:border-[#15211D]/35'}`}
                    aria-label={`${isEs ? 'Ver imagen' : 'View image'} ${idx + 1}`}
                  >
                    {g.kind === 'cut' ? (
                      <img src="/images/vision/vision-cut.png" alt="" className="aspect-square w-full object-contain p-2" loading="lazy" />
                    ) : (
                      <img src={g.src} alt="" className="aspect-square w-full object-cover" loading="lazy" decoding="async" />
                    )}
                  </button>
                ))}
              </div>

              <div className="mt-4 grid grid-cols-3 divide-x divide-[#15211D]/12 border-y border-[#15211D]/12">
                {[
                  ['UV400', isEs ? 'filtro' : 'filter'],
                  ['2', isEs ? 'laterales' : 'sides'],
                  ['0', isEs ? 'instalación' : 'setup'],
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
                <div className="pb-1 text-[10px] uppercase tracking-[0.12em] text-[#15211D]/45">{SALES_PAUSED ? copy.priceNotePaused : copy.priceNote}</div>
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
                      className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition ${plan === i ? 'border-[#071A18] bg-[#071A18] text-[#F3EEE4]' : 'border-[#15211D]/15 bg-transparent hover:border-[#15211D]/40'}`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-[0.06em]">{isEs ? p.labelEs : p.labelEn}</span>
                        {i === 1 && (
                          <span className={`rounded-full px-2 py-0.5 text-[7px] font-bold uppercase tracking-wide ${plan === 1 ? 'bg-[#F5B301] text-[#071A18]' : 'bg-[#071A18] text-[#F3EEE4]'}`}>
                            {copy.recommended}
                          </span>
                        )}
                      </div>
                      <div className="flex items-baseline gap-2">
                        {p.saveEs && <span className={`text-[9px] ${plan === i ? 'text-[#F5B301]' : 'text-[#B64E2E]'}`}>{isEs ? p.saveEs : p.saveEn}</span>}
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
                {SALES_PAUSED ? (
                  <div className="space-y-3">
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#B64E2E]/25 bg-[#B64E2E]/8 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#B64E2E]">
                      {isEs ? 'Próximamente · sin cobro' : 'Coming soon · no charge'}
                    </div>
                    <WaitlistForm isEs={isEs} />
                  </div>
                ) : (
                  <>
                    <button
                      onClick={() => addToCart(false)}
                      className="flex min-h-[56px] w-full items-center justify-center gap-2 rounded-full bg-[#F5B301] px-6 py-4 text-[14px] font-bold text-[#071A18] transition-all hover:bg-[#FFC72C] active:scale-[0.99]"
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
                  </>
                )}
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

          {/* EFFECT */}
          <section className="mt-14 overflow-hidden rounded-[30px] bg-[#071A18] px-5 py-8 text-[#F3EEE4] sm:mt-20 sm:px-10 sm:py-10">
            <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
              <NightRoad isEs={isEs} />
              <div>
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-[#F3EEE4]/30" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#F5B301]">
                    {isEs ? 'El efecto' : 'The effect'}
                  </span>
                </div>
                <h2 className="font-display mt-4 text-[clamp(1.9rem,3.6vw,2.9rem)] font-normal leading-[0.98] tracking-[-0.03em]">
                  {isEs ? 'El lateral, en tu campo.' : 'The side, in your field.'}
                </h2>
                <p className="mt-3 max-w-[380px] text-[12.5px] leading-[1.7] text-[#F3EEE4]/55">
                  {isEs
                    ? 'Arrastra la línea. A la izquierda, lo que ves sin gafas. A la derecha, lo que entra con las ventanas laterales. El resto es luz que deja de estorbar.'
                    : 'Drag the line. On the left, what you see without them. On the right, what the side windows bring in. The rest is light that stops getting in the way.'}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {[isEs ? 'Ventana lateral' : 'Side window', isEs ? 'Sobre gafas' : 'Fits over', 'UV400'].map((chip) => (
                    <span key={chip} className="rounded-full border border-[#F3EEE4]/20 px-3 py-1.5 text-[10px] font-semibold text-[#F3EEE4]/70">
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* VIDEO */}
          <section className="mt-14 overflow-hidden rounded-[26px] bg-[#071A18] sm:mt-20">
            <div className="grid items-center gap-6 lg:grid-cols-[1.25fr_0.75fr]">
              <video
                className="aspect-[16/9] w-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster="/images/vision/vision-night.jpg"
                aria-label={isEs ? 'Noctip en carretera' : 'Noctip on the road'}
              >
                <source src="/videos/vision-effect.mp4" type="video/mp4" />
              </video>
              <div className="px-6 pb-7 lg:py-8 lg:pr-8">
                <h2 className="font-display text-[clamp(1.8rem,3.4vw,2.7rem)] font-normal leading-[1] tracking-[-0.03em] text-[#F3EEE4]">
                  {copy.videoTitle}
                </h2>
                <p className="mt-3 max-w-[360px] text-[12px] leading-[1.7] text-[#F3EEE4]/55">{copy.videoSub}</p>
              </div>
            </div>
          </section>

          <div className="-mx-4 mt-14 sm:-mx-6 sm:mt-20">
            <VisionAdGallery isEs={isEs} />
          </div>

          {/* DETAIL */}
          <section className="mt-14 sm:mt-20">
            <h2 className="font-display text-[clamp(2rem,4vw,3.2rem)] font-normal leading-[0.96] tracking-[-0.04em]">{copy.detailTitle}</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {copy.details.map((d, i) => (
                <figure key={d.n} className={i === 1 ? 'md:mt-8' : ''}>
                  <div className="flex items-center justify-center overflow-hidden rounded-[20px] bg-[#071A18]">
                    <img
                      src={d.img}
                      alt={d.title}
                      className="aspect-[4/3] w-full object-cover"
                      loading="lazy"
                    />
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

          {/* FIT / NO FIT */}
          <section className="mt-14 grid gap-3 sm:mt-20 sm:grid-cols-2">
            <div className="rounded-[24px] border border-[#15211D]/12 bg-white/60 p-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#B64E2E]">
                {isEs ? 'Es para ti si…' : 'It is for you if…'}
              </p>
              <ul className="mt-4 space-y-2.5 text-[13px] leading-[1.6] text-[#3E4B45]">
                {(isEs
                  ? ['Conduces de noche y los faros te deslumbran.', 'Ya llevas gafas graduadas.', 'Quieres ver el lateral del coche.', 'Buscas algo que se ponga en un segundo.']
                  : ['You drive at night and headlights dazzle you.', 'You already wear prescription glasses.', 'You want to see the side of the road.', 'You want something you can put on in a second.']
                ).map((t) => <li key={t}>✓ {t}</li>)}
              </ul>
            </div>
            <div className="rounded-[24px] border border-[#15211D]/12 bg-[#F3EEE4] p-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#5B6B68]">
                {isEs ? 'No es para ti si…' : 'It is not for you if…'}
              </p>
              <ul className="mt-4 space-y-2.5 text-[13px] leading-[1.6] text-[#5B6B68]">
                {(isEs
                  ? ['Buscas visión nocturna o un dispositivo médico.', 'Quieres sustituir tus gafas graduadas.', 'Conduces solo por ciudad con mucha luz.', 'Esperas ver como si fuera de día.']
                  : ['You want night vision or a medical device.', 'You want to replace your prescription glasses.', 'You only drive in well-lit cities.', 'You expect to see as if it were daytime.']
                ).map((t) => <li key={t}>× {t}</li>)}
              </ul>
            </div>
          </section>

          <VisionReviews isEs={isEs} />

          {/* GUARANTEE */}
          <section className="mt-14 rounded-[26px] bg-[#F5B301] px-6 py-10 text-[#071A18] sm:mt-20 sm:px-10">
            <div className="flex flex-wrap items-center gap-6">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#071A18]/30">
                <ShieldCheck size={22} />
              </div>
              <div className="min-w-[240px] flex-1">
                <div className="font-display text-[clamp(1.5rem,3vw,2.2rem)] leading-[1.05]">{copy.guaranteeTitle}</div>
                <div className="mt-1.5 text-[12px] text-[#071A18]/70">{copy.guaranteeSub}</div>
              </div>
              <div className="flex items-center gap-1.5 rounded-full border border-[#071A18]/25 px-3 py-1.5 text-[10px]">
                <CreditCard size={12} /> Stripe · Bizum
              </div>
            </div>
          </section>

          <p className="mt-4 text-[10px] leading-relaxed text-[#15211D]/45">
            {isEs
              ? 'Simulación visual del efecto. Noctip no es visión nocturna ni un dispositivo médico y no sustituye a tus gafas graduadas.'
              : 'Visual simulation of the effect. Noctip is not night vision or a medical device and does not replace your prescription glasses.'}
          </p>
        </div>
      </main>

      {showSticky && (
        <div className="sticky-cta fixed inset-x-0 bottom-0 z-40 border-t border-[#15211D]/12 bg-[#F3EEE4]/95 px-3 py-2.5 backdrop-blur-md lg:hidden">
          <div className="mx-auto flex max-w-[520px] items-center gap-3">
            <div className="min-w-0 flex-1">
              <div className="font-display text-[18px] leading-none">{eur(selected.price)}</div>
              <div className="mt-0.5 truncate text-[9px] uppercase tracking-[0.08em] text-[#15211D]/45">{SALES_PAUSED ? copy.priceNotePaused : copy.priceNote}</div>
            </div>
            <button
              onClick={() => {
                if (SALES_PAUSED) {
                  document.getElementById('waitlist-email')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
                  document.getElementById('waitlist-email')?.focus({ preventScroll: true })
                  return
                }
                addToCart(false)
              }}
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#071A18] px-5 py-3 text-[12px] font-bold text-[#F3EEE4] active:scale-[0.99]"
            >
              {SALES_PAUSED ? (isEs ? 'Avísame' : 'Notify me') : copy.add}
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
