export type Category = {
  id: string
  slug: string
  name: string
  name_en?: string
  name_es?: string
  icon: string
  description: string
  description_en?: string
  description_es?: string
}

export type CatalogProduct = {
  slug: string
  name: string
  name_en?: string
  name_es?: string
  category: string
  price: number
  comparePrice: number
  rating: number
  reviewCount: number
  badge?: 'bestseller' | 'new' | 'deal' | 'trending'
  hidden?: boolean
  shortDescription: string
  shortDescription_en?: string
  shortDescription_es?: string
  description: string
  description_en?: string
  description_es?: string
  features: string[]
  features_en?: string[]
  specs: Record<string, string>
  images?: string[]
  video?: string
  icon: string
  cartIcon: string
  color: string
}

export const CATEGORIES: Category[] = [
  {
    id: 'vision',
    slug: 'vision',
    name: 'Visión al volante',
    name_en: 'Vision on the road',
    name_es: 'Visión al volante',
    icon: '',
    description: 'Gafas con lentes laterales que amplían el campo de visión y filtran el deslumbramiento. Se ponen encima de tus gafas.',
    description_en: 'Glasses with side lenses that widen your field of view and cut glare. They fit over your own glasses.',
    description_es: 'Gafas con lentes laterales que amplían el campo de visión y filtran el deslumbramiento. Se ponen encima de tus gafas.',
  },
]

