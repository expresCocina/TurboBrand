import type { CSSProperties } from 'react';
import { preload } from 'react-dom';
import dynamic from 'next/dynamic';
import Hero from '@/components/Hero/Hero';
import SectionWrapper from '@/components/SectionWrapper/SectionWrapper';
import TurbiStory from '@/components/TurbiStory/TurbiStory';
import Presencia from '@/components/Presencia/Presencia';
import CineRuntime from '@/components/cine/CineRuntime';
import type { Lang } from '@/lib/i18n';
import '@/components/cine/film.css';
import '@/components/cine/site-film.css';

/*
 * La portada, en el idioma que pida la página: (es)/page.tsx o (en)/en/page.tsx.
 *
 * Hero: Server Component — el h1 (LCP móvil) está en el HTML inicial.
 *
 * Below-the-fold: dynamic import con placeholders de altura fija
 * para evitar CLS cuando los componentes se montan en cliente.
 */
const Nosotros = dynamic(() => import('@/components/Nosotros/Nosotros'), {
    loading: () => <div style={{ minHeight: '500px' }} aria-hidden="true" />,
});
const Certifications = dynamic(() => import('@/components/Certifications/Certifications'), {
    loading: () => <div style={{ minHeight: '300px' }} aria-hidden="true" />,
});
const Servicios = dynamic(() => import('@/components/Servicios/Servicios'), {
    loading: () => <div style={{ minHeight: '500px' }} aria-hidden="true" />,
});
const Clientes = dynamic(() => import('@/components/Clientes/Clientes'), {
    loading: () => <div style={{ minHeight: '400px' }} aria-hidden="true" />,
});
const TuLocalDigital = dynamic(() => import('@/components/TuLocalDigital/TuLocalDigital'), {
    loading: () => <div style={{ minHeight: '600px' }} aria-hidden="true" />,
});
const ContactoForm = dynamic(() => import('@/components/ContactoForm/ContactoForm'), {
    loading: () => <div style={{ minHeight: '500px' }} aria-hidden="true" />,
});

/*
 * Fondo: una foto por bloque de la portada, en el mismo orden que los <div data-scene> de abajo.
 * Cada foto trae su mapa de profundidad (el personaje y la ciudad se mueven a distinta velocidad
 * con el mouse y el scroll) y su sombra de lectura: "hero" deja limpio el lado derecho, donde va
 * el personaje; "veil" es un velo parejo para el contenido a todo el ancho.
 * "delay" retrasa el cambio de foto (en alturas de pantalla): el recorrido de Turbi empieza con
 * capítulos de color opaco, así que su foto entra cuando ya tapan toda la pantalla.
 */
const SHOTS = [
    { file: 's1', pos: '74 50', kind: 'std', scrim: 'hero', delay: 0 },        // Hero
    { file: 'turbi-bg', pos: '40 62', kind: 'std', scrim: 'hero', delay: 1 },  // Recorrido de Turbi (se ve en su cierre)
    { file: 's2', pos: '76 40', kind: 'std', scrim: 'veil', delay: 0 },        // Quiénes somos + certificaciones
    { file: 's3', pos: '80 45', kind: 'std', scrim: 'veil', delay: 0 },        // Servicios
    { file: 's4', pos: '76 55', kind: 'std', scrim: 'veil', delay: 0 },        // Casos de éxito
    { file: 's5', pos: '88 55', kind: 'std', scrim: 'veil', delay: 0 },        // Tu Local Digital
    { file: 's6', pos: '50 0', kind: 'center', scrim: 'veil', delay: 0 },      // Contacto
];

export default function HomePage({ lang }: { lang: Lang }) {
    /* Preload del fondo del hero (primera toma de la película): versión grande en escritorio,
       versión liviana en móvil, con las mismas condiciones que usa film.css. React pone la etiqueta
       en el <head>. Va aquí y no en el layout porque solo la portada usa esta foto. */
    preload('/cine/s1.webp', { as: 'image', type: 'image/webp', media: '(min-width: 901px) and (min-aspect-ratio: 1/1)' });
    preload('/cine/s1-m.webp', { as: 'image', type: 'image/webp', media: '(max-width: 900px), (max-aspect-ratio: 1/1)' });

    return (
        <main className="rs-cine">
            <div className="film" aria-hidden="true">
                {SHOTS.map((s, i) => (
                    <div
                        key={s.file}
                        className={`shot${i === 0 ? ' shot--1' : ''}${s.kind === 'center' ? ' shot--center' : ''}`}
                        data-src={`/cine/${s.file}.webp`}
                        data-src-m={`/cine/${s.file}-m.webp`}
                        data-depth={`/cine/${s.file}-depth.webp`}
                        data-kind={s.kind}
                        data-scrim={s.scrim}
                        data-delay={s.delay}
                        data-pos={s.pos}
                        style={{ '--pos': s.pos.replace(' ', '% ') + '%' } as CSSProperties}
                    />
                ))}
                <canvas className="film__gl" />
                <div className="scrim scrim--hero" />
                <div className="scrim scrim--veil" />
                <div className="film__grain" />
                <div className="film__vignette" />
            </div>

            <div className="rs-cine__content">
                {/* Hero: Server Component — h1 en HTML inicial → LCP rápido en móvil */}
                <div data-scene>
                    <Hero lang={lang} />
                </div>

                {/* Recorrido de Turbi: el personaje queda fijo y cambia de traje capítulo a capítulo. */}
                <div data-scene>
                    <TurbiStory lang={lang} />
                </div>

                <div data-scene>
                    {/* Presencia internacional: el globo con los países donde hay clientes. */}
                    <Presencia lang={lang} />

                    <SectionWrapper id="nosotros">
                        <Nosotros />
                    </SectionWrapper>

                    <Certifications />
                </div>

                <div data-scene>
                    <SectionWrapper id="servicios">
                        <Servicios />
                    </SectionWrapper>
                </div>

                <div data-scene>
                    <Clientes />
                </div>

                <div data-scene>
                    <TuLocalDigital />
                </div>

                <div data-scene>
                    <SectionWrapper id="contacto">
                        <ContactoForm />
                    </SectionWrapper>
                </div>
            </div>

            <CineRuntime />
        </main>
    );
}
