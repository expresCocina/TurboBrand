'use client';

import { useState } from 'react';
import { Arrow } from '@/components/cine/icons';
import { useI18n } from '@/contexts/LangContext';
import { turbiContent, turbiWa, type TurbiContent } from './data';

type Key = keyof TurbiContent['propuesta'];

/** Por dónde empezar: Chatcenter + IA o CRM completo. La cotización siempre es a medida. */
export default function TurbiProposal() {
    const { t, lang } = useI18n();
    const PROPUESTA = turbiContent(lang).propuesta;
    const [active, setActive] = useState<Key>('chat');
    const p = PROPUESTA[active];
    const keys = Object.keys(PROPUESTA) as Key[];

    return (
        <div className="tb-prop">
            <div className="tb-prop__tabs" role="tablist" aria-label={t('Solución para cotizar', 'Solution to quote')}>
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
                    <p className="tag">{t('HECHO PARA TU OPERACIÓN', 'BUILT FOR YOUR OPERATION')}</p>
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                    <p className="tb-prop__quote">{t(<>Cotización <em>a medida.</em></>, <>A quote <em>made to fit.</em></>)}</p>
                    <p className="tb-fine">{t('Sin precios inventados. Sin módulos que no necesitas.', 'No made-up prices. No modules you do not need.')}</p>
                </div>
                <div>
                    <ul className="tb-checks">
                        {p.items.map((it) => <li key={it}>{it}</li>)}
                    </ul>
                    <div className="actions">
                        <a
                            className="btn btn--solid"
                            href={turbiWa(t(
                                `Hola, Turbo Brand. Quiero una solución a la medida: ${p.tab}.`,
                                `Hello, Turbo Brand. I would like a tailored solution: ${p.tab}.`,
                            ))}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {t('Quiero mi solución a la medida', 'I want my tailored solution')} <Arrow />
                        </a>
                    </div>
                    <p className="tb-fine">{t(
                        'Implementación, usuarios, volumen e integraciones según el alcance contratado.',
                        'Implementation, users, volume and integrations according to the contracted scope.',
                    )}</p>
                </div>
            </div>
        </div>
    );
}
