import type { Metadata } from 'next'
import { pageMetadata } from '../../../lib/seo'

type Props = { params: { locale: string } }

export function generateMetadata({ params }: Props): Metadata {
  const isEs = params.locale === 'es'
  return pageMetadata({
    locale: params.locale,
    path: '/admin',
    title: isEs ? 'Administración' : 'Admin',
    description: isEs
      ? 'Panel de administración de Noctip.'
      : 'Noctip admin panel.',
    index: false,
  })
}

export default function RouteLayout({ children }: { children: React.ReactNode }) {
  return children
}
