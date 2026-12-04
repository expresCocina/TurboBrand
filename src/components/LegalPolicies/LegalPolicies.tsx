"use client";

import React, { useState } from 'react';
import styles from './LegalPolicies.module.css';
import Link from 'next/link';
import { ChevronLeft, ChevronDown, ChevronUp } from 'lucide-react';
import { useI18n } from '@/contexts/LangContext';

const termsData = [
    {
        title: "1. Términos y condiciones de uso del sitio web",
        content: [
            {
                subtitle: "1. Aceptación de los términos",
                text: "Al acceder o usar el sitio web de Turbo Brand, usted acepta cumplir estos términos y condiciones. Si no está de acuerdo, no debe usar el sitio."
            },
            {
                subtitle: "2. Objeto del sitio",
                text: "El sitio tiene como propósito informar sobre los servicios de marketing digital y pauta digital que ofrece Turbo Brand, así como permitir el contacto, la cotización y la contratación de servicios bajo acuerdos separados."
            },
            {
                subtitle: "3. Uso del sitio",
                text: `El usuario se compromete a:
- Usar el sitio de forma legal y respetuosa.
- No intentar vulnerar la seguridad del sitio ni de terceros.
- No usar el contenido del sitio (textos, imágenes, logos) sin autorización previa.`
            },
            {
                subtitle: "4. Propiedad intelectual",
                text: "Todo el contenido del sitio (textos, diseños, marcas, logotipos, plantillas, código) es propiedad de Turbo Brand o de sus licenciantes. Queda prohibida su reproducción, distribución o uso comercial sin autorización escrita."
            },
            {
                subtitle: "5. Limitación de responsabilidad",
                text: `Turbo Brand no se responsabiliza por:
- Errores u omisiones en la información publicada en el sitio.
- Resultados de campañas de pauta digital, que dependen de plataformas externas (Meta, Google, TikTok, etc.).
- Daños derivados del uso indebido del sitio por parte del usuario.`
            },
            {
                subtitle: "6. Modificaciones",
                text: "Turbo Brand puede actualizar estos términos en cualquier momento. El uso continuado del sitio implica aceptación de las nuevas condiciones."
            }
        ]
    },
    {
        title: "2. Política de privacidad (tratamiento de datos)",
        content: [
            {
                subtitle: "1. Responsable del tratamiento",
                text: `Responsable: Turbo Brand, con NIT 1152450212-5, domicilio en Medellín, Colombia.
Correo de contacto: turbobrandcol@gmail.com`
            },
            {
                subtitle: "2. Información que recopilamos",
                text: "Recopilamos datos personales como: nombre, correo electrónico, teléfono, empresa, cargo y cualquier otro dato que usted nos proporcione al contactarnos, cotizar o contratar servicios."
            },
            {
                subtitle: "3. Finalidad del tratamiento",
                text: `Usamos sus datos para:
- Gestionar contactos, cotizaciones y contratación de servicios de marketing digital y pauta digital.
- Enviar información comercial relacionada con nuestros servicios (si acepta recibir comunicaciones).
- Cumplir obligaciones legales y contractuales.`
            },
            {
                subtitle: "4. Base legal y consentimiento",
                text: "El tratamiento se realiza con su consentimiento previo o por ejecución de un contrato. Usted puede revocar el consentimiento para recibir comunicaciones comerciales en cualquier momento."
            },
            {
                subtitle: "5. Almacenamiento y seguridad",
                text: "Sus datos se almacenan en servidores seguros y solo podrán acceder a ellos personas autorizadas. No vendemos ni cedemos sus datos a terceros sin su autorización, salvo por obligación legal."
            },
            {
                subtitle: "6. Derechos del titular",
                text: "Usted tiene derecho a conocer, actualizar, rectificar, suprimir, solicitar prueba de autorización y revocar el consentimiento. Para ejercer estos derechos, escríbanos a [turbobrandcol@gmail.com]."
            },
            {
                subtitle: "7. Cookies y herramientas de análisis",
                text: "El sitio usa cookies de terceros (Google Analytics y Meta) para analizar el tráfico y medir el resultado de sus campañas publicitarias. Estas cookies solo se activan si usted las autoriza en el aviso de cookies. Puede cambiar o retirar su autorización en cualquier momento desde el enlace «Preferencias de cookies» al final de la página, o gestionarlas desde su navegador."
            }
        ]
    },
    {
        title: "3. Términos de servicio / condiciones de contratación",
        content: [
            {
                subtitle: "1. Objeto del contrato",
                text: "Estos términos regulan la prestación de servicios de marketing digital, por parte de Turbo Brand a favor del cliente, siempre que se firme un contrato o orden de servicio adicional."
            },
            {
                subtitle: "2. Servicios ofrecidos",
                text: `Turbo Brand puede prestar, entre otros:
- Planificación y ejecución de campañas de pauta digital en Meta, Google, TikTok u otras plataformas.
- Creación de contenido y creatividades para campañas.
- Reportes y análisis de resultados.`
            },
            {
                subtitle: "3. Inversión y pagos",
                text: `El cliente define el presupuesto de inversión publicitaria y/o de honorarios de la agencia.
Los pagos se realizarán según lo pactado en el contrato (fechas, medios de pago, penalidades por mora).`
            },
            {
                subtitle: "4. Responsabilidades del cliente",
                text: `El cliente se compromete a:
- Entregar información veraz, oportuna y completa para la ejecución de los servicios.
- Aprobar creatividades, audiencias y campañas dentro de los plazos establecidos.
- Cumplir con las políticas de las plataformas de pauta (Meta Ads, Google Ads, etc.).`
            },
            {
                subtitle: "5. Propiedad de los materiales",
                text: `Turbo Brand conserva los derechos de propiedad intelectual sobre plantillas, procesos, metodologías y herramientas internas.
Los contenidos específicos creados para el cliente (copy, diseños, videos) se ceden al cliente para su uso exclusivo en las campañas contratadas, salvo pacto distinto.`
            },
            {
                subtitle: "6. Confidencialidad",
                text: "Ambas partes se obligan a mantener confidencial la información sensible del cliente y de Turbo Brand, incluso después de terminado el contrato."
            },
            {
                subtitle: "7. Duración y terminación",
                text: `El contrato tendrá la duración pactada (mensual, trimestral, por proyecto).
Puede terminarse anticipadamente por incumplimiento grave, con notificación previa y liquidación de lo adeudado.`
            },
            {
                subtitle: "8. Limitación de responsabilidad y garantías",
                text: `Turbo Brand no garantiza resultados específicos de alcance, ventas o leads, ya que dependen de múltiples factores externos (algoritmos, competencia, presupuesto del cliente).
La agencia se compromete a ejecutar los servicios con diligencia profesional, dentro de los estándares del sector.`
            },
            {
                subtitle: "9. Jurisdicción y notificaciones",
                text: `Estos términos se rigen por las leyes de Colombia.
Las notificaciones se harán por correo electrónico o por escrito a las direcciones registradas.`
            }
        ]
    }
];

