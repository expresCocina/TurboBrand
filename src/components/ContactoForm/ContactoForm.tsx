"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import styles from './ContactoForm.module.css';
import { hasConsent } from '@/lib/consent';
import { useI18n } from '@/contexts/LangContext';

const WHATSAPP = '573007543238';

export default function ContactoForm() {
    const { t, href, lang } = useI18n();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        country: '',
        company: '',
        role: '',
        phone: '',
        sector: ''
    });
    const [submitted, setSubmitted] = useState(false);
    const [waUrl, setWaUrl] = useState('');

    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleNext = (e: React.FormEvent) => {
        e.preventDefault();
        if (step === 1) {
            // Basic validation for step 1
            if (formData.name && formData.email && formData.company) {
                setStep(2);
            }
        } else {
            // El envío a /api/leads/web-form no existe en el proyecto (respondía 404 y el formulario
            // mostraba error). La solicitud sale por WhatsApp con los datos ya escritos, que es la
            // vía que hoy sí le llega al equipo.
            setIsSubmitting(true);
            // En español el formulario antepone +57. En inglés el visitante escribe su número con el
            // indicativo de su país (no se asume Colombia).
            const phoneFull = lang === 'en' ? formData.phone.replace(/[^\d+]/g, '') : `+57${formData.phone}`;
            const lines = t([
                '¡Hola Turbo Brand! Quiero hablar de negocios. Estos son mis datos:',
                `Nombre: ${formData.name}`,
                `Email: ${formData.email}`,
                `País: ${formData.country}`,
                `Empresa: ${formData.company}`,
                formData.role ? `Cargo: ${formData.role}` : '',
                `Teléfono: +57 ${formData.phone}`,
                `Sector: ${formData.sector}`,
            ], [
                'Hi Turbo Brand! I would like to talk business. Here are my details:',
                `Name: ${formData.name}`,
                `Email: ${formData.email}`,
                `Country: ${formData.country}`,
                `Company: ${formData.company}`,
                formData.role ? `Job title: ${formData.role}` : '',
                `Phone: ${formData.phone}`,
                `Industry: ${formData.sector}`,
            ]).filter(Boolean);
            const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lines.join('\n'))}`;
            window.open(url, '_blank', 'noopener,noreferrer');
            setWaUrl(url);

            // Client-side Facebook Pixel tracking.
            // Solo si el visitante aceptó las cookies de publicidad: sin ese permiso no se envía
            // nada a Meta, ni desde el navegador ni desde el servidor (/api/capi).
            const fbq = typeof window !== 'undefined'
                ? (window as Window & { fbq?: (...args: unknown[]) => void }).fbq
                : undefined;
            if (fbq && hasConsent('marketing')) {
                // Generate unique event ID for deduplication
                const eventId = `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

                fbq('track', 'Lead', {
                    content_name: 'Contact Form',
                    content_category: 'Web Form',
                    value: 0,
                    currency: 'COP',
                }, { eventID: eventId });

                // Server-side CAPI tracking with same event_id for deduplication
                fetch('/api/capi', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        eventName: 'Lead',
                        eventId: eventId,
                        emails: [formData.email],
                        phones: formData.phone ? [phoneFull] : undefined,
                        sourceUrl: window.location.href,
                        clientIp: undefined, // Will be captured server-side if needed
                        userAgent: navigator.userAgent,
                        customData: {
                            content_name: 'Contact Form',
                            content_category: 'Web Form',
                        },
                    }),
                }).catch(err => console.error('CAPI tracking failed:', err));
            }

            setSubmitted(true);
            setIsSubmitting(false);
        }
    };

    if (submitted) {
        return (
            <div className={`container ${styles.section} ${styles.successContainer}`}>
                <h2>{t('¡Gracias!', 'Thank you!')}</h2>
                <p>
                    {t(
                        'Abrimos WhatsApp con tus datos ya escritos: envía el mensaje y nuestro equipo se pondrá en contacto contigo pronto.',
                        'We opened WhatsApp with your details already filled in: send the message and our team will get in touch with you soon.',
                    )}
                </p>
                <p className={styles.successLinks}>
                    <a href={waUrl} target="_blank" rel="noopener noreferrer">{t('Abrir WhatsApp de nuevo', 'Open WhatsApp again')}</a>
                    <Link href={href('/agenda')}>{t('Agendar Reunión', 'Book a Meeting')}</Link>
                </p>
            </div>
        );
    }

    return (
        <div className={`container ${styles.section}`}>
            <div className={styles.textContainer}>
                <h2>{t('Hablemos de negocios', "Let's talk business")}</h2>
                <p>
                    {t(
                        'Te invito a completar este formulario para conocerte mejor y asegurarme de estar alineada con tu propósito y los objetivos de tu empresa antes de nuestra reunión.',
                        "Please fill out this form so I can get to know you better and make sure I am aligned with your purpose and your company's goals before our meeting.",
                    )}
                </p>
            </div>

            <form className={styles.form} onSubmit={handleNext}>
                <div className={styles.stepperIndicator}>
                    <span className={step === 1 ? styles.activeStep : ''}>{t('Datos Básicos', 'Basic Info')}</span>
                    <div className={styles.line}></div>
                    <span className={step === 2 ? styles.activeStep : ''}>{t('Detalles', 'Details')}</span>
                </div>

                {step === 1 && (
                    <div className={styles.stepContent}>
                        <div className={styles.field}>
                            <label htmlFor="name">{t('Nombre completo *', 'Full name *')}</label>
                            <input type="text" id="name" name="name" required value={formData.name} onChange={handleChange} />
                        </div>
                        <div className={styles.field}>
                            <label htmlFor="email">Email *</label>
                            <input type="email" id="email" name="email" required value={formData.email} onChange={handleChange} />
                        </div>
                        <div className={styles.field}>
                            <label htmlFor="country">{t('País *', 'Country *')}</label>
                            <input type="text" id="country" name="country" required value={formData.country} onChange={handleChange} />
                        </div>
                        <div className={styles.field}>
                            <label htmlFor="company">{t('Nombre de la empresa *', 'Company name *')}</label>
                            <input type="text" id="company" name="company" required value={formData.company} onChange={handleChange} />
                        </div>
                        <div className={styles.field}>
                            <label htmlFor="role">{t('Cargo', 'Job title')}</label>
                            <input type="text" id="role" name="role" value={formData.role} onChange={handleChange} />
                        </div>
                        <button type="submit" className={styles.submitBtn}>{t('Siguiente', 'Next')}</button>
                    </div>
                )}

                {step === 2 && (
                    <div className={styles.stepContent}>
                        <div className={styles.field}>
                            <label htmlFor="phone">{t('Teléfono *', 'Phone *')}</label>
                            <div style={{ display: 'flex' }}>
                                {lang === 'en' ? (
                                    <input type="tel" id="phone" name="phone" required value={formData.phone} onChange={handleChange} placeholder="+1 305 555 0100" autoComplete="tel" />
                                ) : (
                                    <>
                                        <span className={styles.prefix}>+57</span>
                                        <input type="tel" id="phone" name="phone" required value={formData.phone} onChange={handleChange} style={{ borderRadius: '0 4px 4px 0', borderLeft: 'none' }} />
                                    </>
                                )}
                            </div>
                        </div>
                        <div className={styles.field}>
                            <label htmlFor="sector">{t('Sector *', 'Industry *')}</label>
                            <select id="sector" name="sector" required value={formData.sector} onChange={handleChange}>
                                <option value="">{t('Selecciona...', 'Select...')}</option>
                                {t(
                                    ['Transporte', 'Salud', 'Educación', 'Retail', 'Servicios', 'Inmobiliaria', 'Restaurantes', 'Belleza', 'Tecnología', 'Otros'],
                                    ['Transportation', 'Healthcare', 'Education', 'Retail', 'Services', 'Real Estate', 'Restaurants', 'Beauty', 'Technology', 'Other'],
                                ).map((s) => <option key={s} value={s}>{s}</option>)}
                            </select>
                        </div>
                        <div className={styles.btnGroup}>
                            <button type="button" className={styles.backBtn} onClick={() => setStep(1)}>{t('Atrás', 'Back')}</button>
                            <button type="submit" className={styles.submitBtn} disabled={isSubmitting}>
                                {isSubmitting ? t('Enviando...', 'Sending...') : t('Enviar Solicitud', 'Send Request')}
                            </button>
                        </div>
                    </div>
                )}
            </form>
        </div>
    );
}