export const CATALOG: CatalogProduct[] = [
  {
    slug: 'vision',
    name: 'Nítida Visión',
    name_en: 'Nítida Visión',
    name_es: 'Nítida Visión',
    category: 'vision',
    price: 24.99,
    comparePrice: 24.99,
    rating: 0,
    reviewCount: 0,
    badge: 'new',
    shortDescription: 'Más campo de visión. Menos deslumbramiento.',
    shortDescription_en: 'More field of view. Less glare.',
    shortDescription_es: 'Más campo de visión. Menos deslumbramiento.',
    description:
      'Gafas con lentes laterales que amplían tu visión periférica y lente amarilla UV400 que reduce el resplandor de los faros. Se ponen encima de tus gafas graduadas. Sin instalación.\n\nLa montura envolvente cubre más ángulo que unas gafas normales y las ventanas laterales te dejan ver lo que pasa a los lados sin girar la cabeza. La lente amarilla filtra la luz azul dispersa y suaviza el contraste de la noche.\n\nNo son gafas graduadas ni un dispositivo médico. Incluyen 30 días para probarlas y 2 años de garantía.',
    description_en:
      'Glasses with side lenses that widen your peripheral vision and a yellow UV400 lens that reduces headlight glare. They fit over your prescription glasses. Nothing to install.\n\nThe wraparound frame covers more angle than standard glasses, and the side windows let you see what is happening to the sides without turning your head. The yellow lens filters scattered blue light and softens night-time contrast.\n\nThey are not prescription glasses or a medical device. Includes 30 days to try them and a 2-year warranty.',
    description_es:
      'Gafas con lentes laterales que amplían tu visión periférica y lente amarilla UV400 que reduce el resplandor de los faros. Se ponen encima de tus gafas graduadas. Sin instalación.\n\nLa montura envolvente cubre más ángulo que unas gafas normales y las ventanas laterales te dejan ver lo que pasa a los lados sin girar la cabeza. La lente amarilla filtra la luz azul dispersa y suaviza el contraste de la noche.\n\nNo son gafas graduadas ni un dispositivo médico. Incluyen 30 días para probarlas y 2 años de garantía.',
    features: [
      'Lentes laterales que amplían la visión periférica',
      'Lente amarilla UV400 que reduce el resplandor',
      'Se ponen encima de tus gafas graduadas',
      'Montura envolvente y ligera',
      'Sin instalación: se cogen y se ponen',
      '30 días para probarlas · garantía de 2 años',
    ],
    features_en: [
      'Side lenses that widen peripheral vision',
      'Yellow UV400 lens that reduces glare',
      'Fits over your prescription glasses',
      'Lightweight wraparound frame',
      'No installation: pick them up and wear them',
      '30 days to try them · 2-year warranty',
    ],
    specs: {
      'Lentes': 'Amarillas, UV400',
      'Laterales': 'Ventanas panorámicas',
      'Montura': 'Envolvente, sobre gafas',
      'Uso': 'Noche, lluvia y días grises',
      'Graduación': 'No son gafas graduadas',
      'Instalación': 'Ninguna',
      'Garantía': '2 años',
    },
    // Imágenes del modelo OEM. Sustituir por fotos propias en cuanto llegue la unidad.
    images: [
      '/images/vision/vision-detail-night.jpg',
      '/images/vision/vision-detail-side.jpg',
      '/images/vision/vision-cut.png',
    ],
    icon: '',
    cartIcon: '',
    color: '#071A18',
  },
  {
    slug: 'vision-duo',
    name: 'Nítida Visión — Pack Dúo',
    name_en: 'Nítida Visión — Duo Pack',
    name_es: 'Nítida Visión — Pack Dúo',
    category: 'vision',
    price: 39.99,
    comparePrice: 39.99,
    rating: 0,
    reviewCount: 0,
    hidden: true,
    shortDescription: 'Dos pares: uno para el coche y otro para casa. Ahorras 9,99 €.',
    shortDescription_en: 'Two pairs: one for the car, one for home. Save €9.99.',
    shortDescription_es: 'Dos pares: uno para el coche y otro para casa. Ahorras 9,99 €.',
    description:
      'Pack de 2 pares de Nítida Visión. Uno para el coche y otro para casa, el bolso o para regalar. Mismas lentes laterales, filtro amarillo UV400 y montura que se pone encima de las gafas.',
    description_en:
      'Pack of 2 Nítida Visión pairs. One for the car and one for home, your bag or to gift. Same side lenses, yellow UV400 filter and fit-over frame.',
    description_es:
      'Pack de 2 pares de Nítida Visión. Uno para el coche y otro para casa, el bolso o para regalar. Mismas lentes laterales, filtro amarillo UV400 y montura que se pone encima de las gafas.',
    features: [
      '2 pares completos',
      'Ahorras 9,99 € frente a comprar dos sueltos',
      'Envío gratis y 30 días para probarlos',
      'Garantía de 2 años en los dos pares',
    ],
    features_en: [
      '2 complete pairs',
      'Save €9.99 versus buying two separately',
      'Free shipping and 30 days to try them',
      '2-year warranty on both pairs',
    ],
    specs: {
      'Contenido': '2 × Nítida Visión',
      'Lentes': 'Amarillas, UV400',
      'Montura': 'Envolvente, sobre gafas',
      'Garantía': '2 años',
    },
    images: ['/images/vision/vision-detail-filter.jpg'],
    icon: '',
    cartIcon: '',
    color: '#071A18',
  },
  {
    slug: 'vision-trio',
    name: 'Nítida Visión — Pack Familia',
    name_en: 'Nítida Visión — Family Pack',
    name_es: 'Nítida Visión — Pack Familia',
    category: 'vision',
    price: 54.99,
    comparePrice: 54.99,
    rating: 0,
    reviewCount: 0,
    hidden: true,
    shortDescription: 'Tres pares: coche, casa y regalo. Ahorras 19,98 €.',
    shortDescription_en: 'Three pairs: car, home and gift. Save €19.98.',
    shortDescription_es: 'Tres pares: coche, casa y regalo. Ahorras 19,98 €.',
    description:
      'Pack de 3 pares de Nítida Visión. Tres pares completos para el coche, casa y para regalar. Mismas lentes laterales y filtro amarillo UV400.',
    description_en:
      'Pack of 3 Nítida Visión pairs. Three complete pairs for the car, home and gifting. Same side lenses and yellow UV400 filter.',
    description_es:
      'Pack de 3 pares de Nítida Visión. Tres pares completos para el coche, casa y para regalar. Mismas lentes laterales y filtro amarillo UV400.',
    features: [
      '3 pares completos',
      'Ahorras 19,98 € frente a comprar tres sueltos',
      'Envío gratis y 30 días para probarlos',
      'Garantía de 2 años en los tres pares',
    ],
    features_en: [
      '3 complete pairs',
      'Save €19.98 versus buying three separately',
      'Free shipping and 30 days to try them',
      '2-year warranty on all three pairs',
    ],
    specs: {
      'Contenido': '3 × Nítida Visión',
      'Lentes': 'Amarillas, UV400',
      'Montura': 'Envolvente, sobre gafas',
      'Garantía': '2 años',
    },
    images: ['/images/vision/vision-detail-filter.jpg'],
    icon: '',
    cartIcon: '',
    color: '#071A18',
  },
]

