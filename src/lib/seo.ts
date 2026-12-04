/**
 * Metadatos de una página (título, descripción, dirección canónica, par de idioma y la tarjeta que
 * se ve al compartir el enlace en WhatsApp, Facebook o X).
 *
 * Next no mezcla `openGraph` ni `twitter` con los del layout: si una página no los declara, hereda
 * los de la portada completos (título y dirección incluidos). Por eso cada página los declara aquí.
 */
import type { Metadata } from 'next';
import { SITE_URL, alternatesFor, localePath, type Lang } from '@/lib/i18n';

/** Dirección completa de una página en un idioma: absUrl('/turbi', 'en') → https://www…/en/turbi. */
export function absUrl(path: string, lang: Lang): string {
    const p = localePath(path, lang);
    return `${SITE_URL}${p === '/' ? '' : p}`;
}

type OgImage = { url: string; width: number; height: number; alt: string };

/** Imagen al compartir cuando la página no tiene una propia: la escena de la portada. */
export function defaultOgImage(lang: Lang): OgImage {
    return {
        url: '/og.jpg',
        width: 1200,
        height: 630,
        alt: lang === 'en'
            ? 'The Turbo Brand character in front of the city at night'
            : 'El personaje de Turbo Brand frente a la ciudad de noche',
    };
}

export function pageMetadata({
    path,
    lang,
    title,
    description,
    shareTitle,
    shareDescription,
    image,
    noindex = false,
}: {
    path: string;
    lang: Lang;
    /** Título de la pestaña, sin la marca (el layout añade "| Turbo Brand"). */
    title: string;
    description: string;
    /** Título de la tarjeta al compartir; si falta, el de la pestaña con la marca. */
    shareTitle?: string;
    shareDescription?: string;
    image?: OgImage;
    noindex?: boolean;
}): Metadata {
    const img = image ?? defaultOgImage(lang);
    const cardTitle = shareTitle ?? `${title} | Turbo Brand`;
    const cardDescription = shareDescription ?? description;
    return {
        title,
        description,
        alternates: alternatesFor(path, lang),
        ...(noindex ? { robots: { index: false, follow: true } } : {}),
        openGraph: {
            title: cardTitle,
            description: cardDescription,
            url: absUrl(path, lang),
            siteName: 'Turbo Brand',
            locale: lang === 'en' ? 'en_US' : 'es_CO',
            type: 'website',
            images: [img],
        },
        twitter: {
            card: 'summary_large_image',
            title: cardTitle,
            description: cardDescription,
            images: [img.url],
            creator: '@turbobrandcol',
        },
    };
}
