/**
 * Dos idiomas: español (por defecto, sin prefijo en la dirección) e inglés (todo bajo /en).
 *
 * Las páginas en español viven en src/app/(es) y las de inglés en src/app/(en)/en. Cada grupo tiene
 * su propio layout raíz, así <html lang> sale correcto desde el servidor.
 *
 * Cómo se traduce un texto:
 *   - Componente de servidor: recibe `lang` y hace `const t = tr(lang)`; luego `t('Hola', 'Hello')`.
 *   - Componente de cliente: `const { t, href, lang } = useI18n()` (src/contexts/LangContext).
 * El español queda escrito en su sitio, tal cual estaba; el inglés va al lado.
 */
export type Lang = 'es' | 'en';

export const LANGS: Lang[] = ['es', 'en'];
export const DEFAULT_LANG: Lang = 'es';
/* Con www: turbobrandcol.com redirige a www.turbobrandcol.com, y las direcciones canónicas y de
   idioma (hreflang) deben apuntar a la dirección final, no a una que redirige. */
export const SITE_URL = 'https://www.turbobrandcol.com';

/** t(es, en): devuelve el texto (o el dato, o el JSX) del idioma pedido. */
export const tr = (lang: Lang) => <T,>(es: T, en: T): T => (lang === 'en' ? en : es);
export type T = ReturnType<typeof tr>;

/** Rutas públicas que existen en los dos idiomas (sin prefijo). */
const TRANSLATED = ['/', '/turbi', '/apps', '/agenda', '/agenda/confirmada', '/politicas'];

/** Idioma de una dirección: '/en' y '/en/...' son inglés; lo demás, español. */
export function langFromPath(pathname: string | null | undefined): Lang {
    return pathname === '/en' || !!pathname?.startsWith('/en/') ? 'en' : 'es';
}

/** Quita el prefijo de idioma: '/en/turbi' → '/turbi', '/en' → '/'. */
export function stripLang(pathname: string | null | undefined): string {
    if (!pathname || pathname === '/en') return '/';
    return pathname.startsWith('/en/') ? pathname.slice(3) : pathname;
}

/**
 * Enlace interno en el idioma pedido: localePath('/turbi', 'en') → '/en/turbi';
 * localePath('/#contacto', 'en') → '/en#contacto'. Enlaces externos, anclas sueltas ('#x'),
 * correos y rutas internas sin traducción (admin, login) se devuelven igual, lo mismo que una
 * ruta que ya trae el prefijo ('/en/turbi'). Es solo para páginas: no pasar por aquí archivos
 * de public/ (imágenes, etc.).
 */
export function localePath(path: string, lang: Lang): string {
    if (lang === 'es' || !path.startsWith('/') || path.startsWith('//')) return path;
    if (/^\/(admin|login|api|privacidad|en)(?=[/?#]|$)/.test(path)) return path;
    if (path === '/') return '/en';
    if (path.startsWith('/#') || path.startsWith('/?')) return `/en${path.slice(1)}`;
    return `/en${path}`;
}

/** ¿Esta dirección (con o sin '/en') es una página que existe en los dos idiomas? */
export function isTranslatedPath(pathname: string | null | undefined): boolean {
    return TRANSLATED.includes(stripLang(pathname).replace(/\/$/, '') || '/');
}

/** La misma página en el otro idioma; si esa página no está traducida, su portada. */
export function switchLangPath(pathname: string | null | undefined, to: Lang): string {
    return localePath(isTranslatedPath(pathname) ? stripLang(pathname) : '/', to);
}

/** `alternates` para los metadatos de una página: dirección canónica y su par en el otro idioma. */
export function alternatesFor(path: string, lang: Lang) {
    return {
        canonical: localePath(path, lang),
        languages: {
            es: localePath(path, 'es'),
            en: localePath(path, 'en'),
            'x-default': localePath(path, 'es'),
        },
    };
}
