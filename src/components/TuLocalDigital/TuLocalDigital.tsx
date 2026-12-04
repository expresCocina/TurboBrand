"use client";

import dynamic from 'next/dynamic';
import styles from './TuLocalDigital.module.css';
import kanbanStyles from './KanbanCards.module.css';
import Link from 'next/link';
import { MapPin, Gift } from 'lucide-react';
import { useI18n } from '@/contexts/LangContext';

/* Aviso mientras se descarga el mapa (es un componente para poder leer el idioma). */
function MapLoading() {
    const { t } = useI18n();
    return (
        <div style={{
            width: '100%',
            height: '600px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#141414',
            borderRadius: '16px',
            color: 'rgba(255, 255, 255, 0.7)',
            fontSize: '1rem',
            border: '1px solid rgba(255, 255, 255, 0.12)'
        }}>
            {t('Cargando mapa interactivo...', 'Loading interactive map...')}
        </div>
    );
}

// Lazy load the map component
const RealMedellinMap = dynamic(
    () => import('../RealMedellinMap/RealMedellinMap'),
    {
        ssr: false,
        loading: () => <MapLoading />
    }
);

export default function TuLocalDigital() {
    const { t } = useI18n();
    return (
        <section className={styles.section} id="tu-local-digital">
            <div className="container">
                {/* Hero Statement */}
                <div className={styles.heroStatement}>
                    <div className={styles.badge}>
                        <span>{t('SERVICIO EXCLUSIVO', 'EXCLUSIVE SERVICE')}</span>
                    </div>
                    <h2 className={styles.mainTitle}>
                        {t(
                            <>Tu Local Digital: El servicio que hace que <span className={styles.highlight}>solo TÚ</span> aparezcas en Google</>,
                            <>Tu Local Digital: The service that makes <span className={styles.highlight}>only YOU</span> show up on Google</>,
                        )}
                    </h2>
                    <p className={styles.heroSubtitle}>
                        {t(
                            <>
                                Posicionamos tu negocio local como <strong>el único de tu rubro en tu zona</strong>.
                                Pauta digital + SEO local + Video UGC gratis. Todo en un solo paquete.
                            </>,
                            <>
                                We position your local business as <strong>the only one in your category in your area</strong>.
                                Paid media + local SEO + a free UGC video. All in one package.
                            </>,
                        )}
                    </p>
                </div>

                {/* Process Section - Kanban Style */}
                <div className={kanbanStyles.processSection}>
                    <h3 className={kanbanStyles.processTitle}>
                        {t('¿Cómo funciona?', 'How does it work?')} <span className={kanbanStyles.processSubtitle}>{t('(3 pasos simples)', '(3 simple steps)')}</span>
                    </h3>

                    <div className={kanbanStyles.kanbanBoard}>
                        {/* Card 1 */}
                        <div className={kanbanStyles.kanbanCard}>
                            <div className={kanbanStyles.cardHeader}>
                                <div className={kanbanStyles.stepBadge}>
                                    <span className={kanbanStyles.stepNumber}>1</span>
                                </div>
                                <div className={kanbanStyles.cardStatus}>
                                    <span className={kanbanStyles.statusDot}></span>
                                    {t('PASO INICIAL', 'FIRST STEP')}
                                </div>
                            </div>

                            <div className={kanbanStyles.cardBody}>
                                <h4 className={kanbanStyles.cardTitle}>
                                    {t('Nosotros posicionamos tu local en Google', 'We position your business on Google')}
                                </h4>

                                <p className={kanbanStyles.cardDescription}>
                                    {t(
                                        <>Invertimos en <strong>SEO y pauta paga</strong> para que cuando alguien busque en Google el tipo de negocio en tu zona, <strong>tu local sea el primero en aparecer</strong>.</>,
                                        <>We invest in <strong>SEO and paid ads</strong> so that when someone searches Google for your type of business in your area, <strong>your business is the first to appear</strong>.</>,
                                    )}
                                </p>

                                <div className={kanbanStyles.cardFeatures}>
                                    <div className={kanbanStyles.feature}>
                                        <span className={kanbanStyles.featureIcon}>✓</span>
                                        <span>{t('Estrategia SEO local', 'Local SEO strategy')}</span>
                                    </div>
                                    <div className={kanbanStyles.feature}>
                                        <span className={kanbanStyles.featureIcon}>✓</span>
                                        <span>{t('Campañas locales (Google Search, Google Maps)', 'Local campaigns (Google Search, Google Maps)')}</span>
                                    </div>
                                    <div className={kanbanStyles.feature}>
                                        <span className={kanbanStyles.featureIcon}>✓</span>
                                        <span>{t('Optimización Google Business', 'Google Business optimization')}</span>
                                    </div>
                                </div>
                            </div>

                            <div className={kanbanStyles.cardFooter}>
                                <div className={kanbanStyles.cardMetric}>
                                    <span className={kanbanStyles.metricLabel}>{t('Tiempo estimado', 'Estimated time')}</span>
                                    <span className={kanbanStyles.metricValue}>{t('2-4 semanas', '2-4 weeks')}</span>
                                </div>
                            </div>
                        </div>

                        {/* Card 2 */}
                        <div className={kanbanStyles.kanbanCard}>
                            <div className={kanbanStyles.cardHeader}>
                                <div className={kanbanStyles.stepBadge}>
                                    <span className={kanbanStyles.stepNumber}>2</span>
                                </div>
                                <div className={kanbanStyles.cardStatus}>
                                    <span className={kanbanStyles.statusDot}></span>
                                    {t('EN PROGRESO', 'IN PROGRESS')}
                                </div>
                            </div>

                            <div className={kanbanStyles.cardBody}>
                                <h4 className={kanbanStyles.cardTitle}>
                                    {t('Tú ganas visibilidad en Google + Meta', 'You gain visibility on Google + Meta')}
                                </h4>

                                <p className={kanbanStyles.cardDescription}>
                                    {t(
                                        <>Tu local sale en Google cuando buscan tu servicio. <strong>Google Search, Google Maps</strong>. Además, con Meta Ads y Facebook, atraemos clientes con anuncios de pauta ultra segmentados.</>,
                                        <>Your business shows up on Google when people search for your service. <strong>Google Search, Google Maps</strong>. On top of that, with Meta Ads and Facebook we attract customers with highly targeted ads.</>,
                                    )}
                                </p>

                                <div className={kanbanStyles.cardFeatures}>
                                    <div className={kanbanStyles.feature}>
                                        <span className={kanbanStyles.featureIcon}>✓</span>
                                        <span>{t('Apareces en búsquedas locales', 'You appear in local searches')}</span>
                                    </div>
                                    <div className={kanbanStyles.feature}>
                                        <span className={kanbanStyles.featureIcon}>✓</span>
                                        <span>{t('Campañas Meta Ads segmentadas', 'Targeted Meta Ads campaigns')}</span>
                                    </div>
                                    <div className={kanbanStyles.feature}>
                                        <span className={kanbanStyles.featureIcon}>✓</span>
                                        <span>{t('Tráfico directo a tu zona', 'Direct traffic to your area')}</span>
                                    </div>
                                </div>
                            </div>

                            <div className={kanbanStyles.cardFooter}>
                                <div className={kanbanStyles.cardMetric}>
                                    <span className={kanbanStyles.metricLabel}>{t('Alcance', 'Reach')}</span>
                                    <span className={kanbanStyles.metricValue}>{t('Miles de personas', 'Thousands of people')}</span>
                                </div>
                            </div>
                        </div>

                        {/* Card 3 */}
                        <div className={kanbanStyles.kanbanCard}>
                            <div className={kanbanStyles.cardHeader}>
                                <div className={kanbanStyles.stepBadge}>
                                    <span className={kanbanStyles.stepNumber}>3</span>
                                </div>
                                <div className={kanbanStyles.cardStatus}>
                                    <span className={kanbanStyles.statusDot}></span>
                                    {t('BONUS GRATIS', 'FREE BONUS')}
                                </div>
                            </div>

                            <div className={kanbanStyles.cardBody}>
                                <h4 className={kanbanStyles.cardTitle}>
                                    {t('Te regalamos un video UGC para pauta en Meta Ads', 'We give you a UGC video for your Meta Ads')}
                                </h4>

                                <p className={kanbanStyles.cardDescription}>
                                    {t(
                                        <>Hacemos <strong>1 video profesional estilo UGC</strong> (contenido real de clientes) que muestre tu producto/servicio. <strong>Completamente GRATIS</strong> por adquirir contrato fijo con Turbo Brand.</>,
                                        <>We produce <strong>1 professional UGC-style video</strong> (real customer content) that showcases your product or service. <strong>Completely FREE</strong> when you sign a fixed-term contract with Turbo Brand.</>,
                                    )}
                                </p>

                                <div className={kanbanStyles.cardFeatures}>
                                    <div className={kanbanStyles.feature}>
                                        <span className={kanbanStyles.featureIcon}>✓</span>
                                        <span>{t('Video UGC profesional', 'Professional UGC video')}</span>
                                    </div>
                                    <div className={kanbanStyles.feature}>
                                        <span className={kanbanStyles.featureIcon}>✓</span>
                                        <span>{t('Optimizado para Meta Ads', 'Optimized for Meta Ads')}</span>
                                    </div>
                                    <div className={kanbanStyles.feature}>
                                        <span className={kanbanStyles.featureIcon}>✓</span>
                                        <span>{t('Aumenta conversión hasta 3x', 'Increases conversion up to 3x')}</span>
                                    </div>
                                </div>

                                <div className={kanbanStyles.bonusBadge}>
                                    <Gift size={16} />
                                    <span>{t('REGALO EXCLUSIVO', 'EXCLUSIVE GIFT')}</span>
                                </div>
                            </div>

                            <div className={kanbanStyles.cardFooter}>
                                <div className={kanbanStyles.cardMetric}>
                                    <span className={kanbanStyles.metricLabel}>{t('Valor', 'Value')}</span>
                                    <span className={kanbanStyles.metricValue}>$500+ USD</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Exclusivity Section */}
                <div className={styles.exclusivity}>
                    <h3>{t('Exclusividad Territorial', 'Territorial Exclusivity')}</h3>
                    <p><strong>{t('Escogemos 1 negocio por rubro y zona para que tú seas el local más visible en Google y Meta.', 'We choose 1 business per category and area so that yours is the most visible on Google and Meta.')}</strong></p>
                </div>

                {/* Interactive Map Section */}
                <div className={styles.mapSection}>
                    <div className={styles.mapIntro}>
                        <MapPin className={styles.mapIcon} size={28} />
                        <h3>{t('Mapa Interactivo: Medellín y Área Metropolitana', 'Interactive Map: Medellín and its Metropolitan Area')}</h3>
                        <p>
                            {t(
                                <>Explora las <strong>16 comunas de Medellín</strong> y los <strong>9 municipios del área metropolitana</strong>.</>,
                                <>Explore the <strong>16 districts (comunas) of Medellín</strong> and the <strong>9 municipalities of the metropolitan area</strong>.</>,
                            )}
                            <br />
                            <span className={styles.legend}>
                                <span className={styles.legendItem}>
                                    <span className={styles.dot} style={{ background: '#1f9d63' }}></span>
                                    {t('Zona Disponible', 'Available Area')}
                                </span>
                                <span className={styles.legendItem}>
                                    <span className={styles.dot} style={{ background: '#d64545' }}></span>
                                    {t('Zona Ocupada', 'Taken Area')}
                                </span>
                            </span>
                        </p>
                    </div>

                    <RealMedellinMap />

                    <p className={styles.mapNote}>
                        {t(
                            <><strong>Haz click</strong> en cualquier zona del mapa para ver su disponibilidad y reservar tu espacio exclusivo.</>,
                            <><strong>Click</strong> any area on the map to see its availability and reserve your exclusive spot.</>,
                        )}
                    </p>
                </div>

                {/* CTA */}
                <div className={styles.ctaWrapper}>
                    <Link href="#contacto" className={styles.cta}>
                        {t(
                            '¿Quieres que tu local sea el único visible en tu zona? Agenda una llamada',
                            'Want your business to be the only one visible in your area? Book a call',
                        )}
                    </Link>
                </div>
            </div>
        </section>
    );
}
