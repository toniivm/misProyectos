'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useLocale } from 'next-intl'
import {
  ArrowRight, Check, ChevronDown, CreditCard, Eye, Glasses, Minus, Moon,
  RotateCcw, ShieldCheck, Sun, Truck, X,
} from 'lucide-react'
import { useCart } from '../context/CartContext'
import Header from './Header'
import NightRoad from './NightRoad'
import VisionAdGallery from './VisionAdGallery'

const PLANS = [
  { slug: 'vision', qty: 1, price: 24.99, nameEs: 'Noctip', nameEn: 'Noctip', labelEs: '1 par', labelEn: '1 pair', perUnit: '24,99 €', saveEs: '', saveEn: '' },
  { slug: 'vision-duo', qty: 2, price: 39.99, nameEs: 'Noctip — Pack Dúo', nameEn: 'Noctip — Duo Pack', labelEs: '2 pares', labelEn: '2 pairs', perUnit: '20,00 €', saveEs: 'Ahorras 9,99 €', saveEn: 'Save €9.99' },
  { slug: 'vision-trio', qty: 3, price: 54.99, nameEs: 'Noctip — Pack Familia', nameEn: 'Noctip — Family Pack', labelEs: '3 pares', labelEn: '3 pairs', perUnit: '18,33 €', saveEs: 'Ahorras 19,98 €', saveEn: 'Save €19.98' },
]

const eur = (n: number) => n.toFixed(2).replace('.', ',') + ' €'

