"use client";

import styles from './Footer.module.css';
import Link from 'next/link';
import Image from 'next/image';
import { Instagram, Facebook } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { openCookiePreferences } from '@/lib/consent';
import { useI18n } from '@/contexts/LangContext';

export default function Footer() {
    const pathname = usePathname();
    const { t, href } = useI18n();
    const isAdminRoute = pathname?.startsWith('/admin');

    return (
        <footer className={styles.footer} style={{ display: isAdminRoute ? 'none' : 'block' }}>
            <div className="container">
                <div className={styles.grid}>
                    <div className={styles.brandCol}>
                        <div className={styles.footerLogo}>
                            <Image
                                src="/LogoTurboBrand.webp"
                                alt="Turbo Brand Logo"
                                width={200}
                                height={67}
                                className={styles.logoImage}
                            />
                        </div>
                        <p style={{ color: 'var(--text-secondary)' }}>
                            {t('Agencia de Marketing Digital & Growth.', 'Digital Marketing & Growth Agency.')}
                            <br />
                            {t('Impulsada por Inteligencia Artificial.', 'Powered by Artificial Intelligence.')}
                        </p>
                    </div>

                    <div className={styles.infoCol}>
                        <p className={styles.footerColLabel}>{t('Contacto', 'Contact')}</p>
                        <p>Carrera 43 A # 16 sur 245, piso 3, Poblado</p>
                        <p>Medellín, Colombia</p>

                        <div className={styles.socials}>
                            <Link href="https://instagram.com/Turbobrandcol" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                                <Instagram size={20} /> @Turbobrandcol
                            </Link>
                            <Link href="https://www.facebook.com/profile.php?id=61550874818448" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                                <Facebook size={20} /> @Turbobrandcolombia
                            </Link>
                        </div>
                    </div>
                </div>

                <div className={styles.madeBy}>
                    {t('Hecho por', 'Made by')}{' '}
                    <Link
                        href="https://wa.me/573007543238"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.agencyLink}
                    >
                        Renting AMC Agency
                    </Link>
                </div>

                <div className={styles.copyright}>
                    &copy; {new Date().getFullYear()} Turbo Brand. {t('Todos los derechos reservados.', 'All rights reserved.')}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px 15px', justifyContent: 'center', marginTop: '10px' }}>
                        <Link href={href('/politicas')} className={styles.adminLink}>
                            {t('Políticas y Términos', 'Policies and Terms')}
                        </Link>
                        <button
                            type="button"
                            className={`${styles.adminLink} ${styles.linkButton}`}
                            onClick={openCookiePreferences}
                        >
                            {t('Preferencias de cookies', 'Cookie preferences')}
                        </button>
                    </div>
                </div>
            </div>
        </footer>
    );
}
