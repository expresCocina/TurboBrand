/**
 * Página "no encontrada" — Server Component.
 *
 * El sitio tiene dos layouts raíz (español e inglés). Sin esta página, una dirección que no existe
 * mostraba el aviso por defecto de Next sin menú ni pie. La usan (es)/not-found.tsx y
 * (en)/not-found.tsx; las rutas [...rest] de cada grupo mandan aquí cualquier dirección desconocida.
 */
import Link from 'next/link';
import { localePath, tr, type Lang } from '@/lib/i18n';
import styles from './NotFound.module.css';

export default function NotFound({ lang }: { lang: Lang }) {
    const t = tr(lang);
    return (
        <main className={styles.wrap}>
            <p className={styles.code}>404</p>
            <h1 className={styles.title}>{t('No encontramos esta página.', 'We couldn’t find this page.')}</h1>
            <p className={styles.text}>
                {t(
                    'Puede que el enlace haya cambiado o que la dirección tenga un error.',
                    'The link may have changed, or the address may have a typo.',
                )}
            </p>
            <Link href={localePath('/', lang)} className={styles.btn}>
                {t('Volver al inicio', 'Back to home')}
            </Link>
        </main>
    );
}
