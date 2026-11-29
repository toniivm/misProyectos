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
    title: isEs
      ? 'Gafas con Lentes Laterales para Conducir de Noche | Nítida Visión'
      : 'Glasses with Side Lenses for Night Driving | Nítida Visión',
    description: isEs
      ? 'Gafas con lentes laterales que amplían tu campo de visión y filtro amarillo UV400 que reduce el deslumbramiento. Se ponen encima de tus gafas graduadas. Envío gratis, 30 días de prueba y 2 años de garantía.'
      : 'Glasses with side lenses that widen your field of view and a yellow UV400 filter that reduces glare. They fit over your prescription glasses. Free shipping, 30-day trial and 2-year warranty.',
    keywords: isEs
      ? 'gafas para conducir de noche, gafas antideslumbrantes, lentes laterales, visión periférica, gafas sobre gafas, UV400, nitida'
      : 'night driving glasses, anti glare glasses, side lenses, peripheral vision, fit over glasses, UV400, nitida',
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
        ? 'Nítida Visión™ — Ve lo que pasa a los lados'
        : 'Nítida Visión™ — See what happens to the sides',
      description: isEs
        ? 'Gafas con lentes laterales y filtro amarillo UV400. Se ponen encima de tus gafas. Envío gratis, 30 días de prueba y 2 años de garantía.'
        : 'Glasses with side lenses and a yellow UV400 filter. They fit over your glasses. Free shipping, 30-day trial and 2-year warranty.',
      url: 'https://noctip.com',
      siteName: 'Nítida',
      type: 'website',
      locale: isEs ? 'es_ES' : 'en_US',
      images: [
        {
          url: 'https://noctip.com/images/vision/og-vision.jpg',
          width: 1200,
          height: 630,
          alt: isEs ? 'Nítida Visión — Ve lo que pasa a los lados' : 'Nítida Visión — See what happens to the sides',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: isEs
        ? 'Nítida Visión™ — Ve lo que pasa a los lados'
        : 'Nítida Visión™ — See what happens to the sides',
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
    name: 'Nítida',
    url: 'https://noctip.com',
    logo: 'https://noctip.com/favicon.svg',
    description: isEs
      ? 'Nítida diseña gafas con lentes laterales que amplían el campo de visión y filtran el deslumbramiento. Se ponen encima de tus gafas, con 30 días de prueba y 2 años de garantía.'
      : 'Nítida designs glasses with side lenses that widen your field of view and cut glare. They fit over your glasses, with a 30-day trial and a 2-year warranty.',
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      availableLanguage: ['Spanish', 'English'],
    },
  };

  // Website structured data with search
  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Nítida',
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
    name: 'Nítida',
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

  // FAQ structured data for rich snippets
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: isEs ? [
      {
        '@type': 'Question',
        name: '¿Valen si llevo gafas graduadas?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Sí. Están diseñadas para ponerse por encima de tus gafas. No sustituyen a tus gafas ni a tu graduación.',
        },
      },
      {
        '@type': 'Question',
        name: '¿Qué hacen las lentes laterales?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Amplían la visión periférica: te dejan ver más a los lados sin girar la cabeza.',
        },
      },
      {
        '@type': 'Question',
        name: '¿Son legales para conducir?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Son gafas de sol con filtro UV400, no un dispositivo médico. Respeta la normativa de tu país y no las uses si notas que reducen tu visión.',
        },
      },
      {
        '@type': 'Question',
        name: '¿Qué garantía tienen?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: '2 años de garantía y 30 días para probarlas. Si no notas la diferencia, las recogemos y te devolvemos el importe.',
        },
      },
    ] : [
      {
        '@type': 'Question',
        name: 'Do they work with prescription glasses?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. They are designed to fit over your glasses. They do not replace your glasses or your prescription.',
        },
      },
      {
        '@type': 'Question',
        name: 'What do the side lenses do?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'They widen peripheral vision: you see more to the sides without turning your head.',
        },
      },
      {
        '@type': 'Question',
        name: 'Are they legal for driving?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'They are sunglasses with a UV400 filter, not a medical device. Follow your local rules and do not use them if you feel they reduce your vision.',
        },
      },
      {
        '@type': 'Question',
        name: 'What warranty do they have?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: '2-year warranty and 30 days to try them. If you do not notice a difference, we collect them and refund the price.',
        },
      },
    ],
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
