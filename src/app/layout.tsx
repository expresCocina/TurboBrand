import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { Outfit } from 'next/font/google';
import './globals.css';
import { LayoutWrapper } from './LayoutWrapper';
import CookieConsent from '@/components/CookieConsent/CookieConsent';

const outfit = Outfit({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-outfit',
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL('https://turbobrandcol.com'),
  title: {
    default: 'Turbo Brand | Agencia de Marketing Digital en Medellín, Colombia',
    template: '%s | Turbo Brand'
  },
  description: 'Agencia de Marketing 5.0 en Medellín. Especialistas en Pauta Digital, SEO, Diseño Web y Growth Hacking. Escalamos marcas con Inteligencia Artificial.',
  keywords: ['marketing digital', 'agencia marketing medellin', 'pauta digital', 'SEO', 'diseño web', 'growth marketing', 'agencia digital colombia', 'publicidad online'],
  authors: [{ name: 'Turbo Brand', url: 'https://turbobrandcol.com' }],
  creator: 'Turbo Brand',
  publisher: 'Turbo Brand',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: 'Turbo Brand | Agencia de Marketing Digital en Medellín',
    description: 'Agencia de marketing 5.0 en Medellín. Escalamos marcas con Meta Ads, Google Ads, SEO local y automatización. Resultados reales desde el primer mes.',
    url: 'https://turbobrandcol.com',
    siteName: 'Turbo Brand',
    locale: 'es_CO',
    type: 'website',
    images: [
      {
        url: '/LogoTurboBrand.webp',
        width: 1200,
        height: 630,
        alt: 'Turbo Brand Agencia Digital'
      }
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Turbo Brand | Marketing Digital Medellín',
    description: 'Agencia líder en crecimiento digital en Medellín. Descubre el poder del Marketing 5.0.',
    images: ['/LogoTurboBrand.webp'],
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
  alternates: {
    canonical: '/',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#9E0060',
  colorScheme: 'dark',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'MarketingAgency',
  name: 'Turbo Brand',
  image: 'https://turbobrandcol.com/LogoTurboBrand.webp',
  description: 'Agencia de Marketing 5.0 impulsada por inteligencia artificial en Medellín.',
  url: 'https://turbobrandcol.com',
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
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={outfit.variable}>
      <head>
        {/*
          next/font/google descarga y auto-hostea la fuente en producción.
          NO necesitamos preconnect a fonts.gstatic.com — sería redundante.
          Tampoco a Google ni a Meta: no se les pide nada hasta que el visitante acepta las cookies.
        */}

        {/* Preload del fondo del hero (primera toma de la película): versión grande en escritorio,
            versión liviana en móvil. Mismas condiciones que usa film.css. Antes: /fondohero.webp. */}
        <link
          rel="preload"
          as="image"
          href="/cine/s1.webp"
          type="image/webp"
          media="(min-width: 901px) and (min-aspect-ratio: 1/1)"
        />
        <link
          rel="preload"
          as="image"
          href="/cine/s1-m.webp"
          type="image/webp"
          media="(max-width: 900px), (max-aspect-ratio: 1/1)"
        />

        {/* JSON-LD Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={outfit.className}>
        {/* Aviso de cookies. Google Analytics y el píxel de Meta ya no se cargan desde aquí:
            los enciende este componente (src/lib/trackers.ts) solo si el visitante acepta,
            y con el navegador libre, igual que antes. Va primero para que con teclado o lector
            de pantalla sea lo primero que se encuentra; en pantalla es una tarjeta fija abajo. */}
        <CookieConsent />

        <LayoutWrapper>
          {children}
        </LayoutWrapper>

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
