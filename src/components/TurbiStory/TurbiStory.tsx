/**
 * Recorrido de Turbi en la portada — Server Component.
 *
 * Turbi queda fijo a la derecha mientras la página baja. Cada capítulo tiene su color de fondo
 * y su versión de Turbi; el traje cambia justo donde pasa el borde entre dos colores. El último
 * capítulo deja ver la foto de Medellín de noche y lleva a la página de Turbi.
 *
 * Son tres capítulos a propósito (Original, Paisa y el cierre): con las cuatro voces la portada
 * quedaba demasiado larga. Las demás voces están en /turbi.
 *
 * Todo el efecto es CSS (cada capítulo recorta su propio Turbi fijo): funciona sin JavaScript.
 * TurbiStoryStage solo añade, en escritorio, el relieve que sigue al mouse.
 * En móvil no hay nada fijo: cada capítulo es un bloque con su Turbi arriba y su texto debajo.
 *
 * Textos: los de la landing turbi.turbobrand.co (components/cine/turbi/data).
 */
import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { CULTURAS, TURBI_DEMO } from '@/components/cine/turbi/data';
import TurbiStoryStage from './TurbiStoryStage';
import styles from './TurbiStory.module.css';

/* Color de cada capítulo, elegido para que su Turbi resalte: el gris oscuro del propio sitio para
   el original, verde montaña para el poncho blanco, amarillo Caribe para la marimonda, vinotinto
   para el smoking. */
const TONES: Record<string, { bg: string; fg: string; soft: string }> = {
    original: { bg: '#252525', fg: '#ffffff', soft: 'rgba(255, 255, 255, 0.72)' },
    paisa: { bg: '#1f4d3a', fg: '#f6f2ea', soft: 'rgba(246, 242, 234, 0.76)' },
    costeno: { bg: '#edb23a', fg: '#1c1a1d', soft: 'rgba(28, 26, 29, 0.74)' },
    cachaco: { bg: '#5a1036', fg: '#f6f2ea', soft: 'rgba(246, 242, 234, 0.76)' },
};

/* Las voces que se muestran aquí, en orden. Para cambiar la voz basta con cambiar el id
   (los colores de las cuatro ya están arriba). */
const CHAPTER_IDS = ['original', 'paisa'];
const CHAPTERS = CHAPTER_IDS.flatMap((id) => CULTURAS.filter((c) => c.id === id));

const TOTAL = CHAPTERS.length + 1;
const num = (n: number) => String(n).padStart(2, '0');

/** "Medellín · cercanía que impulsa" → "Cercanía que impulsa." */
function headline(region: string) {
    const last = region.split(' · ').pop() || region;
    return last.charAt(0).toUpperCase() + last.slice(1) + '.';
}

const original = CULTURAS[0];

/* Las versiones en el orden de los capítulos; el cierre vuelve al Turbi original. */
const STATES = [...CHAPTERS, original].map((c) => ({ src: c.src, depth: c.depth }));

export default function TurbiStory() {
    return (
        <section className={styles.story} id="turbi" aria-labelledby="turbi-recorrido">
            <h2 className={styles.srOnly} id="turbi-recorrido">Turbi, el agente de IA de Turbo Brand</h2>

            {CHAPTERS.map((c, i) => {
                const tone = TONES[c.id];
                return (
                    <article
                        key={c.id}
                        className={styles.panel}
                        data-panel
                        style={{ '--panel-bg': tone.bg, '--panel-fg': tone.fg, '--panel-soft': tone.soft } as CSSProperties}
                    >
                        <div className={styles.inner}>
                            <div className={styles.text}>
                                <p className={styles.label}>{num(i + 1)} / Turbi {c.name}</p>
                                <h3 className={styles.title}>{headline(c.region)}</h3>
                                <p className={styles.greeting}>“{c.greeting}”</p>
                                <p className={styles.note}>{c.note}</p>
                            </div>
                        </div>
                        <div className={styles.pin}>
                            <div className={styles.figure}>
                                <Image src={c.src} alt={c.alt} width={c.width} height={c.height} sizes="(max-width: 900px) 62vw, 420px" />
                            </div>
                            {/* En el primer capítulo el contador espera a que el personaje ya haya asomado. */}
                            <div className={i === 0 ? styles.countLate : undefined}>
                                <p className={styles.count} aria-hidden="true">{num(i + 1)} — {num(TOTAL)}</p>
                            </div>
                        </div>
                    </article>
                );
            })}

            {/* Cierre: sin color de fondo, deja ver la foto de Medellín de noche que va detrás. */}
            <article className={`${styles.panel} ${styles.finale}`} data-panel>
                <div className={styles.inner}>
                    <div className={styles.text}>
                        <p className={styles.label}>{num(TOTAL)} / El futuro de tus ventas ya está aquí</p>
                        <h3 className={styles.title}>
                            No es un chatbot. Es un agente IA para <span className={styles.accent}>cerrar ventas.</span>
                        </h3>
                        <p className={styles.lead}>
                            Conoce a <strong>Turbi</strong>. Tu agente comercial 24/7 con enfoque INC y un CRM completo.
                            Menos conversaciones perdidas. Más oportunidades para tu negocio.
                        </p>
                        <p className={styles.facts}>Tecnología propia · Hecho para tu negocio · ADN colombiano</p>
                        <div className={styles.actions}>
                            <Link href="/turbi" className={styles.cta}>Conoce a Turbi</Link>
                            <a href={TURBI_DEMO} target="_blank" rel="noopener noreferrer" className={styles.ghost}>
                                Ver demo interactiva
                            </a>
                        </div>
                    </div>
                </div>
                <div className={styles.pin}>
                    <div className={styles.figure}>
                        <Image src={original.src} alt="" width={original.width} height={original.height} sizes="(max-width: 900px) 62vw, 420px" />
                    </div>
                    <p className={styles.count} aria-hidden="true">{num(TOTAL)} — {num(TOTAL)}</p>
                </div>
            </article>

            <TurbiStoryStage states={STATES} />
        </section>
    );
}
