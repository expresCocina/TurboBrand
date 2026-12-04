'use client';

import Image from 'next/image';
import { useI18n } from '@/contexts/LangContext';
import { appColor, useStudio } from './AppStudio';
import { kinds } from './data';
import { LockScreen } from './screens';

/**
 * Portada: la foto del personaje mostrando un celular. La pantalla de ese celular no es parte de
 * la foto: es la app del visitante, dibujada encima en el mismo sitio (medidas en apps.css),
 * y cambia mientras escribe el nombre de su negocio.
 */
export default function AppHeroShot() {
    const { shown, mark, hex, kind } = useStudio();
    const { lang, t } = useI18n();
    const message = kinds(lang)[kind].push.hero;

    return (
        <div className="ap-shot">
            <div className="ap-shot__img">
                <Image
                    className="ap-shot__photo"
                    src="/apps/hero.webp"
                    alt={t(
                        'El personaje de Turbo Brand, con cabeza de televisor, muestra un celular frente a Medellín de noche',
                        'The Turbo Brand character, with a TV for a head, holds up a phone in front of Medellín at night',
                    )}
                    width={2688}
                    height={1520}
                    priority
                    sizes="(max-width: 900px) 310vw, 125vw"
                />
                <a className="ap-shot__screen" href="#tu-app" style={appColor(hex)} aria-label={t('Ver la app en uso', 'See the app in use')}>
                    <LockScreen name={shown} mark={mark} message={message} />
                </a>
            </div>
            <div className="ap-shot__shade" />
            <p className="ap-sr" aria-live="polite">
                {t(`En el celular: notificación de ${shown}. ${message}`, `On the phone: notification from ${shown}. ${message}`)}
            </p>
        </div>
    );
}