export function getProductsByCategory(categoryId: string): CatalogProduct[] {
  return CATALOG.filter((p) => p.category === categoryId && !p.hidden)
}

const OLD_SLUGS: Record<string, string> = {
  'dry': 'vision',
  'dry-duo': 'vision-duo',
  'dry-trio': 'vision-trio',
  'vapor': 'vision',
  'vapor-duo': 'vision-duo',
  'vapor-trio': 'vision-trio',
  'halo': 'vision',
  'wave': 'vision',
  'sleep-headband': 'vision',
  'neck-massager': 'vision',
  'sleepband-pro': 'vision',
  'white-noise-pro': 'vision',
  'weighted-mask-pro': 'vision',
  'weighted-mask': 'vision',
  'calm': 'vision',
  'sleepband': 'vision',
  'rest': 'vision',
  'back': 'vision',
  'cervical': 'vision',
}

export function getCatalogProductBySlug(slug: string): CatalogProduct | undefined {
  const resolved = OLD_SLUGS[slug] ?? slug
  return CATALOG.find((p) => p.slug === resolved)
}

export function getBestSellers(): CatalogProduct[] {
  return CATALOG.filter((p) => p.badge === 'bestseller' && !p.hidden)
}

export function getDeals(): CatalogProduct[] {
  return CATALOG.filter((p) => (p.badge === 'deal' || p.badge === 'trending') && !p.hidden)
}

export function getCategoryById(id: string): Category | undefined {
  return CATEGORIES.find((c) => c.id === id)
}

export function getLocalizedCategoryName(category: Category, locale: string): string {
  return locale === 'es'
    ? category.name_es ?? category.name
    : category.name_en ?? category.name
}

export function getLocalizedCategoryDescription(category: Category, locale: string): string {
  return locale === 'es'
    ? category.description_es ?? category.description
    : category.description_en ?? category.description
}

export function getLocalizedProductName(product: CatalogProduct, locale: string): string {
  return locale === 'es'
    ? product.name_es ?? product.name
    : product.name_en ?? product.name
}

export function getLocalizedProductShortDescription(product: CatalogProduct, locale: string): string {
  return locale === 'es'
    ? product.shortDescription_es ?? product.shortDescription
    : product.shortDescription_en ?? product.shortDescription
}

export type Bundle = {
  id: string
  name: string
  name_en?: string
  name_es?: string
  slugs: string[]
  discountPercent: number
}

export const BUNDLES: Bundle[] = []

export function getActiveBundle(_cartSlugs: string[]): Bundle | null {
  return null
}

export function searchProducts(query: string): CatalogProduct[] {
  if (!query.trim() || query.length < 2) return []
  const q = query.toLowerCase()
  return CATALOG.filter(
    (p) => {
      if (p.hidden) return false
      const searchableFields = [
        p.name,
        p.name_en,
        p.name_es,
        p.shortDescription,
        p.shortDescription_en,
        p.shortDescription_es,
        p.description,
        p.description_en,
        p.description_es,
        p.category,
      ].filter(Boolean) as string[]

      return searchableFields.some((value) => value.toLowerCase().includes(q))
    },
  ).slice(0, 6)
}
