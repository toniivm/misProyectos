import type { Metadata, Viewport } from 'next'
import { Inter, Fraunces } from 'next/font/google'
import {getLocale} from 'next-intl/server'
import './globals.css'
import UtmCapture from '../components/UtmCapture'
import GoogleAnalytics from '../components/GoogleAnalytics'
import MetaPixel from '../components/MetaPixel'
import TikTokPixel from '../components/TikTokPixel'
import TawkToChat from '../components/TawkToChat'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  minimumScale: 1,
  userScalable: false,
  themeColor: '#F7F5F0',
}

export const metadata: Metadata = {
  title: {
    default: 'Nítida Visión™ — Gafas con lentes laterales para conducir de noche',
    template: '%s | Nítida™',
  },
  description:
    'Gafas con lentes laterales que amplían tu campo de visión y filtro amarillo UV400 que reduce el deslumbramiento. Se ponen encima de tus gafas graduadas. Envío gratis, 30 días de prueba y 2 años de garantía.',
  keywords: [
    'nitida', 'gafas para conducir de noche', 'gafas antideslumbrantes', 'lentes laterales', 'visión periférica',
    'gafas sobre gafas', 'gafas amarillas', 'UV400', 'night driving glasses', 'anti glare', 'peripheral vision',
  ],
  authors: [{ name: 'Nítida', url: 'https://noctip.com' }],
  creator: 'Nítida',
  publisher: 'Nítida',
  metadataBase: new URL('https://noctip.com'),
  openGraph: {
    title: 'Nítida Visión™ — Ve lo que pasa a los lados',
    description: 'Gafas con lentes laterales y filtro amarillo UV400. Se ponen encima de tus gafas. Envío gratis, 30 días de prueba y 2 años de garantía.',
    url: 'https://noctip.com',
    siteName: 'Nítida',
    locale: 'es_ES',
    type: 'website',
    images: [
      {
        url: 'https://noctip.com/images/vision/og-vision.jpg',
        width: 1200,
        height: 630,
        alt: 'Nítida Visión — Ve lo que pasa a los lados',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nítida Visión™ — Ve lo que pasa a los lados',
    description: 'Gafas con lentes laterales y filtro amarillo UV400. Se ponen encima de tus gafas. Envío gratis, 30 días de prueba y 2 años de garantía.',
    images: ['https://noctip.com/images/vision/og-vision.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  other: {
    'msapplication-TileColor': '#080c12',
    'apple-mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-status-bar-style': 'black-translucent',
    'mobile-web-app-capable': 'yes',
  },
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const locale = await getLocale()

  return (
    <html lang={locale} className={`${inter.variable} ${fraunces.variable}`} suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body className="bg-[#F3EEE4] text-[#15211D] font-sans antialiased overflow-x-hidden" suppressHydrationWarning>
        <GoogleAnalytics />
        <MetaPixel />
        <TikTokPixel />
        <TawkToChat />
        <UtmCapture />
        {children}
      </body>
    </html>
  )
}
