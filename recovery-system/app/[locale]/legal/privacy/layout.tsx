import type { Metadata } from 'next'
import { pageMetadata } from '../../../../lib/seo'

type Props = { params: { locale: string } }

export function generateMetadata({ params }: Props): Metadata {
  const isEs = params.locale === 'es'
  return pageMetadata({
    locale: params.locale,
    path: '/legal/privacy',
    title: isEs ? 'Política de privacidad' : 'Privacy policy',
    description: isEs
      ? 'Cómo tratamos tus datos en Noctip: qué recogemos, para qué lo usamos y cómo puedes ejercer tus derechos.'
      : 'How we handle your data at Noctip: what we collect, why we use it and how to exercise your rights.',
    index: true,
  })
}

export default function RouteLayout({ children }: { children: React.ReactNode }) {
  return children
}
