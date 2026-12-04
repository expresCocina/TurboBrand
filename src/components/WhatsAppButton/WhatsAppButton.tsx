"use client";

import Link from 'next/link';
import { FaWhatsapp } from 'react-icons/fa';
import styles from './WhatsAppButton.module.css';
import { useI18n } from '@/contexts/LangContext';

export default function WhatsAppButton() {
    const { t } = useI18n();
    const phoneNumber = '573007543238';
    const message = encodeURIComponent(t(
        '¡Hola! Me gustaría conocer más sobre los servicios de Turbo Brand para impulsar mi negocio',
        'Hi! I would like to learn more about Turbo Brand services to grow my business',
    ));

    return (
        <Link
            href={`https://wa.me/${phoneNumber}?text=${message}`}
            className={styles.floatBtn}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("Chat en WhatsApp", "Chat on WhatsApp")}
        >
            <FaWhatsapp />
        </Link>
    );
}
