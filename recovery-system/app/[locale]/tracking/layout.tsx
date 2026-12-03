import type { Metadata } from 'next'
import { pageMetadata } from '../../../lib/seo'

type Props = { params: { locale: string } }

export function generateMetadata({ params }: Props): Metadata {
  const isEs = params.locale === 'es'
  return pageMetadata({
    locale: params.locale,
    path: '/tracking',
    title: isEs ? 'Seguimiento de pedido' : 'Order tracking',
    description: isEs
      ? 'Consulta dónde está tu pedido de Noctip con tu número de pedido y tu email.'
      : 'Check where your Noctip order is with your order number and email.',
    index: true,
  })
}

export default function RouteLayout({ children }: { children: React.ReactNode }) {
  return children
}
