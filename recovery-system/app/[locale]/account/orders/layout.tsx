import type { Metadata } from 'next'
import { pageMetadata } from '../../../../lib/seo'

type Props = { params: { locale: string } }

export function generateMetadata({ params }: Props): Metadata {
  const isEs = params.locale === 'es'
  return pageMetadata({
    locale: params.locale,
    path: '/account/orders',
    title: isEs ? 'Mis pedidos' : 'My orders',
    description: isEs
      ? 'Historial de tus pedidos de Noctip.'
      : 'Your Noctip order history.',
    index: false,
  })
}

export default function RouteLayout({ children }: { children: React.ReactNode }) {
  return children
}
