'use client';

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { X } from 'lucide-react';
import {
    OPEN_EVENT,
    consentSnapshot,
    readConsent,
    subscribeConsent,
    writeConsent,
    type Consent,
    type ConsentChoice,
} from '@/lib/consent';
import { applyConsent } from '@/lib/trackers';
import { useI18n } from '@/contexts/LangContext';
import styles from './CookieConsent.module.css';

// En el servidor (y durante la hidratación) todavía no se sabe qué eligió el visitante.
const serverSnapshot = () => null;

const NOTHING: ConsentChoice = { analytics: false, marketing: false };
const EVERYTHING: ConsentChoice = { analytics: true, marketing: true };

/**
 * Aviso de cookies. Mientras el visitante no acepte, Google Analytics y el píxel de Meta
 * no se cargan. Se vuelve a abrir desde "Preferencias de cookies" en el footer.
 */
export default function CookieConsent() {
    const pathname = usePathname();
    const { t, href } = useI18n();
    const raw = useSyncExternalStore<string | null>(subscribeConsent, consentSnapshot, serverSnapshot);
    const consent = useMemo(() => (raw ? (JSON.parse(raw) as Consent) : null), [raw]);

    const [reopened, setReopened] = useState(false);
    const [panel, setPanel] = useState(false);
    const [draft, setDraft] = useState<ConsentChoice>(NOTHING);
    const cardRef = useRef<HTMLElement>(null);
    const returnFocus = useRef<HTMLElement | null>(null);

    // Los rastreadores siguen la elección guardada (también donde el aviso no se muestra).
    useEffect(() => {
        if (raw === null) return;
        applyConsent(consent);
    }, [raw, consent]);

    // "Preferencias de cookies" del footer: abre el aviso con los interruptores a la vista.
    useEffect(() => {
        const onOpen = () => {
            const saved = readConsent();
            returnFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
            setDraft({ analytics: saved?.analytics === true, marketing: saved?.marketing === true });
            setPanel(true);
            setReopened(true);
        };
        window.addEventListener(OPEN_EVENT, onOpen);
        return () => window.removeEventListener(OPEN_EVENT, onOpen);
    }, []);

    const hiddenRoute = pathname?.startsWith('/admin') || pathname?.startsWith('/login');
    const visible = raw !== null && !hiddenRoute && (raw === '' || reopened);

    const close = useCallback(() => {
        setReopened(false);
        setPanel(false);
        returnFocus.current?.focus();
        returnFocus.current = null;
    }, []);

    const choose = (choice: ConsentChoice) => {
        writeConsent(choice);
        close();
    };

    // Al reabrirlo desde el footer, el foco entra al aviso.
    useEffect(() => {
        if (visible && reopened) cardRef.current?.focus();
    }, [visible, reopened]);

    // Escape: cierra si ya había una elección; si no, solo recoge los interruptores.
    useEffect(() => {
        if (!visible) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key !== 'Escape') return;
            if (consent) close();
            else setPanel(false);
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [visible, consent, close]);

    // En el teléfono el aviso ocupa el borde inferior: el botón de WhatsApp sube para no quedar tapado
    // (lo lee WhatsAppButton.module.css).
    useEffect(() => {
        if (!visible) return;
        const root = document.documentElement;
        const card = cardRef.current;
        root.dataset.cookiesOpen = panel ? 'panel' : 'bar';
        const measure = () => {
            if (card) root.style.setProperty('--cookie-h', `${Math.round(card.getBoundingClientRect().height)}px`);
        };
        measure();
        const observer = card && 'ResizeObserver' in window ? new ResizeObserver(measure) : null;
        if (observer && card) observer.observe(card);
        return () => {
            observer?.disconnect();
            delete root.dataset.cookiesOpen;
            root.style.removeProperty('--cookie-h');
        };
    }, [visible, panel]);

    if (!visible) return null;

    const openPanel = () => {
        setDraft({ analytics: consent?.analytics === true, marketing: consent?.marketing === true });
        setPanel(true);
    };

    return (
        <section
            ref={cardRef}
            className={styles.card}
            data-state={panel ? 'panel' : 'bar'}
            role="dialog"
            aria-modal="false"
            aria-labelledby="cookie-title"
            aria-describedby="cookie-text"
            tabIndex={-1}
        >
            <div className={styles.head}>
                <h2 id="cookie-title" className={styles.title}>Cookies</h2>
                {consent ? (
                    <button type="button" className={styles.close} onClick={close} aria-label={t('Cerrar sin cambiar nada', 'Close without changing anything')}>
                        <X size={18} aria-hidden="true" />
                    </button>
                ) : (
                    !panel && (
                        <button type="button" className={styles.configure} onClick={openPanel} aria-expanded={false}>
                            {t('Configurar', 'Customize')}
                        </button>
                    )
                )}
            </div>

            <p id="cookie-text" className={styles.text}>
                {t(
                    'Con tu permiso usamos cookies de Google Analytics y de Meta para medir las visitas y el resultado de nuestras campañas. Si las rechazas, el sitio funciona igual.',
                    'With your permission, we use Google Analytics and Meta cookies to measure visits and the results of our campaigns. If you decline, the site works the same.',
                )}{' '}
                <Link href={href('/politicas')} className={styles.more}>
                    {t('Políticas y Términos', 'Policies and Terms')}
                </Link>
            </p>

            {panel && (
                <ul className={styles.options}>
                    <li className={styles.option}>
                        <div>
                            <p className={styles.optionName}>{t('Necesarias', 'Necessary')}</p>
                            <p className={styles.optionText}>{t('Recuerdan lo que elijas aquí. No se pueden desactivar.', "They remember what you choose here. They can't be turned off.")}</p>
                        </div>
                        <span className={styles.always}>{t('Siempre activas', 'Always on')}</span>
                    </li>
                    <li className={styles.option}>
                        <div>
                            <p id="cookie-analytics" className={styles.optionName}>{t('Analítica', 'Analytics')}</p>
                            <p id="cookie-analytics-text" className={styles.optionText}>
                                {t('Google Analytics: cuántas personas nos visitan y qué páginas ven.', 'Google Analytics: how many people visit us and which pages they view.')}
                            </p>
                        </div>
                        <button
                            type="button"
                            role="switch"
                            aria-checked={draft.analytics}
                            aria-labelledby="cookie-analytics"
                            aria-describedby="cookie-analytics-text"
                            className={styles.switch}
                            onClick={() => setDraft((d) => ({ ...d, analytics: !d.analytics }))}
                        >
                            <span className={styles.knob} aria-hidden="true" />
                        </button>
                    </li>
                    <li className={styles.option}>
                        <div>
                            <p id="cookie-marketing" className={styles.optionName}>{t('Publicidad', 'Advertising')}</p>
                            <p id="cookie-marketing-text" className={styles.optionText}>
                                {t('Píxel de Meta: qué anuncios de Facebook e Instagram traen visitas y contactos.', 'Meta Pixel: which Facebook and Instagram ads bring visits and leads.')}
                            </p>
                        </div>
                        <button
                            type="button"
                            role="switch"
                            aria-checked={draft.marketing}
                            aria-labelledby="cookie-marketing"
                            aria-describedby="cookie-marketing-text"
                            className={styles.switch}
                            onClick={() => setDraft((d) => ({ ...d, marketing: !d.marketing }))}
                        >
                            <span className={styles.knob} aria-hidden="true" />
                        </button>
                    </li>
                </ul>
            )}

            <div className={styles.actions}>
                {panel && (
                    <button type="button" className={`${styles.btn} ${styles.wide}`} onClick={() => choose(draft)}>
                        {t('Guardar selección', 'Save selection')}
                    </button>
                )}
                <button type="button" className={styles.btn} onClick={() => choose(NOTHING)}>
                    {t('Rechazar', 'Decline')}
                </button>
                <button type="button" className={`${styles.btn} ${styles.accept}`} onClick={() => choose(EVERYTHING)}>
                    {panel ? t('Aceptar todas', 'Accept all') : t('Aceptar', 'Accept')}
                </button>
            </div>
        </section>
    );
}