/*
 * Traducción de cortesía al inglés: mismo orden y mismos artículos que termsData.
 * Si se cambia un texto en español, hay que cambiarlo también aquí. Prevalece la versión en español.
 */
const termsDataEn: typeof termsData = [
    {
        title: "1. Website terms and conditions of use",
        content: [
            {
                subtitle: "1. Acceptance of the terms",
                text: "By accessing or using the Turbo Brand website, you agree to comply with these terms and conditions. If you do not agree, you must not use the site."
            },
            {
                subtitle: "2. Purpose of the site",
                text: "The purpose of the site is to provide information about the digital marketing and paid media services offered by Turbo Brand, and to allow contact, quotes and the contracting of services under separate agreements."
            },
            {
                subtitle: "3. Use of the site",
                text: `The user agrees to:
- Use the site lawfully and respectfully.
- Not attempt to breach the security of the site or of third parties.
- Not use the site's content (text, images, logos) without prior authorization.`
            },
            {
                subtitle: "4. Intellectual property",
                text: "All content on the site (text, designs, trademarks, logos, templates, code) is the property of Turbo Brand or its licensors. Its reproduction, distribution or commercial use without written authorization is prohibited."
            },
            {
                subtitle: "5. Limitation of liability",
                text: `Turbo Brand is not liable for:
- Errors or omissions in the information published on the site.
- Results of paid media campaigns, which depend on external platforms (Meta, Google, TikTok, etc.).
- Damages arising from the user's misuse of the site.`
            },
            {
                subtitle: "6. Changes",
                text: "Turbo Brand may update these terms at any time. Continued use of the site implies acceptance of the new conditions."
            }
        ]
    },
    {
        title: "2. Privacy policy (data processing)",
        content: [
            {
                subtitle: "1. Data controller",
                text: `Data controller: Turbo Brand, NIT 1152450212-5 (Colombian tax ID), domiciled in Medellín, Colombia.
Contact email: turbobrandcol@gmail.com`
            },
            {
                subtitle: "2. Information we collect",
                text: "We collect personal data such as: name, email address, phone number, company, job title and any other data you provide when you contact us, request a quote or contract services."
            },
            {
                subtitle: "3. Purpose of the processing",
                text: `We use your data to:
- Manage contacts, quotes and the contracting of digital marketing and paid media services.
- Send commercial information related to our services (if you agree to receive communications).
- Comply with legal and contractual obligations.`
            },
            {
                subtitle: "4. Legal basis and consent",
                text: "Processing is carried out with your prior consent or for the performance of a contract. You may withdraw your consent to receive commercial communications at any time."
            },
            {
                subtitle: "5. Storage and security",
                text: "Your data is stored on secure servers and may only be accessed by authorized persons. We do not sell or transfer your data to third parties without your authorization, except where required by law."
            },
            {
                subtitle: "6. Rights of the data subject",
                text: "You have the right to know, update, rectify and delete your data, to request proof of authorization and to withdraw your consent. To exercise these rights, write to us at [turbobrandcol@gmail.com]."
            },
            {
                subtitle: "7. Cookies and analytics tools",
                text: "The site uses third-party cookies (Google Analytics and Meta) to analyze traffic and measure the results of its advertising campaigns. These cookies are only activated if you authorize them in the cookie notice. You may change or withdraw your authorization at any time from the cookie preferences link at the bottom of the page, or manage them from your browser."
            }
        ]
    },
    {
        title: "3. Terms of service / contracting conditions",
        content: [
            {
                subtitle: "1. Purpose of the contract",
                text: "These terms govern the provision of digital marketing services by Turbo Brand to the client, provided that an additional contract or service order is signed."
            },
            {
                subtitle: "2. Services offered",
                text: `Turbo Brand may provide, among others:
- Planning and execution of paid media campaigns on Meta, Google, TikTok or other platforms.
- Creation of content and creative assets for campaigns.
- Reports and analysis of results.`
            },
            {
                subtitle: "3. Investment and payments",
                text: `The client defines the budget for advertising spend and/or agency fees.
Payments will be made as agreed in the contract (dates, payment methods, late-payment penalties).`
            },
            {
                subtitle: "4. Client responsibilities",
                text: `The client agrees to:
- Provide truthful, timely and complete information for the performance of the services.
- Approve creative assets, audiences and campaigns within the established deadlines.
- Comply with the policies of the advertising platforms (Meta Ads, Google Ads, etc.).`
            },
            {
                subtitle: "5. Ownership of materials",
                text: `Turbo Brand retains the intellectual property rights to templates, processes, methodologies and internal tools.
The specific content created for the client (copy, designs, videos) is assigned to the client for its exclusive use in the contracted campaigns, unless otherwise agreed.`
            },
            {
                subtitle: "6. Confidentiality",
                text: "Both parties undertake to keep the sensitive information of the client and of Turbo Brand confidential, even after the contract has ended."
            },
            {
                subtitle: "7. Term and termination",
                text: `The contract will have the agreed term (monthly, quarterly, per project).
It may be terminated early for serious breach, with prior notice and settlement of the amounts owed.`
            },
            {
                subtitle: "8. Limitation of liability and warranties",
                text: `Turbo Brand does not guarantee specific results in reach, sales or leads, as these depend on multiple external factors (algorithms, competition, the client's budget).
The agency undertakes to perform the services with professional diligence, within industry standards.`
            },
            {
                subtitle: "9. Jurisdiction and notices",
                text: `These terms are governed by the laws of Colombia.
Notices will be given by email or in writing to the registered addresses.`
            }
        ]
    }
];

