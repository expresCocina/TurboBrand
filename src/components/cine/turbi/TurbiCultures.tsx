'use client';

import { useState } from 'react';
import TurbiRelief from '@/components/cine/TurbiRelief';
import { CULTURAS, TURBI_DEMO } from './data';

/** Las cuatro voces de Turbi. Al cambiar de pestaña cambia el personaje 3D, su descripción y cómo saluda. */
export default function TurbiCultures() {
    const [active, setActive] = useState(0);
    const c = CULTURAS[active];

    const onKey = (e: React.KeyboardEvent) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        const next = (active + (e.key === 'ArrowRight' ? 1 : CULTURAS.length - 1)) % CULTURAS.length;
        setActive(next);
        document.getElementById(`cultura-tab-${CULTURAS[next].id}`)?.focus();
    };

    return (
        <div className="tb-cult">
            <div className="tb-cult__tabs" role="tablist" aria-label="Voz de Turbi" onKeyDown={onKey}>
                {CULTURAS.map((k, i) => (
                    <button
                        key={k.id}
                        type="button"
                        role="tab"
                        id={`cultura-tab-${k.id}`}
                        aria-selected={i === active}
                        aria-controls="cultura-panel"
                        tabIndex={i === active ? 0 : -1}
                        className="tb-cult__tab"
                        onClick={() => setActive(i)}
                    >
                        <b>{k.name}</b>
                        <span>{k.short}</span>
                    </button>
                ))}
            </div>

            <div className="tb-cult__panel" id="cultura-panel" role="tabpanel" aria-labelledby={`cultura-tab-${c.id}`}>
                <div className="tb-cult__figure">
                    <TurbiRelief src={c.src} depth={c.depth} alt={c.alt} width={c.width} height={c.height} />
                </div>
                <div className="tb-cult__text" key={c.id}>
                    <p className="tag">{c.location}</p>
                    <h3>Turbi {c.name}</h3>
                    <p className="tb-cult__region">{c.region}</p>
                    <p className="tb-cult__desc">{c.description}</p>
                    <p className="tb-label">ASÍ SALUDA</p>
                    <blockquote>“{c.greeting}”</blockquote>
                    <p className="tb-cult__note">{c.note}</p>
                    <div className="actions">
                        <a className="btn btn--ghost" href={`${TURBI_DEMO}#culturas`} target="_blank" rel="noopener noreferrer">
                            Conversar con Turbi {c.name}
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
