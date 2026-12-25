#!/usr/bin/env ts-node
/**
 * Generador de feed GMC (Google Merchant Center) para Noctip
 * Uso: npx ts-node scripts/generate-feed.ts  (o npm run feed)
 * Salida: public/feeds/noctip_products.xml
 * 
 * Cumple: título fórmula Marca+tipo+atributo, imagen sin badges, GTIN opcional, shipping, condition, availability
 */
import fs from 'fs'
import path from 'path'

// Sincronizado con recovery-system/lib/catalog.ts — solo el producto activo
const CATALOG = [
  {
    slug: 'vision',
    name: 'Noctip',
    category: 'vision',
    price: 24.99,
    comparePrice: 24.99,
    images: ['/images/vision/vision-detail-night.jpg','/images/vision/vision-detail-side.jpg','/images/vision/vision-cut.png'],
    shortDescription: 'El tip para la noche. Más campo, menos deslumbramiento.',
    description: 'Gafas con lentes laterales que amplían tu visión periférica y lente amarilla UV400 que reduce el resplandor de los faros. Se ponen encima de tus gafas graduadas. Sin instalación.',
    brand: 'Noctip',
    gtin: '', // pon GTIN si tienes, si no deja vacío y identifier_exists=no
    googleCategory: 'Apparel & Accessories > Clothing Accessories > Eyewear Accessories > Sunglasses',
    googleCategoryId: '187',
    condition: 'new',
    availability: 'in stock',
    shippingCountry: 'ES',
  },
]

const BASE_URL = 'https://noctip.com'
const LOCALES = ['es','en']

function esc(s: string): string {
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;')
}

function buildTitle(p: typeof CATALOG[0], locale: string): string {
  // Fórmula Marca + tipo + atributo clave (≤150c) — GMC pide keyword delante
  const titles: Record<string, Record<string,string>> = {
    vision: {
      es: 'Noctip — Gafas de Conducción Nocturna con Lentes Laterales | Filtro Amarillo UV400',
      en: 'Noctip — Night Driving Glasses with Side Lenses | Yellow UV400 Glare Filter',
    },
  }
  return titles[p.slug]?.[locale] ?? `${p.name} — ${p.shortDescription}`
}

function buildDescription(p: typeof CATALOG[0]): string {
  return `${p.shortDescription} ${p.description} 30 días para probarlas y 2 años de garantía. Pago seguro Stripe.`.slice(0, 500)
}

function itemXml(p: typeof CATALOG[0], locale: string): string {
  const id = `${p.slug}_${locale}`
  const link = `${BASE_URL}/${locale}/products/${p.slug}`
  const image = `${BASE_URL}${p.images[0]}`
  const addImages = p.images.slice(1,3).map(img => `    <g:additional_image_link>${BASE_URL}${img}</g:additional_image_link>`).join('\n')
  const title = esc(buildTitle(p, locale))
  const desc = esc(buildDescription(p))
  const price = `${p.price.toFixed(2)} EUR`
  // identifier_exists no si no hay GTIN/MPN (evita suspensión)
  const identifierExists = p.gtin ? 'yes' : 'no'
  return `  <item>
    <g:id>${id}</g:id>
    <g:title>${title}</g:title>
    <g:description>${desc}</g:description>
    <g:link>${link}</g:link>
    <g:image_link>${image}</g:image_link>
${addImages ? addImages + '\n' : ''}    <g:condition>${p.condition}</g:condition>
    <g:availability>${p.availability}</g:availability>
    <g:price>${price}</g:price>
    <g:brand>${esc(p.brand)}</g:brand>
    <g:google_product_category>${esc(p.googleCategory)}</g:google_product_category>
    <g:product_type>${esc(p.category)}</g:product_type>
    <g:identifier_exists>${identifierExists}</g:identifier_exists>
    ${p.gtin ? `<g:gtin>${p.gtin}</g:gtin>` : ''}
    <g:shipping>
      <g:country>${p.shippingCountry}</g:country>
      <g:service>Standard</g:service>
      <g:price>0.00 EUR</g:price>
      <g:min_handling_time>1</g:min_handling_time>
      <g:max_handling_time>1</g:max_handling_time>
      <g:min_transit_time>5</g:min_transit_time>
      <g:max_transit_time>10</g:max_transit_time>
    </g:shipping>
    <g:shipping_label>standard</g:shipping_label>
    <g:adult>no</g:adult>
    <g:custom_label_0>${p.category}</g:custom_label_0>
    <g:custom_label_1>${locale}</g:custom_label_1>
  </item>`
}

function buildFeed(): string {
  const items: string[] = []
  for (const locale of LOCALES) {
    for (const p of CATALOG) {
      items.push(itemXml(p, locale))
    }
  }
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
<channel>
  <title>Noctip — Product Feed</title>
  <link>${BASE_URL}</link>
  <description>Feed de productos Noctip para Google Merchant Center. Actualizado ${new Date().toISOString().split('T')[0]}</description>
${items.join('\n')}
</channel>
</rss>
`
}

function main() {
  const outDir = path.join(process.cwd(), 'public', 'feeds')
  fs.mkdirSync(outDir, { recursive: true })
  const outPath = path.join(outDir, 'noctip_products.xml')
  const xml = buildFeed()
  fs.writeFileSync(outPath, xml, 'utf8')
  console.log(`✅ Feed generado: ${outPath}`)
  console.log(`   Items: ${CATALOG.length * LOCALES.length} (${CATALOG.length} productos × ${LOCALES.length} locales)`)
  console.log(`   Base URL: ${BASE_URL}`)
  console.log(`   Comprueba imagen sin badge, precio == landing, y sube a GMC: https://merchants.google.com`)
}

main()
