/**
 * Recorrido de Turbi en la portada — Server Component.
 *
 * Turbi queda fijo a la derecha mientras la página baja y el fondo cambia de capítulo.
 * El último capítulo deja ver la foto de Medellín de noche y lleva a la página de Turbi.
 *
 * Son dos capítulos a propósito ("Hablamos tu idioma" y el cierre): la portada no debe alargarse.
 * Las voces regionales (paisa, costeño, bogotano) ya no van en el sitio: se veían demasiado
 * locales para un sitio que atiende a toda América; se tratan en la reunión con cada cliente.
 *
 * Todo el efecto es CSS (cada capítulo recorta su propio Turbi fijo): funciona sin JavaScript.
 * TurbiStoryStage solo añade, en escritorio, el relieve que sigue al mouse.
 * En móvil no hay nada fijo: cada capítulo es un bloque con su Turbi arriba y su texto debajo.
 */
import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { CULTURAS, TURBI_DEMO } from '@/components/cine/turbi/data';
import { localePath, tr, type Lang } from '@/lib/i18n';
import TurbiStoryStage from './TurbiStoryStage';
import styles from './TurbiStory.module.css';

/* La imagen es la del Turbi original (components/cine/turbi/data). */
const ORIGINAL = (() => {
    const c = CULTURAS[0];
    return { src: c.src, depth: c.depth, width: c.width, height: c.height };
})();

type Chapter = {
    id: string;
    figure: typeof ORIGINAL;
    /* Color del capítulo. */
    tone: { bg: string; fg: string; soft: string };
    label: string;
    title: string;
    quotes: { lang: string; text: string }[];
    note: string;
    alt: string;
};

/* El mismo saludo en los tres idiomas en que atiende Turbo Brand. Primero va el de la página. */
const HELLO = {
    es: { lang: 'es', text: '¡Hola! Soy Turbi. Cuéntame qué necesita tu negocio.' },
    en: { lang: 'en', text: 'Hi! I’m Turbi. Tell me what your business needs.' },
    pt: { lang: 'pt', text: 'Olá! Sou o Turbi. Me conte do que o seu negócio precisa.' },
};

function chapters(lang: Lang): Chapter[] {
    const t = tr(lang);
    return [
        {
            id: 'idioma',
            figure: ORIGINAL,
            tone: { bg: '#252525', fg: '#ffffff', soft: 'rgba(255, 255, 255, 0.72)' },   // el gris del sitio
            label: 'Español · English · Português',
            title: t('Hablamos tu idioma.', 'We speak your language.'),
            quotes: t([HELLO.es, HELLO.en, HELLO.pt], [HELLO.en, HELLO.es, HELLO.pt]),
            note: t(
                'Atendemos a tu marca y a tus clientes en su idioma, en toda América.',
                'We work with your brand and your customers in their language, across the Americas.',
            ),
            alt: t(
                'Turbi con hoodie magenta de Turbo Brand, ojos verdes, audífonos y tablet holográfica',
                'Turbi in a magenta Turbo Brand hoodie, with green eyes, a headset and a holographic tablet',
            ),
        },
    ];
}

const num = (n: number) => String(n).padStart(2, '0');

export default function TurbiStory({ lang }: { lang: Lang }) {
    const t = tr(lang);
    const list = chapters(lang);
    const total = list.length + 1;
    /* Las versiones en el orden de los capítulos; el cierre vuelve al Turbi original. */
    const states = [...list.map((c) => c.figure), ORIGINAL].map((f) => ({ src: f.src, depth: f.depth }));

    return (
        <section className={styles.story} id="turbi" aria-labelledby="turbi-recorrido">
            <h2 className={styles.srOnly} id="turbi-recorrido">
                {t('Turbi, el agente de IA de Turbo Brand', 'Turbi, Turbo Brand’s AI agent')}
            </h2>

            {list.map((c, i) => (
                <article
                    key={c.id}
                    className={styles.panel}
                    data-panel
                    style={{ '--panel-bg': c.tone.bg, '--panel-fg': c.tone.fg, '--panel-soft': c.tone.soft } as CSSProperties}
                >
                    <div className={styles.inner}>
                        <div className={styles.text}>
                            <p className={styles.label}>{num(i + 1)} / {c.label}</p>
                            <h3 className={styles.title}>{c.title}</h3>
                            {c.quotes.map((q) => (
                                <p key={q.lang} className={styles.greeting} lang={q.lang}>“{q.text}”</p>
                            ))}
                            <p className={styles.note}>{c.note}</p>
                        </div>
                    </div>
                    <div className={styles.pin}>
                        <div className={styles.figure}>
                            <Image src={c.figure.src} alt={c.alt} width={c.figure.width} height={c.figure.height} sizes="(max-width: 900px) 62vw, 420px" />
                        </div>
                        {/* En el primer capítulo el contador espera a que el personaje ya haya asomado. */}
                        <div className={i === 0 ? styles.countLate : undefined}>
                            <p className={styles.count} aria-hidden="true">{num(i + 1)} — {num(total)}</p>
                        </div>
                    </div>
                </article>
            ))}

            {/* Cierre: sin color de fondo, deja ver la foto de Medellín de noche que va detrás. */}
            <article className={`${styles.panel} ${styles.finale}`} data-panel>
                <div className={styles.inner}>
                    <div className={styles.text}>
                        <p className={styles.label}>
                            {num(total)} / {t('El futuro de tus ventas ya está aquí', 'The future of your sales is here')}
                        </p>
                        <h3 className={styles.title}>
                            {t(
                                <>No es un chatbot. Es un agente IA para <span className={styles.accent}>cerrar ventas.</span></>,
                                <>It’s not a chatbot. It’s an AI agent built to <span className={styles.accent}>close sales.</span></>,
                            )}
                        </h3>
                        <p className={styles.lead}>
                            {t(
                                <>
                                    Conoce a <strong>Turbi</strong>. Tu agente comercial 24/7 con enfoque INC y un CRM completo.
                                    Menos conversaciones perdidas. Más oportunidades para tu negocio.
                                </>,
                                <>
                                    Meet <strong>Turbi</strong>. Your 24/7 sales agent with the INC approach and a full CRM.
                                    Fewer lost conversations. More opportunities for your business.
                                </>,
                            )}
                        </p>
                        <p className={styles.facts}>
                            {t(
                                'Tecnología propia · Hecho para tu negocio · Español, inglés y portugués',
                                'Proprietary technology · Built for your business · English, Spanish and Portuguese',
                            )}
                        </p>
                        <div className={styles.actions}>
                            <Link href={localePath('/turbi', lang)} className={styles.cta}>{t('Conoce a Turbi', 'Meet Turbi')}</Link>
                            <a href={TURBI_DEMO} target="_blank" rel="noopener noreferrer" className={styles.ghost}>
                                {t('Ver demo interactiva', 'Try the interactive demo')}
                            </a>
                        </div>
                    </div>
                </div>
                <div className={styles.pin}>
                    <div className={styles.figure}>
                        <Image src={ORIGINAL.src} alt="" width={ORIGINAL.width} height={ORIGINAL.height} sizes="(max-width: 900px) 62vw, 420px" />
                    </div>
                    <p className={styles.count} aria-hidden="true">{num(total)} — {num(total)}</p>
                </div>
            </article>

            <TurbiStoryStage states={states} />
        </section>
    );
}
