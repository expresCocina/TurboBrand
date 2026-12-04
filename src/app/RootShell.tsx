import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { Outfit } from 'next/font/google';
import './globals.css';
import { LayoutWrapper } from './LayoutWrapper';
import CookieConsent from '@/components/CookieConsent/CookieConsent';
import { LangProvider } from '@/contexts/LangContext';
import { SITE_URL, alternatesFor, tr, type Lang } from '@/lib/i18n';
import { absUrl, defaultOgImage } from '@/lib/seo';

/*
 * Lo que comparten los dos layouts raíz: (es)/layout.tsx y (en)/layout.tsx.
 * Cada uno llama a RootShell con su idioma, así <html lang> y los metadatos salen en el idioma
 * correcto desde el servidor.
 */

const outfit = Outfit({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-outfit',
  preload: true,
});

export function rootMetadata(lang: Lang): Metadata {
  const t = tr(lang);
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: t(
        'Turbo Brand | Agencia de Marketing Digital para América',
        'Turbo Brand | Digital Marketing Agency for the Americas',
      ),
      template: '%s | Turbo Brand'
    },
    description: t(
      'Agencia de Marketing 5.0 impulsada por inteligencia artificial. Pauta digital, SEO, diseño web y growth para marcas de toda América. Atendemos en español, inglés y portugués.',
      'AI-powered Marketing 5.0 agency. Paid media, SEO, web design and growth for brands across the Americas. We work in English, Spanish and Portuguese.',
    ),
    keywords: t(
      ['marketing digital', 'agencia de marketing digital', 'pauta digital', 'SEO', 'diseño web', 'growth marketing', 'agencia digital latinoamérica', 'agencia marketing medellin', 'agente de IA para ventas'],
      ['digital marketing agency', 'marketing agency colombia', 'paid media', 'SEO', 'web design', 'growth marketing', 'nearshore marketing agency', 'AI sales agent'],
    ),
    authors: [{ name: 'Turbo Brand', url: SITE_URL }],
    creator: 'Turbo Brand',
    publisher: 'Turbo Brand',
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    openGraph: {
      title: t(
        'Turbo Brand | Agencia de Marketing Digital para América',
        'Turbo Brand | Digital Marketing Agency for the Americas',
      ),
      description: t(
        'Agencia de marketing 5.0. Escalamos marcas de toda América con Meta Ads, Google Ads, SEO y automatización. Atendemos en español, inglés y portugués.',
        'Marketing 5.0 agency. We scale brands across the Americas with Meta Ads, Google Ads, SEO and automation. We work in English, Spanish and Portuguese.',
      ),
      url: absUrl('/', lang),
      siteName: 'Turbo Brand',
      locale: t('es_CO', 'en_US'),
      type: 'website',
      /* La escena de la portada en JPG de 1200x630 (antes: el logo cuadrado en WebP, que
         WhatsApp recorta y a veces no muestra). */
      images: [defaultOgImage(lang)],
    },
    twitter: {
      card: 'summary_large_image',
      title: t('Turbo Brand | Marketing Digital para América', 'Turbo Brand | Digital Marketing for the Americas'),
      description: t(
        'Agencia de crecimiento digital para marcas de toda América. Descubre el poder del Marketing 5.0.',
        'Digital growth agency for brands across the Americas. Discover the power of Marketing 5.0.',
      ),
      images: ['/og.jpg'],
      creator: '@turbobrandcol',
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
    verification: {
      google: 'google-site-verification-code',
    },
    alternates: alternatesFor('/', lang),
  };
}

export const rootViewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#9E0060',
  colorScheme: 'dark',
};

const jsonLd = (lang: Lang) => ({
  '@context': 'https://schema.org',
  '@type': 'MarketingAgency',
  name: 'Turbo Brand',
  image: `${SITE_URL}/LogoTurboBrand.webp`,
  description: tr(lang)(
    'Agencia de Marketing 5.0 impulsada por inteligencia artificial, con clientes en siete países de América.',
    'AI-powered Marketing 5.0 agency with clients in seven countries across the Americas.',
  ),
  url: absUrl('/', lang),
  /* Países donde hay clientes (los mismos del bloque de presencia) e idiomas de atención. */
  areaServed: ['CA', 'US', 'MX', 'DO', 'PA', 'CO', 'BR'],
  knowsLanguage: ['es', 'en', 'pt'],
  telephone: '+573138537261',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Carrera 43 A # 16 sur 245, piso 3',
    addressLocality: 'Medellín',
    addressRegion: 'Antioquia',
    postalCode: '050022',
    addressCountry: 'CO'
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 6.1969,
    longitude: -75.5739
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday"
    ],
    opens: "08:00",
    closes: "18:00"
  },
  sameAs: [
    'https://www.instagram.com/turbobrandcol',
    'https://www.facebook.com/profile.php?id=61550874818448'
  ],
  priceRange: '$$'
});

export function RootShell({
  lang,
  children,
}: {
  lang: Lang;
  children: React.ReactNode;
}) {
  return (
    <html lang={lang} className={outfit.variable}>
      <head>
        {/*
          next/font/google descarga y auto-hostea la fuente en producción.
          NO necesitamos preconnect a fonts.gstatic.com — sería redundante.
          Tampoco a Google ni a Meta: no se les pide nada hasta que el visitante acepta las cookies.
        */}

        {/* El preload del fondo del hero va en la portada (HomePage), que es la única página que
            lo usa: aquí lo descargaban también Turbi, Apps, Agenda y Políticas sin necesitarlo. */}

        {/* JSON-LD Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(lang)) }}
        />
      </head>
      <body className={outfit.className}>
        <LangProvider lang={lang}>
          {/* Aviso de cookies. Google Analytics y el píxel de Meta ya no se cargan desde aquí:
              los enciende este componente (src/lib/trackers.ts) solo si el visitante acepta,
              y con el navegador libre, igual que antes. Va primero para que con teclado o lector
              de pantalla sea lo primero que se encuentra; en pantalla es una tarjeta fija abajo. */}
          <CookieConsent />

          <LayoutWrapper>
            {children}
          </LayoutWrapper>
        </LangProvider>

        {/* Button tracking — lazyOnload. Solo envía algo con permiso vigente (window.__tbConsent). */}
        <Script
          id="button-tracking"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                function trackButtonClick(button) {
                  var buttonText = button.innerText || button.textContent || button.value || 'Unknown Button';
                  var buttonId = button.id || 'no-id';
                  var buttonHref = button.href || button.getAttribute('href') || '';
                  var allowed = window.__tbConsent || {};
                  if (allowed.analytics && typeof gtag !== 'undefined') {
                    gtag('event', 'button_click', {
                      'event_category': 'Button',
                      'event_label': buttonText,
                      'button_id': buttonId,
                      'button_href': buttonHref
                    });
                  }
                  if (allowed.marketing && typeof fbq !== 'undefined') {
                    fbq('trackCustom', 'ButtonClick', {
                      button_text: buttonText,
                      button_id: buttonId,
                      button_href: buttonHref
                    });
                  }
                }
                document.addEventListener('click', function(e) {
                  var target = e.target;
                  while (target && target !== document) {
                    if (target.tagName === 'BUTTON' || target.tagName === 'A' || target.getAttribute('role') === 'button') {
                      trackButtonClick(target);
                      break;
                    }
                    target = target.parentElement;
                  }
                }, true);
              })();
            `,
          }}
        />
      </body>
    </html>
  );
}
