/**
 * Google Analytics y el píxel de Meta, encendidos solo con permiso del visitante.
 * Antes estaban en layout.tsx y se cargaban siempre. Ahora:
 *  - sin elección o con rechazo: no se pide ningún archivo a Google ni a Meta;
 *  - con permiso: se cargan cuando el navegador está libre (igual que antes, sin frenar la página);
 *  - si el visitante retira el permiso: se apagan y se borran sus cookies.
 */

import { readConsent, type Consent } from './consent';

const GA_ID = 'G-X8N3PJJCF8';
const PIXEL_ID = process.env.NEXT_PUBLIC_FB_PIXEL_ID || '';

type Gtag = (...args: unknown[]) => void;
type Fbq = {
    (...args: unknown[]): void;
    callMethod?: (...args: unknown[]) => void;
    queue: unknown[];
    push: Fbq;
    loaded: boolean;
    version: string;
};
type TrackerWindow = {
    dataLayer?: unknown[];
    gtag?: Gtag;
    fbq?: Fbq;
    _fbq?: Fbq;
    [key: string]: unknown;
};

const tw = () => window as unknown as TrackerWindow;

let gaStarted = false;
let pixelStarted = false;
let pixelRevoked = false;
let pending = false;

function inject(src: string) {
    const s = document.createElement('script');
    s.async = true;
    s.src = src;
    document.head.appendChild(s);
}

/** Espera a que la página termine de cargar y el navegador esté libre. */
function whenIdle(fn: () => void) {
    const run = () => {
        if ('requestIdleCallback' in window) window.requestIdleCallback(fn, { timeout: 4000 });
        else setTimeout(fn, 1200);
    };
    if (document.readyState === 'complete') run();
    else window.addEventListener('load', run, { once: true });
}

/** Borra las cookies cuyo nombre cumple la prueba, en el dominio actual y en sus dominios padre. */
function dropCookies(test: (name: string) => boolean) {
    const host = window.location.hostname;
    const parts = host.split('.');
    const domains = ['', host, `.${host}`];
    for (let i = 1; i < parts.length - 1; i++) domains.push(`.${parts.slice(i).join('.')}`);

    document.cookie.split(';').forEach((pair) => {
        const name = pair.split('=')[0].trim();
        if (!name || !test(name)) return;
        domains.forEach((domain) => {
            document.cookie =
                `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/` + (domain ? `; domain=${domain}` : '');
        });
    });
}

/* ---------- Google Analytics ---------- */

function googleConsent(c: Consent) {
    const ads = c.marketing ? 'granted' : 'denied';
    return {
        analytics_storage: c.analytics ? 'granted' : 'denied',
        ad_storage: ads,
        ad_user_data: ads,
        ad_personalization: ads,
    };
}

function enableGA(c: Consent) {
    const w = tw();
    w[`ga-disable-${GA_ID}`] = false;

    if (gaStarted) {
        w.gtag?.('consent', 'update', googleConsent(c));
        return;
    }
    gaStarted = true;

    const layer = (w.dataLayer = w.dataLayer || []);
    // gtag.js espera el objeto "arguments" tal cual, no un arreglo.
    w.gtag = function gtag() {
        // eslint-disable-next-line prefer-rest-params
        layer.push(arguments);
    };
    w.gtag('consent', 'default', googleConsent(c));
    w.gtag('js', new Date());
    w.gtag('config', GA_ID, { send_page_view: true });
    inject(`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`);
}

function disableGA() {
    const w = tw();
    w[`ga-disable-${GA_ID}`] = true;
    if (gaStarted) w.gtag?.('consent', 'update', { analytics_storage: 'denied' });
    dropCookies((n) => n === '_ga' || n.startsWith('_ga_') || n === '_gid' || n.startsWith('_gat'));
}

/* ---------- Píxel de Meta ---------- */

function enablePixel() {
    if (!PIXEL_ID) return;
    const w = tw();

    if (pixelStarted) {
        if (pixelRevoked) {
            pixelRevoked = false;
            w.fbq?.('consent', 'grant');
        }
        return;
    }
    pixelStarted = true;

    if (!w.fbq) {
        // Mismo arranque que el fragmento oficial de Meta.
        const n: Fbq = function fbq() {
            // eslint-disable-next-line prefer-rest-params
            const args = arguments as unknown as unknown[];
            if (n.callMethod) n.callMethod(...args);
            else n.queue.push(args);
        } as unknown as Fbq;
        n.push = n;
        n.loaded = true;
        n.version = '2.0';
        n.queue = [];
        w.fbq = n;
        if (!w._fbq) w._fbq = n;
        inject('https://connect.facebook.net/en_US/fbevents.js');
    }
    w.fbq('init', PIXEL_ID);
    w.fbq('track', 'PageView');
}

function disablePixel() {
    const w = tw();
    if (pixelStarted && !pixelRevoked) {
        pixelRevoked = true;
        w.fbq?.('consent', 'revoke');
    }
    dropCookies((n) => n === '_fbp' || n === '_fbc' || n.startsWith('_gcl_'));
}

/**
 * Deja los rastreadores de acuerdo con la elección actual.
 * Apagar es inmediato. Encender espera a que el navegador esté libre y vuelve a leer
 * la elección en ese momento, por si el visitante cambió de idea mientras tanto.
 */
export function applyConsent(consent: Consent | null) {
    if (typeof window === 'undefined') return;

    // Lo lee el contador de clics de layout.tsx: sin permiso vigente no manda nada,
    // aunque gtag o fbq sigan definidos de antes.
    tw().__tbConsent = consent ? { analytics: consent.analytics, marketing: consent.marketing } : null;

    // Sin elección no se toca nada: ni se carga ni se borra (si acepta después, sigue su historial).
    if (consent) {
        if (!consent.analytics) disableGA();
        if (!consent.marketing) disablePixel();
    }

    if (!consent || (!consent.analytics && !consent.marketing) || pending) return;
    pending = true;
    whenIdle(() => {
        pending = false;
        const now = readConsent();
        if (!now) return;
        if (now.analytics) enableGA(now);
        if (now.marketing) enablePixel();
    });
}