const COPY = {
  es: {
    eyebrow: 'Noctip — El tip para la noche',
    titleA: 'Ve lo que',
    titleB: 'pasa a',
    titleC: 'los lados.',
    sub: 'Gafas con lentes laterales que amplían tu campo de visión y filtran el deslumbramiento. Se ponen encima de tus gafas. Nada que instalar.',
    meta: 'Lentes laterales · Antideslumbrante · UV400 · Sobre gafas',
    cta: 'Comprar Noctip',
    secondary: 'Ver cómo funciona',
    priceNote: 'IVA incluido · Envío gratis',
    choose: 'Elige tu pack',
    recommended: 'Recomendado',
    ticker: ['Lentes laterales', 'Filtro amarillo', 'UV400', 'Sobre tus gafas', 'Sin instalación', '30 días de prueba', '2 años de garantía'],
    problemLabel: 'El problema',
    problemTitle: 'El faro de enfrente te deja a ciegas.',
    problemIntro: 'No es que veas mal. Es que la luz te llega de golpe y los laterales se quedan fuera.',
    problems: [
      { n: '01', title: 'La luz te deslumbra', text: 'El faro del coche de enfrente entra directo. La pupila se cierra y pierdes detalle.' },
      { n: '02', title: 'Los laterales no existen', text: 'Las gafas de sol normales te tapan el sol, pero no amplían lo que ves a los lados.' },
      { n: '03', title: 'Conducir de noche cansa', text: 'Más esfuerzo, más tensión. Y la carretera no espera.' },
    ],
    solutionLabel: 'La solución',
    solutionTitle: 'Más campo. Menos deslumbramiento.',
    solutionIntro: 'Tres cosas a la vez: lentes laterales, filtro amarillo y una montura que se pone encima de tus gafas.',
    steps: [
      { icon: Glasses, n: '01', title: 'Póntelas encima', text: 'No necesitas graduación ni quitarte tus gafas. Se colocan por fuera.', chip: 'Sin graduación' },
      { icon: Sun, n: '02', title: 'El amarillo filtra', text: 'Reduce el resplandor de los faros y la luz azul dispersa de la noche.', chip: 'UV400' },
      { icon: Eye, n: '03', title: 'Los laterales amplían', text: 'Las ventanas laterales te dejan ver más a los lados sin girar la cabeza.', chip: 'Visión lateral' },
    ],
    fovLabel: 'Campo de visión',
    fovTitle: 'Como un caballo. Pero en tu coche.',
    fovText: 'Los caballos tienen los ojos a los lados y ven casi todo. Estas gafas hacen lo mismo con tu visión periférica: las ventanas laterales meten en tu campo lo que antes quedaba fuera.',
    fovNote: 'Simulación visual del efecto. No es una medición óptica ni una promesa de visión de 360°.',
    heroCta: 'Ver más de noche',
    heroNote: 'Se pone encima de tus gafas · Sin instalación · 30 días de prueba',
    honestyLabel: 'Sin milagros',
    honestyTitle: 'No es visión nocturna. No sustituye a tus gafas.',
    honestyText: 'Amplía lo que entra por los lados y filtra el exceso de luz. Si eso te sirve, se nota. Si no, tienes 30 días para devolverlas.',
    effectTitle: 'Póntelas. Mira.',
    effectSub: 'El gesto dura un segundo. La diferencia, toda la noche.',
    fovWithout: 'Sin gafas',
    fovWith: 'Con Noctip',
    detailLabel: 'El detalle',
    detailTitle: 'Lo que no se ve en la foto.',
    details: [
      { n: '01', img: '/images/vision/vision-detail-side.jpg', title: 'Lente lateral', text: 'Una ventana en el lateral que amplía la visión periférica.', dark: false },
      { n: '02', img: '/images/vision/vision-detail-filter.jpg', title: 'Filtro amarillo', text: 'Corta el exceso de luz azul y el resplandor de los faros.', dark: false },
      { n: '03', img: '/images/vision/vision-detail-night.jpg', title: 'Se pone encima', text: 'Montura grande y ligera, compatible con tus gafas graduadas.', dark: false },
    ],
    compareLabel: 'La comparativa',
    compareTitle: 'Gafas de sol normales o Noctip.',
    compareIntro: 'No es cuestión de moda. Es cuestión de lo que entra en tu campo de visión.',
    compareHead: ['', 'Noctip', 'Gafas normales'],
    compareRows: [
      ['Amplía la visión lateral', true, false],
      ['Filtra el deslumbramiento', true, 'Parcial'],
      ['Se pone sobre tus gafas', true, false],
      ['Protección UV400', true, 'A veces'],
      ['Sin instalación', true, true],
    ] as const,
    guaranteeLabel: 'La garantía',
    guaranteeTitle: '30 días para probarlas. 2 años para olvidarte.',
    guaranteeBody: 'Pruébalas en tu coche. Si no notas la diferencia, las recogemos y te devolvemos el dinero.',
    guaranteeSeal: '30 días · 2 años',
    faqLabel: 'Preguntas',
    faqTitle: 'Antes de comprar.',
    faqSupport: '¿Otra duda? Escríbenos a hola@noctip.com',
    faqs: [
      ['¿Valen si llevo gafas graduadas?', 'Sí. Están diseñadas para ponerse por encima de tus gafas. No sustituyen a tus gafas ni a tu graduación.'],
      ['¿Se nota de verdad?', 'Sí, sobre todo en los laterales y con luces de frente. No es visión nocturna: es más campo y menos resplandor. Si no lo notas, tienes 30 días.'],
      ['¿Puedo conducir de día?', 'Sí, aunque están pensadas para noche, lluvia y días grises. La lente amarilla reduce el contraste y el resplandor.'],
      ['¿Son legales para conducir?', 'Son gafas de sol con filtro UV400, no un dispositivo médico. Respeta la normativa de tu país y no las uses si notas que reducen tu visión.'],
      ['¿Se oscurecen con el sol?', 'No. La lente es amarilla fija. Para el sol directo fuerte, usa tus gafas de sol habituales.'],
      ['¿Pesan mucho?', 'Son ligeras y están pensadas para llevarlas encima de las gafas sin presión.'],
      ['¿Cómo se limpian?', 'Con un paño de microfibra. Evita limpiarlas con la camiseta o con papel.'],
      ['¿Cuánto tarda el envío?', 'Preparamos el pedido en 24 horas laborables. La entrega suele tardar entre 5 y 9 días laborables con seguimiento.'],
      ['¿Puedo devolverlas?', 'Sí. Tienes 30 días desde la entrega. Nos escribes y te indicamos cómo devolverlas.'],
    ],
    finalLabel: 'Noctip',
    finalTitle: 'Esta noche, ve más.',
    finalSub: 'Lentes laterales · Filtro amarillo UV400 · Se pone sobre tus gafas.',
    finalCta: 'Comprar ahora',
    reviewsNote: 'Producto nuevo. Aún no hay reseñas: las que veas aquí serán de compras reales.',
  },
  en: {
    eyebrow: 'Noctip — The night tip',
    titleA: 'See what',
    titleB: 'happens to',
    titleC: 'the sides.',
    sub: 'Glasses with side lenses that widen your field of view and cut glare. They fit over your own glasses. Nothing to install.',
    meta: 'Side lenses · Anti-glare · UV400 · Fit over glasses',
    cta: 'Buy Noctip',
    secondary: 'See how it works',
    priceNote: 'VAT included · Free shipping',
    choose: 'Choose your pack',
    recommended: 'Recommended',
    ticker: ['Side lenses', 'Yellow filter', 'UV400', 'Over your glasses', 'No installation', '30-day trial', '2-year warranty'],
    problemLabel: 'The problem',
    problemTitle: 'Oncoming headlights leave you blind.',
    problemIntro: 'It is not that you see badly. It is that the light hits at once and the sides stay out of view.',
    problems: [
      { n: '01', title: 'The light blinds you', text: 'The oncoming headlight comes straight in. Your pupil closes and you lose detail.' },
      { n: '02', title: 'The sides do not exist', text: 'Normal sunglasses block the sun, but they do not widen what you see to the sides.' },
      { n: '03', title: 'Night driving is tiring', text: 'More effort, more tension. And the road does not wait.' },
    ],
    solutionLabel: 'The solution',
    solutionTitle: 'More field. Less glare.',
    solutionIntro: 'Three things at once: side lenses, a yellow filter and a frame that fits over your glasses.',
    steps: [
      { icon: Glasses, n: '01', title: 'Put them on top', text: 'No prescription needed and no need to remove your glasses. They sit over them.', chip: 'No prescription' },
      { icon: Sun, n: '02', title: 'The yellow filters', text: 'It reduces headlight glare and the scattered blue light of the night.', chip: 'UV400' },
      { icon: Eye, n: '03', title: 'The sides widen', text: 'The side windows let you see more to the sides without turning your head.', chip: 'Side vision' },
    ],
    fovLabel: 'Field of view',
    fovTitle: 'Like a horse. But in your car.',
    fovText: 'Horses have eyes on the sides and see almost everything. These glasses do the same with your peripheral vision: the side windows bring into view what used to stay outside.',
    fovNote: 'A visual simulation of the effect. Not an optical measurement or a promise of 360° vision.',
    heroCta: 'See more at night',
    heroNote: 'Fits over your glasses · No installation · 30-day trial',
    honestyLabel: 'No miracles',
    honestyTitle: 'It is not night vision. It does not replace your glasses.',
    honestyText: 'It widens what comes in from the sides and filters excess light. If that helps you, you notice it. If not, you have 30 days to return them.',
    effectTitle: 'Put them on. Look.',
    effectSub: 'The gesture takes a second. The difference lasts all night.',
    fovWithout: 'Without glasses',
    fovWith: 'With Noctip',
    detailLabel: 'The detail',
    detailTitle: 'What the photo does not show.',
    details: [
      { n: '01', img: '/images/vision/vision-detail-side.jpg', title: 'Side lens', text: 'A window on the side that widens peripheral vision.', dark: false },
      { n: '02', img: '/images/vision/vision-detail-filter.jpg', title: 'Yellow filter', text: 'Cuts excess blue light and headlight glare.', dark: false },
      { n: '03', img: '/images/vision/vision-detail-night.jpg', title: 'Fits over', text: 'Large, lightweight frame compatible with your prescription glasses.', dark: false },
    ],
    compareLabel: 'The comparison',
    compareTitle: 'Normal sunglasses or Noctip.',
    compareIntro: 'It is not about fashion. It is about what enters your field of view.',
    compareHead: ['', 'Noctip', 'Normal glasses'],
    compareRows: [
      ['Widens side vision', true, false],
      ['Filters glare', true, 'Partial'],
      ['Fits over your glasses', true, false],
      ['UV400 protection', true, 'Sometimes'],
      ['No installation', true, true],
    ] as const,
    guaranteeLabel: 'The guarantee',
    guaranteeTitle: '30 days to try them. 2 years to forget about it.',
    guaranteeBody: 'Try them in your car. If you do not notice a difference, we collect them and refund you.',
    guaranteeSeal: '30 days · 2 years',
    faqLabel: 'Questions',
    faqTitle: 'Before you buy.',
    faqSupport: 'Another question? Write to hola@noctip.com',
    faqs: [
      ['Do they work if I wear prescription glasses?', 'Yes. They are designed to go over your glasses. They do not replace your glasses or your prescription.'],
      ['Do you really notice it?', 'Yes, especially at the sides and with oncoming lights. It is not night vision: it is more field and less glare. If you do not notice it, you have 30 days.'],
      ['Can I drive during the day?', 'Yes, although they are intended for night, rain and grey days. The yellow lens reduces contrast and glare.'],
      ['Are they legal for driving?', 'They are sunglasses with a UV400 filter, not a medical device. Follow your local rules and do not use them if you feel they reduce your vision.'],
      ['Do they darken in the sun?', 'No. The lens is fixed yellow. For strong direct sun, use your usual sunglasses.'],
      ['Are they heavy?', 'They are lightweight and designed to sit over your glasses without pressure.'],
      ['How do I clean them?', 'With a microfibre cloth. Avoid cleaning them with your shirt or paper.'],
      ['How long does shipping take?', 'We prepare the order within 24 working hours. Delivery usually takes 5 to 9 working days with tracking.'],
      ['Can I return them?', 'Yes. You have 30 days from delivery. Write to us and we will tell you how to return them.'],
    ],
    finalLabel: 'Noctip',
    finalTitle: 'Tonight, see more.',
    finalSub: 'Side lenses · Yellow UV400 filter · Fits over your glasses.',
    finalCta: 'Buy now',
    reviewsNote: 'New product. No reviews yet: any you see here will come from real purchases.',
  },
}

