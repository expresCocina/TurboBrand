/**
 * Permiso de cookies del visitante.
 * Se guarda en el navegador (localStorage) y se vuelve a pedir a los 6 meses.
 * Mientras no haya una elección guardada, nada de terceros se carga (ver trackers.ts).
 */

export type ConsentChoice = { analytics: boolean; marketing: boolean };
export type Consent = ConsentChoice & { v: 1; ts: number };

const KEY = 'tb-consent';
const MAX_AGE_MS = 1000 * 60 * 60 * 24 * 180;

/** Se emite en la ventana cada vez que el visitante guarda una elección. */
export const CONSENT_EVENT = 'tb:consent';
/** Se emite para volver a abrir el aviso (enlace "Preferencias de cookies" del footer). */
export const OPEN_EVENT = 'tb:cookies-open';

// Respaldo por si el navegador no deja escribir en localStorage (modo privado estricto):
// la elección vale al menos mientras dure la visita.
let memory: string | null = null;

function parse(raw: string | null): Consent | null {
    if (!raw) return null;
    try {
        const c = JSON.parse(raw) as Partial<Consent> | null;
        if (!c || c.v !== 1 || typeof c.ts !== 'number') return null;
        if (Date.now() - c.ts > MAX_AGE_MS) return null;
        return { v: 1, analytics: c.analytics === true, marketing: c.marketing === true, ts: c.ts };
    } catch {
        return null;
    }
}

function readRaw(): string | null {
    if (typeof window === 'undefined') return null;
    try {
        return window.localStorage.getItem(KEY) ?? memory;
    } catch {
        return memory;
    }
}

/** La elección guardada, o null si el visitante todavía no ha decidido (o ya venció). */
export function readConsent(): Consent | null {
    return parse(readRaw());
}

/**
 * Lo mismo que readConsent pero como texto estable, para useSyncExternalStore:
 * '' = sin elección; si no, el JSON de la elección vigente.
 */
export function consentSnapshot(): string {
    const c = readConsent();
    return c ? JSON.stringify(c) : '';
}

export function writeConsent(choice: ConsentChoice): Consent {
    const consent: Consent = {
        v: 1,
        analytics: choice.analytics === true,
        marketing: choice.marketing === true,
        ts: Date.now(),
    };
    const raw = JSON.stringify(consent);
    memory = raw;
    try {
        window.localStorage.setItem(KEY, raw);
    } catch {
        /* sin almacenamiento: queda en memoria */
    }
    window.dispatchEvent(new Event(CONSENT_EVENT));
    return consent;
}

/** ¿El visitante autorizó esta categoría? Falso mientras no haya decidido. */
export function hasConsent(kind: keyof ConsentChoice): boolean {
    return readConsent()?.[kind] === true;
}

/** Avisa a los componentes cuando cambia la elección (también desde otra pestaña). */
export function subscribeConsent(onChange: () => void): () => void {
    window.addEventListener(CONSENT_EVENT, onChange);
    window.addEventListener('storage', onChange);
    return () => {
        window.removeEventListener(CONSENT_EVENT, onChange);
        window.removeEventListener('storage', onChange);
    };
}

export function openCookiePreferences(): void {
    window.dispatchEvent(new Event(OPEN_EVENT));
}
