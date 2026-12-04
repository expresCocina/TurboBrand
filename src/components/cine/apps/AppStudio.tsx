'use client';

import { createContext, useContext, useId, useMemo, useState, type CSSProperties, type ReactNode } from 'react';
import { useI18n, useLang } from '@/contexts/LangContext';
import { COLORS, KIND_IDS, appWa, colorName, defaultName, initials, kinds, type ColorId, type KindId } from './data';

/**
 * La app que el visitante va armando en la página: nombre de la empresa, sector y color.
 * Todos los celulares de /apps leen de aquí, así que cambian a la vez.
 */
type Studio = {
    /** Lo que escribió, tal cual. */
    name: string;
    /** Lo que se muestra: su nombre, o "Tu empresa" ("Your company" en inglés) si aún no escribe. */
    shown: string;
    /** Dos letras para el ícono. */
    mark: string;
    kind: KindId;
    color: ColorId;
    hex: string;
    setName: (v: string) => void;
    setKind: (v: KindId) => void;
    setColor: (v: ColorId) => void;
};

const Ctx = createContext<Studio | null>(null);

export function AppStudioProvider({ children }: { children: ReactNode }) {
    const lang = useLang();
    const [name, setName] = useState('');
    const [kind, setKind] = useState<KindId>('retail');
    const [color, setColor] = useState<ColorId>('magenta');

    const value = useMemo<Studio>(() => {
        const clean = name.trim();
        return {
            name,
            shown: clean || defaultName(lang),
            mark: initials(clean, lang),
            kind,
            color,
            hex: COLORS.find((c) => c.id === color)?.hex ?? COLORS[0].hex,
            setName,
            setKind,
            setColor,
        };
    }, [name, kind, color, lang]);

    return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStudio(): Studio {
    const studio = useContext(Ctx);
    if (!studio) throw new Error('useStudio se usa dentro de <AppStudioProvider>');
    return studio;
}

/** Variable de color para un celular. */
export const appColor = (hex: string) => ({ '--app': hex }) as CSSProperties;

/* ---------- Controles ---------- */

export function StudioName({ label, note }: { label?: string; note?: string }) {
    const { name, setName } = useStudio();
    const { t } = useI18n();
    const id = useId();
    return (
        <div className="ap-field">
            <label htmlFor={id}>{label ?? t('El nombre de tu empresa', 'Your company name')}</label>
            <input
                id={id}
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t('Ej. Grupo Aurora', 'e.g. Aurora Group')}
                maxLength={26}
                autoComplete="organization"
                autoCapitalize="words"
                spellCheck={false}
                enterKeyHint="done"
                aria-describedby={note ? `${id}-note` : undefined}
            />
            {note && <p id={`${id}-note`} className="ap-field__note">{note}</p>}
        </div>
    );
}

export function StudioKind() {
    const { kind, setKind } = useStudio();
    const { lang, t } = useI18n();
    const all = kinds(lang);
    return (
        <fieldset className="ap-choice">
            <legend>{t('Sector', 'Industry')}</legend>
            <div className="ap-choice__row">
                {KIND_IDS.map((k) => (
                    <button
                        key={k}
                        type="button"
                        className="ap-kind"
                        aria-pressed={k === kind}
                        onClick={() => setKind(k)}
                    >
                        {all[k].label}
                    </button>
                ))}
            </div>
            <p className="ap-choice__note" aria-live="polite">{all[kind].hint}</p>
        </fieldset>
    );
}

export function StudioColor() {
    const { color, setColor } = useStudio();
    const { lang, t } = useI18n();
    return (
        <fieldset className="ap-choice">
            <legend>{t('Color de tu marca', 'Your brand color')}</legend>
            <div className="ap-choice__row">
                {COLORS.map((c) => (
                    <button
                        key={c.id}
                        type="button"
                        className="ap-swatch"
                        style={{ '--sw': c.hex } as CSSProperties}
                        aria-pressed={c.id === color}
                        aria-label={colorName(c, lang)}
                        title={colorName(c, lang)}
                        onClick={() => setColor(c.id)}
                    />
                ))}
            </div>
        </fieldset>
    );
}

/** Enlace a WhatsApp que lleva la app tal como quedó armada. */
export function StudioWa({ className, children }: { className?: string; children: ReactNode }) {
    const { name, kind, color } = useStudio();
    const lang = useLang();
    return (
        <a className={className} href={appWa(name, kind, color, lang)} target="_blank" rel="noopener noreferrer">
            {children}
        </a>
    );
}

/** El nombre de la empresa dentro de un texto ("la app de Grupo Aurora"). */
export function StudioShown({ fallback }: { fallback: string }) {
    const { name } = useStudio();
    const clean = name.trim();
    return <>{clean || fallback}</>;
}
