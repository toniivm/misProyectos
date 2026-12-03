import type { Metadata } from 'next'
import { pageMetadata } from '../../../lib/seo'

type Props = { params: { locale: string } }

export function generateMetadata({ params }: Props): Metadata {
  const isEs = params.locale === 'es'
  return pageMetadata({
    locale: params.locale,
    path: '/checkout',
    title: isEs ? 'Finalizar compra' : 'Checkout',
    description: isEs
      ? 'Finaliza tu pedido de Noctip.'
      : 'Complete your Noctip order.',
    index: false,
  })
}

export default function RouteLayout({ children }: { children: React.ReactNode }) {
  return children
}
