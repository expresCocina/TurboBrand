/**
 * Turbi en la portada — Server Component.
 * Presenta el nuevo servicio (CRM + agente de IA) con los textos de su landing y lleva a /turbi.
 * El personaje va en relieve y gira con el mouse (TurbiRelief es la única parte cliente).
 */
import Link from 'next/link';
import TurbiRelief from '@/components/cine/TurbiRelief';
import { TURBI_DEMO } from '@/components/cine/turbi/data';
import styles from './TurbiHome.module.css';

export default function TurbiHome() {
    return (
        <section className={styles.section} id="turbi" aria-labelledby="turbi-titulo">
            <div className="container">
                <div className={styles.panel}>
                    <div className={styles.text}>
                        <p className={styles.eyebrow}>El futuro de tus ventas ya está aquí</p>
                        <h2 className={styles.title} id="turbi-titulo">
                            No es un chatbot. Es un agente IA para <span className={styles.highlight}>cerrar ventas.</span>
                        </h2>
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

                    <div className={styles.figure}>
                        <TurbiRelief
                            src="/turbi/turbi-original.webp"
                            depth="/turbi/turbi-original-depth.webp?v=2"
                            alt="Turbi, el agente de IA de Turbo Brand: un robot con capucha magenta que saluda"
                            width={1000}
                            height={1333}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
