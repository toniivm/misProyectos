import type { Metadata } from 'next'
import { pageMetadata } from '../../../../lib/seo'

type Props = { params: { locale: string } }

export function generateMetadata({ params }: Props): Metadata {
  const isEs = params.locale === 'es'
  return pageMetadata({
    locale: params.locale,
    path: '/legal/shipping',
    title: isEs ? 'Envío y entrega' : 'Shipping and delivery',
    description: isEs
      ? 'Plazos y costes de envío de Noctip. Envío gratis y seguimiento de tu pedido.'
      : 'Noctip shipping times and costs. Free shipping and order tracking.',
    index: true,
  })
}

export default function RouteLayout({ children }: { children: React.ReactNode }) {
  return children
}
