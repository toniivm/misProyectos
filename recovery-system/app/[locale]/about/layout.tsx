import type { Metadata } from 'next'
import { pageMetadata } from '../../../lib/seo'

type Props = { params: { locale: string } }

export function generateMetadata({ params }: Props): Metadata {
  const isEs = params.locale === 'es'
  return pageMetadata({
    locale: params.locale,
    path: '/about',
    title: isEs ? 'Conducir de noche no debería dar miedo' : 'Night driving shouldn’t be scary',
    description: isEs
      ? 'Por qué hacemos Noctip: gafas con lentes laterales para conducir de noche con menos deslumbramiento. Sin promesas de visión nocturna y sin letra pequeña.'
      : 'Why we make Noctip: glasses with side lenses for calmer night driving. No night-vision promises and no fine print.',
    index: true,
  })
}

export default function RouteLayout({ children }: { children: React.ReactNode }) {
  return children
}
