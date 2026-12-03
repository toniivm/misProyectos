import { CATEGORIES } from '../../../../lib/catalog'
import { locales } from '../../../../i18n/routing'
import CategoryPage from '../../../../components/CategoryPage'
import type { Metadata } from 'next'

type Props = { params: { locale: string; category: string } }

/** Pre-render all locale × category combinations (including "all") */
export function generateStaticParams() {
  const categorySlugs = [...CATEGORIES.map((c) => c.slug), 'all']
  return locales.flatMap((locale) =>
    categorySlugs.map((category) => ({ locale, category })),
  )
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const isEs = params.locale === 'es'
  const cat = CATEGORIES.find((c) => c.slug === params.category)
  const catName = cat
    ? (isEs ? (cat.name_es ?? cat.name) : (cat.name_en ?? cat.name))
    : (isEs ? 'Gafas Noctip' : 'Noctip glasses')
  const title = isEs ? `${catName} — Noctip™` : `${catName} — Noctip™`
  const description = isEs
    ? 'Gafas con lentes laterales y filtro amarillo UV400 que se ponen encima de tus gafas. Envío gratis y 30 días de prueba.'
    : 'Glasses with side lenses and a yellow UV400 filter that fit over your own glasses. Free shipping and 30-day trial.'
  const canonical = `https://noctip.com/${params.locale}/products/vision`

  return {
    title,
    description,
    // The shop listing duplicates the product page: keep it crawlable but out of the index.
    robots: { index: false, follow: true },
    alternates: {
      canonical,
      languages: {
        es: 'https://noctip.com/es/products/vision',
        en: 'https://noctip.com/en/products/vision',
        'x-default': 'https://noctip.com/es/products/vision',
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      type: 'website',
      locale: isEs ? 'es_ES' : 'en_US',
      images: [
        {
          url: 'https://noctip.com/images/vision/og-vision.jpg',
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
  }
}

export default function ShopCategoryPage({ params }: Props) {
  return <CategoryPage categorySlug={params.category} />
}
