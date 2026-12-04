'use client';

import { createContext, useContext, useMemo } from 'react';
import { localePath, tr, type Lang } from '@/lib/i18n';

const LangContext = createContext<Lang>('es');

/** Lo pone cada layout raíz (RootShell) con el idioma de su grupo de páginas. */
export function LangProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
    return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}

export function useLang(): Lang {
    return useContext(LangContext);
}

/**
 * Para componentes de cliente:
 *   const { t, href, lang } = useI18n();
 *   t('Servicios', 'Services')      texto del idioma actual
 *   href('/turbi')                  '/turbi' en español, '/en/turbi' en inglés
 */
export function useI18n() {
    const lang = useLang();
    return useMemo(() => ({ lang, t: tr(lang), href: (path: string) => localePath(path, lang) }), [lang]);
}
