import type { Metadata } from 'next'
import { pageMetadata } from '../../../../lib/seo'

type Props = { params: { locale: string } }

export function generateMetadata({ params }: Props): Metadata {
  const isEs = params.locale === 'es'
  return pageMetadata({
    locale: params.locale,
    path: '/checkout/success',
    title: isEs ? 'Pedido confirmado' : 'Order confirmed',
    description: isEs
      ? 'Tu pedido de Noctip está confirmado.'
      : 'Your Noctip order is confirmed.',
    index: false,
  })
}

export default function RouteLayout({ children }: { children: React.ReactNode }) {
  return children
}
