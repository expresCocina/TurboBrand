'use client';

import { useState } from 'react';
import TurbiRelief from '@/components/cine/TurbiRelief';
import { useI18n } from '@/contexts/LangContext';
import { CULTURAS, TURBI_DEMO } from './data';

/**
 * Los tres idiomas en que atiende Turbi. Al cambiar de pestaña cambia el saludo; el personaje es
 * siempre el Turbi original. Reemplaza a las voces regionales (paisa, costeño, bogotano), que ya
 * no van en el sitio: se tratan en la reunión con cada cliente. Usa los mismos estilos (.tb-cult).
 */
type Voice = {
    id: 'es' | 'en' | 'pt';
    /* Nombre del idioma, escrito en ese idioma. */
    native: string;
    name: [es: string, en: string];
    where: [es: string, en: string];
    desc: [es: string, en: string];
    greeting: string;
};

const VOICES: Record<Voice['id'], Voice> = {
    es: {
        id: 'es', native: 'Español',
        name: ['español', 'Spanish'],
        where: ['América Latina', 'Latin America'],
        desc: [
            'Atiende, califica y acompaña a tus prospectos en español, con un tono claro y profesional que se configura para tu marca.',
            'It engages, qualifies and guides your prospects in Spanish, in a clear, professional tone configured for your brand.',
        ],
        greeting: '¡Hola! Soy Turbi, tu nuevo aliado comercial. Cuéntame qué quieres lograr con tu negocio y le ponemos el turbo.',
    },
    en: {
        id: 'en', native: 'English',
        name: ['inglés', 'English'],
        where: ['Estados Unidos y Canadá', 'United States and Canada'],
        desc: [
            'Responde en inglés a tus clientes de Estados Unidos y Canadá, con el mismo conocimiento de tu negocio y las mismas reglas de atención.',
            'It answers your customers in the United States and Canada in English, with the same knowledge of your business and the same response rules.',
        ],
        greeting: 'Hi! I’m Turbi, your new sales ally. Tell me what you want to achieve with your business and we’ll turbocharge it.',
    },
    pt: {
        id: 'pt', native: 'Português',
        name: ['portugués', 'Portuguese'],
        where: ['Brasil', 'Brazil'],
        desc: [
            'Conversa en portugués con tus clientes de Brasil, con el mismo conocimiento de tu negocio y las mismas reglas de atención.',
            'It talks with your customers in Brazil in Portuguese, with the same knowledge of your business and the same response rules.',
        ],
        greeting: 'Olá! Sou o Turbi, seu novo aliado comercial. Me conte o que você quer alcançar com o seu negócio e vamos acelerar juntos.',
    },
};

const figure = CULTURAS[0];

export default function TurbiLanguages() {
    const { t, lang } = useI18n();
    const i = lang === 'en' ? 1 : 0;
    /* Primero el idioma de la página. */
    const voices = lang === 'en' ? [VOICES.en, VOICES.es, VOICES.pt] : [VOICES.es, VOICES.en, VOICES.pt];
    const [active, setActive] = useState(0);
    const v = voices[active];

    const onKey = (e: React.KeyboardEvent) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        const next = (active + (e.key === 'ArrowRight' ? 1 : voices.length - 1)) % voices.length;
        setActive(next);
        document.getElementById(`idioma-tab-${voices[next].id}`)?.focus();
    };

    return (
        <div className="tb-cult">
            <div className="tb-cult__tabs" role="tablist" aria-label={t('Idioma de Turbi', 'Turbi’s language')} onKeyDown={onKey}>
                {voices.map((k, n) => (
                    <button
                        key={k.id}
                        type="button"
                        role="tab"
                        id={`idioma-tab-${k.id}`}
                        aria-selected={n === active}
                        aria-controls="idioma-panel"
                        tabIndex={n === active ? 0 : -1}
                        className="tb-cult__tab"
                        onClick={() => setActive(n)}
                    >
                        <b lang={k.id}>{k.native}</b>
                        <span>{k.where[i]}</span>
                    </button>
                ))}
            </div>

            <div className="tb-cult__panel" id="idioma-panel" role="tabpanel" aria-labelledby={`idioma-tab-${v.id}`}>
                <div className="tb-cult__figure">
                    <TurbiRelief
                        src={figure.src}
                        depth={figure.depth}
                        alt={t(
                            'Turbi con hoodie magenta de Turbo Brand, ojos verdes, audífonos y tablet holográfica',
                            'Turbi in a magenta Turbo Brand hoodie, with green eyes, a headset and a holographic tablet',
                        )}
                        width={figure.width}
                        height={figure.height}
                    />
                </div>
                <div className="tb-cult__text" key={v.id}>
                    <p className="tag">{v.where[i]}</p>
                    <h3>{t('Turbi en', 'Turbi in')} {v.name[i]}</h3>
                    <p className="tb-cult__desc">{v.desc[i]}</p>
                    <p className="tb-label">{t('ASÍ SALUDA', 'HOW TURBI SAYS HELLO')}</p>
                    <blockquote lang={v.id}>“{v.greeting}”</blockquote>
                    <p className="tb-cult__note">
                        {t(
                            'Una sola tecnología. El tono y la personalidad se configuran para tu marca.',
                            'One technology. Tone and personality are configured for your brand.',
                        )}
                    </p>
                    <div className="actions">
                        <a className="btn btn--ghost" href={TURBI_DEMO} target="_blank" rel="noopener noreferrer">
                            {t('Conversar con Turbi', 'Chat with Turbi')}
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
