/**
 * Presencia internacional — Server Component.
 *
 * El globo con América y un punto en cada país donde Turbo Brand tiene clientes.
 * El dibujo (public/presencia/globo.svg) se generó una sola vez con datos de Natural Earth;
 * las posiciones de los puntos salen de la misma proyección, en porcentaje del cuadro del globo.
 * Para agregar un país: añadirlo aquí y volver a generar el dibujo con ese país resaltado.
 */
import type { CSSProperties } from 'react';
import Image from 'next/image';
import { tr, type Lang } from '@/lib/i18n';
import styles from './Presencia.module.css';

type Country = {
    id: string;
    name: [es: string, en: string];
    /* Nombre corto para la etiqueta sobre el globo. */
    short: [es: string, en: string];
    x: number;
    y: number;
    /* Hacia qué lado del punto va la etiqueta, para que no se pisen entre sí. */
    side: 'left' | 'right';
};

/* De norte a sur. */
const COUNTRIES: Country[] = [
    { id: 'ca', name: ['Canadá', 'Canada'], short: ['Canadá', 'Canada'], x: 37.6, y: 15.76, side: 'right' },
    { id: 'us', name: ['Estados Unidos', 'United States'], short: ['Estados Unidos', 'United States'], x: 37.92, y: 26.81, side: 'right' },
    { id: 'mx', name: ['México', 'Mexico'], short: ['México', 'Mexico'], x: 33.61, y: 40.8, side: 'left' },
    { id: 'do', name: ['República Dominicana', 'Dominican Republic'], short: ['Rep. Dominicana', 'Dominican Rep.'], x: 57.94, y: 43.93, side: 'right' },
    { id: 'pa', name: ['Panamá', 'Panama'], short: ['Panamá', 'Panama'], x: 50, y: 52.93, side: 'left' },
    { id: 'co', name: ['Colombia', 'Colombia'], short: ['Colombia', 'Colombia'], x: 54.89, y: 56.56, side: 'right' },
    { id: 'br', name: ['Brasil', 'Brazil'], short: ['Brasil', 'Brazil'], x: 72.81, y: 67.3, side: 'left' },
];

export default function Presencia({ lang }: { lang: Lang }) {
    const t = tr(lang);
    const i = lang === 'en' ? 1 : 0;

    return (
        <section className={styles.section} id="presencia" aria-labelledby="presencia-titulo">
            <div className={styles.inner}>
                <div className={styles.text}>
                    <p className={styles.label}>{t('Presencia internacional', 'International presence')}</p>
                    <h2 className={styles.title} id="presencia-titulo">
                        {t('Clientes en 7 países.', 'Clients in 7 countries.')}
                    </h2>
                    <p className={styles.lede}>
                        {t(
                            'De Canadá a Brasil. Atendemos a cada marca en su idioma: español, inglés o portugués.',
                            'From Canada to Brazil. We work with each brand in its language: English, Spanish or Portuguese.',
                        )}
                    </p>
                    <ul className={styles.list}>
                        {COUNTRIES.map((c) => <li key={c.id}>{c.name[i]}</li>)}
                    </ul>
                </div>

                <div className={styles.globe}>
                    <Image
                        src="/presencia/globo.svg"
                        alt={t(
                            'Globo con América y los siete países donde Turbo Brand tiene clientes resaltados',
                            'Globe showing the Americas with the seven countries where Turbo Brand has clients highlighted',
                        )}
                        width={600}
                        height={600}
                        unoptimized
                    />
                    {/* Las etiquetas repiten la lista de la izquierda: se ocultan a los lectores de pantalla. */}
                    <ul className={styles.pins} aria-hidden="true">
                        {COUNTRIES.map((c) => (
                            <li
                                key={c.id}
                                className={styles.pin}
                                data-side={c.side}
                                style={{ '--x': `${c.x}%`, '--y': `${c.y}%` } as CSSProperties}
                            >
                                <i />
                                <span>{c.short[i]}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
