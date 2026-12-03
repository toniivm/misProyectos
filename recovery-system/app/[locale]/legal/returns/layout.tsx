import type { Metadata } from 'next'
import { pageMetadata } from '../../../../lib/seo'

type Props = { params: { locale: string } }

export function generateMetadata({ params }: Props): Metadata {
  const isEs = params.locale === 'es'
  return pageMetadata({
    locale: params.locale,
    path: '/legal/returns',
    title: isEs ? 'Devoluciones y garantía' : 'Returns and warranty',
    description: isEs
      ? '30 días de prueba y 2 años de garantía. Cómo devolver tus gafas Noctip paso a paso.'
      : '30-day trial and 2-year warranty. How to return your Noctip glasses, step by step.',
    index: true,
  })
}

export default function RouteLayout({ children }: { children: React.ReactNode }) {
  return children
}
