'use client';

import { useState } from 'react';
import { OBJECIONES } from './data';

/** Laboratorio de conversaciones: la misma objeción, respondida de forma genérica y con el enfoque INC. */
export default function TurbiObjections() {
    const [active, setActive] = useState(0);
    const o = OBJECIONES[active];

    return (
        <div className="tb-lab">
            <div className="tb-lab__tabs" role="tablist" aria-label="Objeción de ejemplo">
                {OBJECIONES.map((k, i) => (
                    <button
                        key={k.label}
                        type="button"
                        role="tab"
                        id={`objecion-tab-${i}`}
                        aria-selected={i === active}
                        aria-controls="objecion-panel"
                        className="tabs__btn"
                        onClick={() => setActive(i)}
                    >
                        {k.label}
                    </button>
                ))}
            </div>
            <div className="tb-lab__panel" id="objecion-panel" role="tabpanel" aria-labelledby={`objecion-tab-${active}`} key={active}>
                <div className="tb-lab__old">
                    <p className="tb-label">RESPUESTA GENÉRICA</p>
                    <p>{o.old}</p>
                </div>
                <div className="tb-lab__new">
                    <p className="tb-label">TURBI / ENFOQUE INC</p>
                    <p>{o.reply}</p>
                    <p className="tb-lab__principle">{o.principle}</p>
                </div>
            </div>
        </div>
    );
}
