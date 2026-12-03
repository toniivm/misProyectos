import type { Metadata } from 'next'
import { pageMetadata } from '../../../../lib/seo'

type Props = { params: { locale: string } }

export function generateMetadata({ params }: Props): Metadata {
  const isEs = params.locale === 'es'
  return pageMetadata({
    locale: params.locale,
    path: '/legal/terms',
    title: isEs ? 'Términos y condiciones' : 'Terms and conditions',
    description: isEs
      ? 'Condiciones de compra de Noctip: precios, pagos, envíos, devoluciones y garantía.'
      : 'Noctip purchase terms: prices, payments, shipping, returns and warranty.',
    index: true,
  })
}

export default function RouteLayout({ children }: { children: React.ReactNode }) {
  return children
}
