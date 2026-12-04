'use client';

import Image from 'next/image';
import { appColor, useStudio } from './AppStudio';
import { KINDS } from './data';
import { LockScreen } from './screens';

/**
 * Portada: la foto del personaje mostrando un celular. La pantalla de ese celular no es parte de
 * la foto: es la app del visitante, dibujada encima en el mismo sitio (medidas en apps.css),
 * y cambia mientras escribe el nombre de su negocio.
 */
export default function AppHeroShot() {
    const { shown, mark, hex, kind } = useStudio();
    const message = KINDS[kind].push.hero;

    return (
        <div className="ap-shot">
            <div className="ap-shot__img">
                <Image
                    className="ap-shot__photo"
                    src="/apps/hero.webp"
                    alt="El personaje de Turbo Brand, con cabeza de televisor, muestra un celular frente a Medellín de noche"
                    width={2688}
                    height={1520}
                    priority
                    sizes="(max-width: 900px) 310vw, 125vw"
                />
                <a className="ap-shot__screen" href="#tu-app" style={appColor(hex)} aria-label="Ver la app en uso">
                    <LockScreen name={shown} mark={mark} message={message} />
                </a>
            </div>
            <div className="ap-shot__shade" />
            <p className="ap-sr" aria-live="polite">
                En el celular: notificación de {shown}. {message}
            </p>
        </div>
    );
}
