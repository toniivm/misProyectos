import { getCatalogProductBySlug, CATALOG, type CatalogProduct } from '../../../../lib/catalog';
import { locales } from '../../../../i18n/routing';
import { notFound } from 'next/navigation';
import VisionProductDetail from '../../../../components/VisionProductDetail';
import type { Metadata } from 'next';

type Props = { params: { locale: string; slug: string } };

export function generateStaticParams() {
  return locales.flatMap((locale) => CATALOG.filter((c) => !c.hidden).map((c) => ({ locale, slug: c.slug })));
}

const SEO_TITLES: Record<string, { es: string; en: string }> = {
  vision: {
    es: 'Noctip — Gafas con Lentes Laterales y Filtro Amarillo UV400 para Conducir',
    en: 'Noctip — Glasses with Side Lenses and Yellow UV400 Filter for Driving',
  },
}

const SEO_DESCS: Record<string, { es: string; en: string }> = {
  vision: {
    es: 'Gafas con lentes laterales que amplían tu campo de visión y filtro amarillo UV400 que reduce el deslumbramiento. Se ponen encima de tus gafas graduadas. Envío gratis, 30 días de prueba y 2 años de garantía.',
    en: 'Glasses with side lenses that widen your field of view and a yellow UV400 filter that reduces glare. They fit over your prescription glasses. Free shipping, 30-day trial and 2-year warranty.',
  },
}

function catalogToProduct(cp: CatalogProduct) {
  return {
    slug: cp.slug,
    name: cp.name,
    tag: cp.shortDescription,
    price: cp.price,
    comparePrice: cp.comparePrice,
    icon: cp.icon,
    bg: cp.color,
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const cp = getCatalogProductBySlug(params.slug);
  if (!cp) return {};
  const isEs = params.locale === 'es';
  const seoTitle = SEO_TITLES[cp.slug]?.[isEs ? 'es' : 'en'] ?? `${cp.name} — Noctip™`
  const seoDesc = SEO_DESCS[cp.slug]?.[isEs ? 'es' : 'en'] ?? (isEs ? (cp.shortDescription_es ?? cp.shortDescription) : (cp.shortDescription_en ?? cp.shortDescription))

  return {
    title: seoTitle,
    description: seoDesc,
    keywords: isEs
      ? 'gafas para conducir de noche, gafas antideslumbrantes, lentes laterales, visión periférica, gafas sobre gafas, UV400, noctip'
      : 'night driving glasses, anti glare glasses, side lenses, peripheral vision, fit over glasses, UV400, noctip',
    alternates: {
      canonical: `https://noctip.com/${params.locale}/products/${params.slug}`,
      languages: {
        es: `https://noctip.com/es/products/${params.slug}`,
        en: `https://noctip.com/en/products/${params.slug}`,
        'x-default': `https://noctip.com/es/products/${params.slug}`,
      },
    },
    openGraph: {
      title: seoTitle,
      description: seoDesc,
      url: `https://noctip.com/${params.locale}/products/${params.slug}`,
      siteName: 'Noctip',
      locale: isEs ? 'es_ES' : 'en_US',
      type: 'website',
      images: [
        {
          url: 'https://noctip.com/images/vision/og-vision.jpg',
          width: 1200,
          height: 630,
          alt: seoTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: seoTitle,
      description: seoDesc,
      images: ['https://noctip.com/images/vision/og-vision.jpg'],
    },
  };
}

export default function ProductPage({ params }: Props) {
  const cp = getCatalogProductBySlug(params.slug);
  if (!cp) notFound();

  const isEs = params.locale === 'es';
  const product = catalogToProduct(cp);

  const productJsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: isEs
      ? (cp.description_es ?? cp.description)
      : (cp.description_en ?? cp.description),
    brand: {
      '@type': 'Brand',
      name: 'Noctip',
    },
    image: (cp.images ?? []).map((src) => `https://noctip.com${src}`),
    offers: {
      '@type': 'Offer',
      url: `https://noctip.com/${params.locale}/products/${params.slug}`,
      priceCurrency: 'EUR',
      price: cp.price,
      priceValidUntil: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      itemCondition: 'https://schema.org/NewCondition',
      availability: 'https://schema.org/InStock',
      seller: {
        '@type': 'Organization',
        name: 'Noctip',
      },
    },
  };

  if (cp.rating > 0 && cp.reviewCount > 0) {
    productJsonLd.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: cp.rating,
      reviewCount: cp.reviewCount,
      bestRating: 5,
      worstRating: 1,
    }
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <VisionProductDetail />
    </>
  );
}
