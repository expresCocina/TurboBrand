"use client";

import { useState } from 'react';
import { Target, Eye, TrendingUp, BarChart3, Zap } from 'lucide-react';
import styles from './Nosotros.module.css';
import { useI18n } from '@/contexts/LangContext';

export default function Nosotros() {
    const [activeTab, setActiveTab] = useState<'mision' | 'vision'>('mision');
    const { t } = useI18n();

    return (
        <section className={styles.nosotrosSection} id="nosotros">
            <div className={styles.nosotrosContainer}>
                <div className={styles.nosotrosHeader}>
                    <h2 className={styles.nosotrosTitle}>{t('¿Quiénes Somos?', 'Who We Are')}</h2>
                    <p className={styles.nosotrosIntro}>
                        {t(
                            'Turbo Brand es una agencia de marketing digital 5.0 especializada en pauta, diseños web y procesos de alto impacto.',
                            'Turbo Brand is a digital marketing 5.0 agency specialized in paid media, web design and high-impact processes.',
                        )}
                    </p>
                </div>

                {/* ÁREA DE TABS (MISIÓN / VISIÓN) */}
                <div className={styles.tabsArea}>
                    <div className={styles.tabButtonsRow}>
                        <button
                            className={`${styles.tabButton} ${activeTab === 'mision' ? styles.tabButtonActive : ''}`}
                            onClick={() => setActiveTab('mision')}
                        >
                            <Target size={18} /> {t('Nuestra Misión', 'Our Mission')}
                        </button>
                        <button
                            className={`${styles.tabButton} ${activeTab === 'vision' ? styles.tabButtonActive : ''}`}
                            onClick={() => setActiveTab('vision')}
                        >
                            <Eye size={18} /> {t('Nuestra Visión', 'Our Vision')}
                        </button>
                    </div>

                    <div className={styles.tabPanel}>
                        <div className={styles.panelContent}>
                            <div className={styles.verticalBar} />
                            <div>
                                <h3>{activeTab === 'mision' ? t('Misión', 'Mission') : t('Visión', 'Vision')}</h3>
                                <p>
                                    {activeTab === 'mision'
                                        ? t(
                                            'Hacer crecer tu marca mediante estrategias de pauta digital y marketing basado en datos, ayudando a nuestros clientes a tomar decisiones más inteligentes.',
                                            'To grow your brand through paid media strategies and data-driven marketing, helping our clients make smarter decisions.',
                                        )
                                        : t(
                                            'Ser la agencia reconocida por nuestro enfoque de crecimiento, nuestra transparencia y la claridad con la que demostramos el impacto de cada inversión.',
                                            'To be the agency known for our growth mindset, our transparency and the clarity with which we show the impact of every investment.',
                                        )}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* TABLERO KANBAN PROFESIONAL */}
                <h3 className={styles.kanbanMainTitle}>{t('ADN Turbo Brand', 'Turbo Brand DNA')}</h3>
                <div className={styles.kanbanGrid}>
                    {/* ENFOQUE */}
                    <div className={styles.kanbanCol}>
                        <div className={styles.colLabel}><TrendingUp size={14} /> {t('ENFOQUE', 'FOCUS')}</div>
                        <div className={styles.kanbanCard}>
                            <div className={styles.cardCategory}>ROI</div>
                            <h4>{t('Crecimiento Real', 'Real Growth')}</h4>
                            <p>{t('Foco en leads y ventas reales, no en números vacíos.', 'Focused on real leads and sales, not vanity metrics.')}</p>
                        </div>
                    </div>

                    {/* EJECUCIÓN */}
                    <div className={styles.kanbanCol}>
                        <div className={styles.colLabel}><Zap size={14} /> {t('EJECUCIÓN', 'EXECUTION')}</div>
                        <div className={styles.kanbanCard}>
                            <div className={styles.cardCategory}>DATA</div>
                            <h4>{t('Sin Tecnicismos', 'No Jargon')}</h4>
                            <p>{t('Hablamos claro, explicando qué funciona y qué no.', 'We speak plainly and explain what works and what does not.')}</p>
                        </div>
                    </div>

                    {/* ESCALA */}
                    <div className={styles.kanbanCol}>
                        <div className={styles.colLabel}><BarChart3 size={14} /> {t('ESCALA', 'SCALE')}</div>
                        <div className={styles.kanbanCard}>
                            <div className={styles.cardCategory}>TECH</div>
                            <h4>{t('Automatización', 'Automation')}</h4>
                            <p>{t('Escalamos tu marketing para que tú no pierdas tiempo.', 'We scale your marketing so you do not lose time.')}</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}