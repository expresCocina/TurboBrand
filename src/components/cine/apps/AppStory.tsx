'use client';

import { useEffect, useRef, useState } from 'react';
import { useLang } from '@/contexts/LangContext';
import { useStudio } from './AppStudio';
import { kinds, pasos } from './data';
import { BenefitsScreen, CatalogScreen, LockScreen, OwnerScreen, Phone, Springboard } from './screens';

/**
 * Recorrido de una venta: el celular se queda quieto a un lado y cambia de pantalla
 * según el paso que se está leyendo. Usa el nombre, el sector y el color que eligió el visitante.
 */
export default function AppStory() {
    const { shown, mark, hex, kind } = useStudio();
    const lang = useLang();
    const root = useRef<HTMLDivElement>(null);
    const [active, setActive] = useState(0);

    useEffect(() => {
        const el = root.current;
        if (!el || !('IntersectionObserver' in window)) return;
        const steps = Array.from(el.querySelectorAll<HTMLElement>('[data-step]'));
        // En teléfono el celular va fijo arriba, así que el paso "actual" es el que pasa por la mitad de abajo.
        const narrow = window.matchMedia('(max-width: 900px), (max-aspect-ratio: 1/1)');
        let watcher: IntersectionObserver | null = null;

        const watch = () => {
            watcher?.disconnect();
            watcher = new IntersectionObserver(
                (entries) => {
                    entries.forEach((e) => {
                        if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.step));
                    });
                },
                { rootMargin: narrow.matches ? '-68% 0px -24% 0px' : '-48% 0px -48% 0px' },
            );
            steps.forEach((s) => watcher?.observe(s));
        };

        watch();
        // Solo con el observador en marcha se atenúan los pasos que no se están leyendo.
        el.classList.add('is-live');
        narrow.addEventListener('change', watch);
        return () => {
            narrow.removeEventListener('change', watch);
            watcher?.disconnect();
            el.classList.remove('is-live');
        };
    }, []);

    const screens = [
        <Springboard key="inicio" name={shown} mark={mark} />,
        <CatalogScreen key="compra" name={shown} mark={mark} kind={kind} />,
        <LockScreen key="aviso" name={shown} mark={mark} message={kinds(lang)[kind].push.promo} />,
        <BenefitsScreen key="beneficios" name={shown} mark={mark} kind={kind} />,
        <OwnerScreen key="panel" name={shown} mark={mark} kind={kind} />,
    ];

    return (
        <div className="ap-story" ref={root}>
            <div className="ap-story__stage" aria-hidden="true">
                <Phone hex={hex}>
                    {screens.map((screen, i) => (
                        <div key={i} className={`ap-story__screen${i === active ? ' is-on' : ''}`}>{screen}</div>
                    ))}
                </Phone>
            </div>
            <ol className="ap-steps">
                {pasos(lang).map((p, i) => (
                    <li key={p.n} data-step={i} className={i === active ? 'is-on' : ''}>
                        <span>{p.n}</span>
                        <h3>{p.title}</h3>
                        <p>{p.text}</p>
                    </li>
                ))}
            </ol>
        </div>
    );
}