export default function LegalPolicies() {
    const { t, href, lang } = useI18n();
    const sections = t(termsData, termsDataEn);
    const [openSections, setOpenSections] = useState<Record<string, boolean>>({});

    const toggleSection = (id: string) => {
        setOpenSections(prev => ({
            ...prev,
            [id]: !prev[id]
        }));
    };

    return (
        <div className={styles.container}>
            <div className={styles.background}>
                <div className={`${styles.blob} ${styles.blob1}`}></div>
                <div className={`${styles.blob} ${styles.blob2}`}></div>
            </div>

            <div className={styles.contentWrapper}>
                <Link href={href('/')} className={styles.backButton}>
                    <ChevronLeft size={20} />
                    {t('Volver al inicio', 'Back to home')}
                </Link>

                <header className={styles.header}>
                    <h1 className={styles.title}>{t('Políticas y Términos', 'Policies and Terms')}</h1>
                    <p className={styles.subtitle}>{t('Transparencia y claridad en nuestros servicios', 'Transparency and clarity in our services')}</p>
                    {/* Solo en inglés: aviso de que la versión que obliga es la española. Al cambiar de
                        idioma Next recarga la página, porque cada idioma tiene su propio layout raíz. */}
                    {lang === 'en' && (
                        <p className={styles.subtitle} style={{ marginTop: '16px', fontSize: '0.95rem' }}>
                            This English version is a courtesy translation. If there is any discrepancy, the{' '}
                            <Link href="/politicas" hrefLang="es" prefetch={false} style={{ color: 'var(--white)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>
                                Spanish version
                            </Link>{' '}
                            prevails.
                        </p>
                    )}
                </header>

                <div className={styles.card}>
                    {sections.map((section, idx) => (
                        <div key={idx} className={styles.section}>
                            <h2 className={styles.sectionTitle}>{section.title}</h2>
                            {section.content.map((article, aIdx) => {
                                const id = `${idx}-${aIdx}`;
                                const isOpen = openSections[id];

                                return (
                                    <div key={aIdx} className={styles.article}>
                                        <button
                                            className={styles.articleToogle}
                                            onClick={() => toggleSection(id)}
                                        >
                                            <span className={styles.articleTitle}>{article.subtitle}</span>
                                            {isOpen ? <ChevronUp size={20} color="var(--brand)" /> : <ChevronDown size={20} color="gray" />}
                                        </button>
                                        {isOpen && (
                                            <div className={styles.articleContent}>
                                                {article.text}
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
