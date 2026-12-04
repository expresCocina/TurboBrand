'use client';

import { useState } from 'react';
import { Arrow } from '@/components/cine/icons';
import { PROPUESTA, turbiWa } from './data';

type Key = keyof typeof PROPUESTA;

/** Por dónde empezar: Chatcenter + IA o CRM completo. La cotización siempre es a medida. */
export default function TurbiProposal() {
    const [active, setActive] = useState<Key>('chat');
    const p = PROPUESTA[active];
    const keys = Object.keys(PROPUESTA) as Key[];

    return (
        <div className="tb-prop">
            <div className="tb-prop__tabs" role="tablist" aria-label="Solución para cotizar">
                {keys.map((k) => (
                    <button
                        key={k}
                        type="button"
                        role="tab"
                        id={`propuesta-tab-${k}`}
                        aria-selected={k === active}
                        aria-controls="propuesta-panel"
                        className="tabs__btn"
                        onClick={() => setActive(k)}
                    >
                        {PROPUESTA[k].tab}
                    </button>
                ))}
            </div>
            <div className="tb-prop__card" id="propuesta-panel" role="tabpanel" aria-labelledby={`propuesta-tab-${active}`} key={active}>
                <div>
                    <p className="tag">HECHO PARA TU OPERACIÓN</p>
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                    <p className="tb-prop__quote">Cotización <em>a medida.</em></p>
                    <p className="tb-fine">Sin precios inventados. Sin módulos que no necesitas.</p>
                </div>
                <div>
                    <ul className="tb-checks">
                        {p.items.map((it) => <li key={it}>{it}</li>)}
                    </ul>
                    <div className="actions">
                        <a
                            className="btn btn--solid"
                            href={turbiWa(`Hola, Turbo Brand. Quiero una solución a la medida: ${p.tab}.`)}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Quiero mi solución a la medida <Arrow />
                        </a>
                    </div>
                    <p className="tb-fine">Implementación, usuarios, volumen e integraciones según el alcance contratado.</p>
                </div>
            </div>
        </div>
    );
}