export default function NitidaVisionHome() {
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
      name: isEs ? selected.nameEs : selected.nameEn,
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
        <section className="grain relative overflow-hidden bg-[#071A18] text-[#F3EEE4]">
          <div className="relative z-[2] mx-auto max-w-[1360px] px-4 pt-10 sm:px-6 sm:pt-14 lg:pt-16">
            <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-6">
              <div className="relative z-10">
                <div className="flex items-center gap-3">
                  <span className="h-px w-10 bg-[#F3EEE4]/30" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#F5B301]">{copy.eyebrow}</span>
                </div>

                <h1 className="font-display mt-5 text-[clamp(3.4rem,8.2vw,6.8rem)] font-normal leading-[0.86] tracking-[-0.045em] text-[#F3EEE4]">
                  {copy.titleA}
                  <br />
                  {copy.titleB}
                  <br />
                  <em className="text-[#F5B301]">{copy.titleC}</em>
                </h1>

                <p className="mt-6 max-w-[460px] text-[15px] leading-[1.7] text-[#F3EEE4]/65 sm:text-[16px]">
                  {copy.sub}
                </p>
                <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F3EEE4]/40">{copy.meta}</p>

                <div className="mt-7 hidden flex-col gap-3 sm:flex-row sm:items-center lg:flex">
                  <button
                    onClick={buy}
                    className="group inline-flex min-h-[56px] items-center justify-center gap-2 rounded-full bg-[#F5B301] px-7 py-4 text-[14px] font-bold text-[#071A18] transition-all hover:-translate-y-0.5 hover:bg-[#FFC72C] active:scale-[0.99]"
                  >
                    {copy.heroCta} — {eur(selected.price)}
                    <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </button>
                  <a
                    href="#campo"
                    className="inline-flex min-h-[56px] items-center justify-center gap-2 rounded-full border border-[#F3EEE4]/25 px-6 py-4 text-[13px] font-semibold text-[#F3EEE4] transition hover:border-[#F3EEE4]/60"
                  >
                    {copy.secondary}
                  </a>
                </div>
                <p className="mt-3 hidden max-w-[440px] text-[10px] leading-[1.6] text-[#F3EEE4]/45 lg:block">{copy.heroNote}</p>
              </div>

              {/* COMPOSITION */}
              <div className="relative h-[280px] sm:h-[420px] lg:h-[560px]">
                <div className="absolute right-0 top-[4%] h-[86%] w-[84%] rounded-full bg-[radial-gradient(circle_at_36%_30%,#FFD24A_0%,#F5B301_55%,#DE9B00_100%)]" />
                <div className="absolute right-[6%] top-[10%] h-[74%] w-[72%] rounded-full border border-[#071A18]/20" />
                <div className="absolute inset-x-[-10%] bottom-[12%] h-[2px] bg-[repeating-linear-gradient(90deg,#F3EEE4_0_24px,transparent_24px_48px)] opacity-25" />
                <img
                  src="/images/vision/vision-cut.png"
                  alt={isEs ? 'Noctip, gafas con lentes laterales amarillas' : 'Noctip glasses with yellow side lenses'}
                  className="absolute bottom-[18%] left-[2%] w-[96%] rotate-[-3deg] drop-shadow-[0_35px_45px_rgba(0,0,0,0.45)]"
                  loading="eager"
                />
                <div className="absolute left-[2%] top-[6%] rounded-full border border-[#F3EEE4]/20 bg-[#071A18]/55 px-3 py-1.5 backdrop-blur-sm">
                  <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#F3EEE4]/70">{isEs ? 'Ventana lateral' : 'Side window'}</span>
                </div>
                <div className="absolute right-[2%] bottom-[6%] rounded-full border border-[#071A18]/20 bg-[#F3EEE4]/90 px-3 py-1.5">
                  <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#071A18]/70">UV400</span>
                </div>
              </div>

              {/* MOBILE CTA — after the product, so the glasses are seen before buying */}
              <div className="lg:hidden">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <button
                    onClick={buy}
                    className="group inline-flex min-h-[56px] items-center justify-center gap-2 rounded-full bg-[#F5B301] px-7 py-4 text-[14px] font-bold text-[#071A18] transition-all hover:bg-[#FFC72C] active:scale-[0.99]"
                  >
                    {copy.heroCta} — {eur(selected.price)}
                    <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </button>
                  <a
                    href="#campo"
                    className="inline-flex min-h-[56px] items-center justify-center gap-2 rounded-full border border-[#F3EEE4]/25 px-6 py-4 text-[13px] font-semibold text-[#F3EEE4] transition hover:border-[#F3EEE4]/60"
                  >
                    {copy.secondary}
                  </a>
                </div>
                <p className="mt-3 max-w-[440px] text-[10px] leading-[1.6] text-[#F3EEE4]/45">{copy.heroNote}</p>
              </div>
            </div>
          </div>

          {/* BUY BAR */}
          <div className="relative z-[2] mt-8 border-t border-[#F3EEE4]/12 bg-[#F3EEE4] text-[#15211D] sm:mt-10">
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
                      className={`relative rounded-lg border px-3 py-2.5 text-left transition ${plan === i ? 'border-[#071A18] bg-[#071A18] text-[#F3EEE4]' : 'border-[#15211D]/15 bg-transparent hover:border-[#15211D]/40'}`}
                    >
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-bold uppercase tracking-[0.06em]">{isEs ? p.labelEs : p.labelEn}</span>
                        {i === 1 && (
                          <span className={`rounded-full px-1.5 py-0.5 text-[7px] font-bold uppercase tracking-wide ${plan === 1 ? 'bg-[#F5B301] text-[#071A18]' : 'bg-[#071A18] text-[#F3EEE4]'}`}>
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
                className="group inline-flex min-h-[54px] items-center justify-center gap-2 rounded-full bg-[#F5B301] px-7 py-4 text-[14px] font-bold text-[#071A18] transition-all hover:-translate-y-0.5 hover:bg-[#FFC72C] active:scale-[0.99]"
              >
                {selected.qty === 1 ? copy.cta : (isEs ? 'Comprar pack' : 'Buy pack')} — {eur(selected.price)}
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
                <span className="h-1 w-1 rotate-45 bg-[#F5B301]" />
              </span>
            ))}
          </div>
        </div>

        {/* REAL FRAMES */}
        <section className="bg-[#071A18] text-[#F3EEE4]">
          <div className="mx-auto max-w-[1360px] px-4 py-14 sm:px-6">
            <div className="grid gap-4 md:grid-cols-3 md:gap-5">
              {[
                { src: '/images/vision/frame-fit.jpg', es: 'Se pone encima de tus gafas graduadas', en: 'Fits over your prescription glasses' },
                { src: '/images/vision/frame-road-car.jpg', es: 'El arcén entra en tu campo', en: 'The shoulder enters your field' },
                { src: '/images/vision/frame-angle.jpg', es: 'Lente lateral real', en: 'Real side lens' },
              ].map((f) => (
                <figure key={f.src} className="group">
                  <div className="overflow-hidden rounded-[20px] bg-[#0C2B25]">
                    <img
                      src={f.src}
                      alt={isEs ? f.es : f.en}
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                  </div>
                  <figcaption className="mt-3 text-[12px] font-semibold text-[#F3EEE4]/70">{isEs ? f.es : f.en}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* PROBLEM */}
        <section id="problema" className="bg-[#F3EEE4]">
          <div className="mx-auto max-w-[1360px] px-4 py-20 sm:px-6 sm:py-28">
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-[#15211D]/30" />
              <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#B64E2E]">{copy.problemLabel}</span>
            </div>
            <h2 className="font-display mt-6 max-w-[920px] text-[clamp(2.6rem,6.2vw,5.2rem)] font-normal leading-[0.94] tracking-[-0.04em]">
              {copy.problemTitle}
            </h2>
            <p className="mt-6 max-w-[520px] text-[15px] leading-[1.7] text-[#4B5A54]">{copy.problemIntro}</p>

            <div className="mt-14 grid gap-8 border-t border-[#15211D]/15 pt-8 md:grid-cols-3 md:gap-10">
              {copy.problems.map((p) => (
                <div key={p.n}>
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-[42px] leading-none text-[#B64E2E]">{p.n}</span>
                    <h3 className="text-[15px] font-bold uppercase tracking-[0.04em]">{p.title}</h3>
                  </div>
                  <p className="mt-3 pl-[54px] text-[13px] leading-[1.7] text-[#4B5A54]">{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SOLUTION + FOV */}
        <section id="campo" className="scroll-mt-24 bg-[#071A18] text-[#F3EEE4]">
          <div className="mx-auto max-w-[1360px] px-4 py-20 sm:px-6 sm:py-28">
            <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
              <div>
                <div className="flex items-center gap-3">
                  <span className="h-px w-10 bg-[#F3EEE4]/30" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#F5B301]">{copy.solutionLabel}</span>
                </div>
                <h2 className="font-display mt-6 text-[clamp(2.4rem,5.2vw,4.4rem)] font-normal leading-[0.94] tracking-[-0.04em]">
                  {copy.solutionTitle}
                </h2>
                <p className="mt-4 max-w-[460px] text-[15px] leading-[1.7] text-[#F3EEE4]/60">{copy.solutionIntro}</p>

                <div className="mt-9 divide-y divide-[#F3EEE4]/12 border-t border-[#F3EEE4]/12">
                  {copy.steps.map(({ icon: Icon, n, title, text, chip }) => (
                    <div key={n} className="flex gap-4 py-6">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F5B301]/15">
                        <Icon size={17} className="text-[#F5B301]" />
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[9px] font-bold tracking-[0.14em] text-[#F3EEE4]/35">{n}</span>
                          <h3 className="text-[16px] font-bold">{title}</h3>
                          <span className="rounded-full border border-[#F3EEE4]/20 px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.12em] text-[#F3EEE4]/50">{chip}</span>
                        </div>
                        <p className="mt-1 text-[13px] leading-[1.65] text-[#F3EEE4]/55">{text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:pt-4">
                <div className="flex items-center gap-3">
                  <span className="h-px w-10 bg-[#F3EEE4]/30" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#F5B301]">{copy.fovLabel}</span>
                </div>
                <h2 className="font-display mt-5 text-[clamp(2rem,4vw,3.4rem)] font-normal leading-[0.98] tracking-[-0.03em]">
                  {copy.fovTitle}
                </h2>
                <p className="mt-3 max-w-[420px] text-[13px] leading-[1.7] text-[#F3EEE4]/55">{copy.fovText}</p>
                <div className="mt-6">
                  <NightRoad isEs={isEs} />
                </div>
                <p className="mt-3 text-[9px] leading-[1.6] text-[#F3EEE4]/35">{copy.fovNote}</p>
              </div>
            </div>
          </div>
        </section>

        {/* DETAIL */}
        <section id="detalle" className="bg-[#EAE2D4]">
          <div className="mx-auto max-w-[1360px] px-4 py-20 sm:px-6 sm:py-28">
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-[#15211D]/30" />
              <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#B64E2E]">{copy.detailLabel}</span>
            </div>
            <h2 className="font-display mt-5 text-[clamp(2.4rem,5vw,4.2rem)] font-normal leading-[0.94] tracking-[-0.04em]">{copy.detailTitle}</h2>

            <div className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5">
              {copy.details.map((d, i) => (
                <figure key={d.n} className="group">
                  <div className={`flex items-center justify-center overflow-hidden rounded-[20px] bg-[#071A18] ${i === 1 ? 'md:mt-10' : ''}`}>
                    <img
                      src={d.img}
                      alt={d.title}
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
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
              ))}
            </div>
          </div>
        </section>

        {/* VIDEO */}
        <section className="relative overflow-hidden bg-[#071A18] text-[#F3EEE4]">
          <video
            className="absolute inset-0 h-full w-full object-cover opacity-30"
            autoPlay
            muted
            loop
            playsInline
            preload="none"
            poster="/images/vision/vision-night.jpg"
            aria-hidden="true"
          >
            <source src="/videos/night-road-loop.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#071A18_0%,rgba(7,26,24,0.62)_42%,#071A18_100%)]" />

          <div className="relative z-10 mx-auto grid max-w-[1360px] items-center gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
            <div className="relative">
              <div className="absolute -inset-8 rounded-[46px] bg-[#F5B301]/10 blur-3xl" aria-hidden="true" />
              <div className="relative overflow-hidden rounded-[26px] border border-[#F3EEE4]/15 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.9)]">
                <video
                  className="aspect-[16/9] w-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  poster="/images/vision/vision-night.jpg"
                  aria-label={isEs ? 'Efecto de Noctip al ponértelas' : 'Noctip effect when you put them on'}
                >
                  <source src="/videos/vision-effect.mp4" type="video/mp4" />
                </video>
                <span className="absolute right-3 top-3 rounded-full border border-white/20 bg-black/40 px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.16em] text-white/60 backdrop-blur-sm">
                  {isEs ? 'simulación visual' : 'visual simulation'}
                </span>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-[#F3EEE4]/30" />
                <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#F5B301]">
                  {isEs ? 'En movimiento' : 'In motion'}
                </span>
              </div>
              <h2 className="font-display mt-5 text-[clamp(2.2rem,4.4vw,3.4rem)] font-normal leading-[0.96] tracking-[-0.04em]">
                {copy.effectTitle}
              </h2>
              <p className="mt-4 max-w-[360px] text-[13.5px] leading-[1.7] text-[#F3EEE4]/60">
                {copy.effectSub}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {['UV400', isEs ? 'Sobre gafas' : 'Fit over', isEs ? 'Sin instalación' : 'No installation'].map((t) => (
                  <span key={t} className="rounded-full border border-[#F3EEE4]/20 px-3 py-1.5 text-[10px] font-semibold text-[#F3EEE4]/70">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <VisionAdGallery isEs={isEs} />

        {/* COMPARISON */}
        <section>
          <div className="mx-auto max-w-[1100px] px-4 py-20 sm:px-6 sm:py-28">
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-[#15211D]/30" />
              <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#B64E2E]">{copy.compareLabel}</span>
            </div>
            <h2 className="font-display mt-5 max-w-[760px] text-[clamp(2.2rem,4.8vw,3.8rem)] font-normal leading-[0.96] tracking-[-0.04em]">{copy.compareTitle}</h2>
            <p className="mt-4 max-w-[520px] text-[14px] leading-[1.7] text-[#4B5A54]">{copy.compareIntro}</p>

            <div className="mt-10 border-t border-[#15211D]/20">
              <div className="grid grid-cols-3 gap-2 py-3">
                {copy.compareHead.map((h, i) => (
                  <div key={i} className={`text-[9px] font-bold uppercase tracking-[0.12em] sm:text-[10px] ${i === 1 ? 'text-[#B64E2E]' : 'text-[#15211D]/45'}`}>{h}</div>
                ))}
              </div>
              {copy.compareRows.map((row, idx) => (
                <div key={idx} className="grid grid-cols-3 items-center gap-2 border-t border-[#15211D]/10 py-4">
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

        {/* HONESTY */}
        <section className="border-t border-[#F3EEE4]/10 bg-[#0C2B25] text-[#F3EEE4]">
          <div className="mx-auto max-w-[900px] px-4 py-16 text-center sm:px-6 sm:py-20">
            <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#F5B301]">{copy.honestyLabel}</p>
            <h2 className="font-display mt-4 text-[clamp(1.9rem,4.4vw,3.4rem)] font-normal leading-[1.02] tracking-[-0.03em]">
              {copy.honestyTitle}
            </h2>
            <p className="mx-auto mt-4 max-w-[640px] text-[14px] leading-[1.75] text-[#F3EEE4]/60">{copy.honestyText}</p>
          </div>
        </section>

        {/* GUARANTEE */}
        <section id="garantia" className="bg-[#F5B301] text-[#071A18]">
          <div className="mx-auto grid max-w-[1360px] items-center gap-10 px-4 py-20 sm:px-6 sm:py-24 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-[#071A18]/40" />
                <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#071A18]/60">{copy.guaranteeLabel}</span>
              </div>
              <h2 className="font-display mt-6 max-w-[760px] text-[clamp(2.4rem,5.4vw,4.6rem)] font-normal leading-[0.94] tracking-[-0.04em]">
                {copy.guaranteeTitle}
              </h2>
              <p className="mt-5 max-w-[480px] text-[14px] leading-[1.7] text-[#071A18]/70">{copy.guaranteeBody}</p>
            </div>

            <div className="flex justify-center lg:justify-end">
              <div className="relative flex h-[190px] w-[190px] items-center justify-center rounded-full border border-[#071A18]/30">
                <div className="absolute inset-3 rounded-full border border-[#071A18]/20" />
                <div className="text-center">
                  <ShieldCheck size={26} className="mx-auto" />
                  <div className="font-display mt-2 text-[17px] leading-tight">{copy.guaranteeSeal}</div>
                  <div className="mt-1 text-[8px] font-bold uppercase tracking-[0.24em] text-[#071A18]/55">Noctip</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="mx-auto max-w-[1200px] px-4 py-20 sm:px-6 sm:py-28">
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <div>
              <div className="lg:sticky lg:top-28">
                <div className="flex items-center gap-3">
                  <span className="h-px w-10 bg-[#15211D]/30" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#B64E2E]">{copy.faqLabel}</span>
                </div>
                <h2 className="font-display mt-5 text-[clamp(2.2rem,4.6vw,3.6rem)] font-normal leading-[0.96] tracking-[-0.04em]">{copy.faqTitle}</h2>
                <a href="mailto:hola@noctip.com" className="mt-3 inline-flex min-h-[44px] items-center border-b border-[#15211D]/30 pb-0.5 text-[12px] text-[#4B5A54] transition hover:border-[#15211D] hover:text-[#15211D]">
                  {copy.faqSupport}
                </a>
              </div>
            </div>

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
        <section className="relative overflow-hidden bg-[#071A18] text-[#F3EEE4]">
          <div className="mx-auto grid max-w-[1360px] items-center gap-6 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="py-16 sm:py-24">
              <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#F5B301]">{copy.finalLabel}</span>
              <h2 className="font-display mt-4 max-w-[620px] text-[clamp(2.6rem,5.8vw,4.8rem)] font-normal leading-[0.92] tracking-[-0.04em]">
                {copy.finalTitle}
              </h2>
              <p className="mt-4 text-[12px] text-[#F3EEE4]/55">{copy.finalSub}</p>
              <button
                onClick={buy}
                className="group mt-7 inline-flex min-h-[54px] items-center gap-2 rounded-full bg-[#F5B301] px-7 py-4 text-[14px] font-bold text-[#071A18] transition hover:-translate-y-0.5 hover:bg-[#FFC72C]"
              >
                {copy.finalCta} — {eur(selected.price)}
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </button>
            </div>
            <div className="relative h-[300px] sm:h-[400px] lg:h-[500px]">
              <div className="absolute left-1/2 top-1/2 h-[80%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F5B301]" />
              <img
                src="/images/vision/vision-cut.png"
                alt="Noctip"
                className="absolute left-1/2 top-1/2 w-[108%] max-w-none -translate-x-1/2 -translate-y-1/2 rotate-[-4deg] drop-shadow-[0_30px_50px_rgba(0,0,0,0.45)]"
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
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#071A18] px-5 py-3 text-[12px] font-bold text-[#F3EEE4] active:scale-[0.99]"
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
