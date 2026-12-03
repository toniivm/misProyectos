import type { Metadata } from 'next'
import { pageMetadata } from '../../../lib/seo'

type Props = { params: { locale: string } }

export function generateMetadata({ params }: Props): Metadata {
  const isEs = params.locale === 'es'
  return pageMetadata({
    locale: params.locale,
    path: '/contact',
    title: isEs ? 'Contacto' : 'Contact',
    description: isEs
      ? 'Escríbenos y te contesta una persona en menos de 24 horas. Pedidos, envíos, devoluciones o dudas sobre las gafas Noctip.'
      : 'Write to us and a real person will answer within 24 hours. Orders, shipping, returns or questions about Noctip glasses.',
    index: true,
  })
}

export default function RouteLayout({ children }: { children: React.ReactNode }) {
  return children
}
