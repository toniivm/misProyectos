import {NextIntlClientProvider, hasLocale} from 'next-intl';
import {getMessages, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import type {Metadata} from 'next';
import {locales} from '../../i18n/routing';
import {CartProvider} from '../../context/CartContext';
import {AuthProvider} from '../../context/AuthContext';
import CartSidebar from '../../components/CartSidebar';
import AuthModal from '../../components/AuthModal';
import Footer from '../../components/Footer';
import CookieConsent from '../../components/CookieConsent';
import LocalePreferenceSync from '../../components/LocalePreferenceSync';
import BackendWarmup from '../../components/BackendWarmup';
import NewsletterPopup from '../../components/NewsletterPopup'
import ErrorBoundary from '../../components/ErrorBoundary';

type Props = {
  children: React.ReactNode;
  params: {locale: string};
};

export function generateStaticParams() {
  return locales.map((locale) => ({locale}));
}

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const locale = params.locale;
  const isEs = locale === 'es';

  return {
    title: {
      absolute: isEs
        ? 'Gafas con Lentes Laterales para Conducir de Noche | Noctip™'
        : 'Glasses with Side Lenses for Night Driving | Noctip™',
    },
    description: isEs
      ? 'Gafas con lentes laterales que amplían tu campo de visión y filtro amarillo UV400 que reduce el deslumbramiento. Se ponen encima de tus gafas graduadas. Envío gratis, 30 días de prueba y 2 años de garantía.'
      : 'Glasses with side lenses that widen your field of view and a yellow UV400 filter that reduces glare. They fit over your prescription glasses. Free shipping, 30-day trial and 2-year warranty.',
    keywords: isEs
      ? 'gafas para conducir de noche, gafas antideslumbrantes, lentes laterales, visión periférica, gafas sobre gafas, UV400, noctip'
      : 'night driving glasses, anti glare glasses, side lenses, peripheral vision, fit over glasses, UV400, noctip',
    alternates: {
      canonical: `https://noctip.com/${locale}`,
      languages: {
        es: 'https://noctip.com/es',
        en: 'https://noctip.com/en',
        'x-default': 'https://noctip.com/es',
      }
    },
    icons: {
      icon: '/favicon.svg',
      shortcut: '/favicon.svg'
    },
    openGraph: {
      title: isEs
        ? 'Noctip™ — Ve lo que pasa a los lados'
        : 'Noctip™ — See what happens to the sides',
      description: isEs
        ? 'Gafas con lentes laterales y filtro amarillo UV400. Se ponen encima de tus gafas. Envío gratis, 30 días de prueba y 2 años de garantía.'
        : 'Glasses with side lenses and a yellow UV400 filter. They fit over your glasses. Free shipping, 30-day trial and 2-year warranty.',
      url: 'https://noctip.com',
      siteName: 'Noctip',
      type: 'website',
      locale: isEs ? 'es_ES' : 'en_US',
      images: [
        {
          url: 'https://noctip.com/images/vision/og-vision.jpg',
          width: 1200,
          height: 630,
          alt: isEs ? 'Noctip — Ve lo que pasa a los lados' : 'Noctip — See what happens to the sides',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: isEs
        ? 'Noctip™ — Ve lo que pasa a los lados'
        : 'Noctip™ — See what happens to the sides',
      description: isEs
        ? 'Gafas con lentes laterales y filtro amarillo UV400. Se ponen encima de tus gafas. Envío gratis, 30 días de prueba y 2 años de garantía.'
        : 'Glasses with side lenses and a yellow UV400 filter. They fit over your glasses. Free shipping, 30-day trial and 2-year warranty.',
      images: ['https://noctip.com/images/vision/og-vision.jpg'],
    },
    other: {
      'apple-mobile-web-app-capable': 'yes',
      'apple-mobile-web-app-status-bar-style': 'black-translucent',
      'mobile-web-app-capable': 'yes',
    },
  };
}

export default async function LocaleLayout({children, params}: Props) {
  const {locale} = params;

  if (!hasLocale(locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  const isEs = locale === 'es';

  // Organization structured data
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Noctip',
    url: 'https://noctip.com',
    logo: 'https://noctip.com/favicon.svg',
    description: isEs
      ? 'Noctip diseña gafas con lentes laterales que amplían el campo de visión y filtran el deslumbramiento. Se ponen encima de tus gafas, con 30 días de prueba y 2 años de garantía.'
      : 'Noctip designs glasses with side lenses that widen your field of view and cut glare. They fit over your glasses, with a 30-day trial and a 2-year warranty.',
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      email: 'support@noctip.com',
      availableLanguage: ['Spanish', 'English'],
    },
  };

  // Website structured data with search
  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Noctip',
    url: 'https://noctip.com',
    potentialAction: {
      '@type': 'SearchAction',
      target: `https://noctip.com/${locale}/products/vision?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };

  // OnlineStore structured data
  const storeJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'OnlineStore',
    name: 'Noctip',
    url: 'https://noctip.com',
    description: isEs
      ? 'Tienda online de gafas para conducir de noche'
      : 'Online store for night driving glasses',
    priceRange: '€24.99–€54.99',
    paymentAccepted: 'Credit Card, Bizum, PayPal, Apple Pay, Google Pay, Stripe',
    areaServed: [
      { '@type': 'Country', name: 'Spain' },
      { '@type': 'Country', name: 'Portugal' },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: isEs ? 'Gafas para conducir' : 'Driving glasses',
      itemListElement: [
        {
          '@type': 'OfferCatalog',
          name: isEs ? 'Visión al volante' : 'Vision on the road',
          numberOfItems: 1,
        },
      ],
    },
  };

  // FAQ structured data for rich snippets (must match the FAQ shown on the home page)
  const homeFaqs: [string, string][] = isEs
    ? [
        ['¿Valen si llevo gafas graduadas?', 'Sí. Están diseñadas para ponerse por encima de tus gafas. No sustituyen a tus gafas ni a tu graduación.'],
        ['¿Se nota de verdad?', 'Sí, sobre todo en los laterales y con luces de frente. No es visión nocturna: es más campo y menos resplandor. Si no lo notas, tienes 30 días.'],
        ['¿Puedo conducir de día?', 'Sí, aunque están pensadas para noche, lluvia y días grises. La lente amarilla reduce el contraste y el resplandor.'],
        ['¿Son legales para conducir?', 'Son gafas de sol con filtro UV400, no un dispositivo médico. Respeta la normativa de tu país y no las uses si notas que reducen tu visión.'],
        ['¿Se oscurecen con el sol?', 'No. La lente es amarilla fija. Para el sol directo fuerte, usa tus gafas de sol habituales.'],
        ['¿Pesan mucho?', 'Son ligeras y están pensadas para llevarlas encima de las gafas sin presión.'],
        ['¿Cómo se limpian?', 'Con un paño de microfibra. Evita limpiarlas con la camiseta o con papel.'],
        ['¿Cuánto tarda el envío?', 'Preparamos el pedido en 24 horas laborables. La entrega suele tardar entre 5 y 9 días laborables con seguimiento.'],
        ['¿Puedo devolverlas?', 'Sí. Tienes 30 días desde la entrega. Nos escribes y te indicamos cómo devolverlas.'],
      ]
    : [
        ['Do they work if I wear prescription glasses?', 'Yes. They are designed to go over your glasses. They do not replace your glasses or your prescription.'],
        ['Do you really notice it?', 'Yes, especially at the sides and with oncoming lights. It is not night vision: it is more field and less glare. If you do not notice it, you have 30 days.'],
        ['Can I drive during the day?', 'Yes, although they are intended for night, rain and grey days. The yellow lens reduces contrast and glare.'],
        ['Are they legal for driving?', 'They are sunglasses with a UV400 filter, not a medical device. Follow your local rules and do not use them if you feel they reduce your vision.'],
        ['Do they darken in the sun?', 'No. The lens is fixed yellow. For strong direct sun, use your usual sunglasses.'],
        ['Are they heavy?', 'They are lightweight and designed to sit over your glasses without pressure.'],
        ['How do I clean them?', 'With a microfibre cloth. Avoid cleaning them with your shirt or paper.'],
        ['How long does shipping take?', 'We prepare the order within 24 working hours. Delivery usually takes 5 to 9 working days with tracking.'],
        ['Can I return them?', 'Yes. You have 30 days from delivery. Write to us and we will tell you how to return them.'],
      ];

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: homeFaqs.map(([question, answer]) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: answer,
      },
    })),
  };

  // BreadcrumbList structured data
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: isEs ? 'Inicio' : 'Home',
        item: 'https://noctip.com',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: isEs ? 'Producto' : 'Product',
        item: `https://noctip.com/${locale}/products/vision`,
      },
    ],
  };

  return (
    <NextIntlClientProvider messages={messages} locale={locale}>
      <LocalePreferenceSync />
      <BackendWarmup />
      <CartProvider>
        <AuthProvider>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(storeJsonLd) }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
          />
          <div id="rs-login-static" data-rs-login-static="true" style={{ display: 'none' }} />
          <ErrorBoundary>
            {children}
          </ErrorBoundary>
          <Footer />
          <CartSidebar />
          <AuthModal />
          <CookieConsent />
          <NewsletterPopup />
        </AuthProvider>
      </CartProvider>
    </NextIntlClientProvider>
  );
}
