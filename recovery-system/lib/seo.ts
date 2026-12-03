import type { Metadata } from 'next'

const BASE = 'https://noctip.com'
const OG_IMAGE = `${BASE}/images/vision/og-vision.jpg`

type PageMetaArgs = {
  locale: string
  path: string
  title: string
  description: string
  index?: boolean
}

/**
 * Metadata for a page under /[locale].
 * `path` must start with a slash (e.g. "/about").
 */
export function pageMetadata({
  locale,
  path,
  title,
  description,
  index = true,
}: PageMetaArgs): Metadata {
  const isEs = locale === 'es'
  const canonical = `${BASE}/${locale}${path}`
  const fullTitle = `${title} | Noctip™`

  return {
    title: { absolute: fullTitle },
    description,
    alternates: {
      canonical,
      languages: {
        es: `${BASE}/es${path}`,
        en: `${BASE}/en${path}`,
        'x-default': `${BASE}/es${path}`,
      },
    },
    robots: index
      ? { index: true, follow: true }
      : { index: false, follow: true },
    openGraph: {
      title: fullTitle,
      description,
      url: canonical,
      siteName: 'Noctip',
      type: 'website',
      locale: isEs ? 'es_ES' : 'en_US',
      images: [
        {
          url: OG_IMAGE,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
  }
}
