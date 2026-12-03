import type { Metadata } from 'next'
import { pageMetadata } from '../../../../lib/seo'

type Props = { params: { locale: string } }

export function generateMetadata({ params }: Props): Metadata {
  const isEs = params.locale === 'es'
  return pageMetadata({
    locale: params.locale,
    path: '/legal/legal-notice',
    title: isEs ? 'Aviso legal' : 'Legal notice',
    description: isEs
      ? 'Datos identificativos de Noctip y condiciones de uso de este sitio web.'
      : 'Noctip identification details and terms of use for this website.',
    index: true,
  })
}

export default function RouteLayout({ children }: { children: React.ReactNode }) {
  return children
}
