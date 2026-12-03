import type { Metadata } from 'next'
import { pageMetadata } from '../../../../lib/seo'

type Props = { params: { locale: string } }

export function generateMetadata({ params }: Props): Metadata {
  const isEs = params.locale === 'es'
  return pageMetadata({
    locale: params.locale,
    path: '/legal/cookies',
    title: isEs ? 'Política de cookies' : 'Cookie policy',
    description: isEs
      ? 'Qué cookies usa noctip.com, para qué sirven y cómo puedes desactivarlas.'
      : 'Which cookies noctip.com uses, what they are for and how to disable them.',
    index: true,
  })
}

export default function RouteLayout({ children }: { children: React.ReactNode }) {
  return children
}
