"use client";

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { TrendingUp, Users, Award, Target, ChevronDown, ChevronUp } from 'lucide-react';
import styles from './Clientes.module.css';
import { useI18n } from '@/contexts/LangContext';

const caseStudies = [
    {
        company: "Sell House",
        logo: "/clients/sellhouse.svg",
        industry: "Real Estate",
        color: "#06b6d4",
        challenge: "Baja conversión en landing pages de propiedades premium",
        solution: "Rediseño de experiencia de usuario + pauta segmentada en Meta Ads + Google Ads",
        results: [
            { label: "ROI", value: "+320%" },
            { label: "Conversiones", value: "4.2x" },
            { label: "CAC", value: "-45%" }
        ],
        testimonial: {
            text: "Turbo Brand transformó nuestra presencia digital. En 3 meses triplicamos las ventas de propiedades.",
            author: "María González",
            position: "CEO, Sell House"
        }
    },
    {
        company: "Contenedor de Lujo",
        logo: "/clients/contenedordelujo.svg",
        industry: "Importaciones USA & Europa",
        color: "#f59e0b",
        challenge: "Necesitaban escalar adquisición de clientes para productos importados",
        solution: "Estrategia de contenido + Meta Ads + LinkedIn Ads + automatización de leads",
        results: [
            { label: "Leads", value: "+580%" },
            { label: "Costo/Lead", value: "-62%" },
            { label: "Cierre", value: "35%" }
        ],
        testimonial: {
            text: "El equipo de Turbo Brand entiende el mercado de importaciones. Resultados medibles desde el primer mes.",
            author: "Carlos Ruiz",
            position: "Director, Contenedor de Lujo"
        }
    },
    {
        company: "Tickets Premium",
        logo: "/clients/ticketspremium.svg",
        industry: "Eventos Masivos",
        color: "#8b5cf6",
        challenge: "Alto costo de adquisición en venta de boletos para conciertos masivos",
        solution: "Funnel de contenido viral + TikTok Ads + Meta Ads + remarketing estratégico",
        results: [
            { label: "Ventas", value: "+425%" },
            { label: "ROI", value: "6.8x" },
            { label: "Retención", value: "+78%" }
        ],
        testimonial: {
            text: "Pasamos de vender 500 a 2,000 boletos por evento. Su estrategia de contenido fue clave.",
            author: "Ana Martínez",
            position: "Fundadora, Tickets Premium"
        }
    },
    {
        company: "VitaHealth",
        logo: "/clients/vitahealth.svg",
        industry: "Salud y Bienestar",
        color: "#10b981",
        challenge: "Baja conversión en landing pages de productos naturales",
        solution: "Rediseño de experiencia de usuario + pauta segmentada en Meta Ads",
        results: [
            { label: "ROI", value: "+280%" },
            { label: "Conversiones", value: "3.8x" },
            { label: "CAC", value: "-38%" }
        ],
        testimonial: {
            text: "Turbo Brand transformó nuestra presencia digital. En 3 meses duplicamos las ventas online.",
            author: "Laura Pérez",
            position: "CEO, VitaHealth"
        }
    },
    {
        company: "TechFlow",
        logo: "/clients/techflow.svg",
        industry: "Software & Tech",
        color: "#3b82f6",
        challenge: "Necesitaban escalar adquisición de clientes B2B",
        solution: "Estrategia de contenido + LinkedIn Ads + automatización de leads",
        results: [
            { label: "Leads", value: "+450%" },
            { label: "Costo/Lead", value: "-55%" },
            { label: "Cierre", value: "32%" }
        ],
        testimonial: {
            text: "El equipo de Turbo Brand entiende el mercado B2B. Resultados medibles desde el primer mes.",
            author: "Roberto Silva",
            position: "CMO, TechFlow"
        }
    },
    {
        company: "EduPro",
        logo: "/clients/edupro.svg",
        industry: "Educación Online",
        color: "#f59e0b",
        challenge: "Alto costo de adquisición en cursos digitales",
        solution: "Funnel de contenido educativo + TikTok Ads + remarketing estratégico",
        results: [
            { label: "Inscripciones", value: "+380%" },
            { label: "ROI", value: "5.2x" },
            { label: "Retención", value: "+65%" }
        ],
        testimonial: {
            text: "Pasamos de 50 a 250 estudiantes mensuales. Su estrategia de contenido fue clave.",
            author: "Diego Morales",
            position: "Fundador, EduPro"
        }
    }
];

/* Los mismos casos en inglés (mismo orden y mismas cifras). */
const caseStudiesEn: typeof caseStudies = [
    {
        company: "Sell House",
        logo: "/clients/sellhouse.svg",
        industry: "Real Estate",
        color: "#06b6d4",
        challenge: "Low conversion on landing pages for premium properties",
        solution: "User experience redesign + targeted paid media on Meta Ads + Google Ads",
        results: [
            { label: "ROI", value: "+320%" },
            { label: "Conversions", value: "4.2x" },
            { label: "CAC", value: "-45%" }
        ],
        testimonial: {
            text: "Turbo Brand transformed our digital presence. In 3 months we tripled our property sales.",
            author: "María González",
            position: "CEO, Sell House"
        }
    },
    {
        company: "Contenedor de Lujo",
        logo: "/clients/contenedordelujo.svg",
        industry: "Imports from the US & Europe",
        color: "#f59e0b",
        challenge: "They needed to scale customer acquisition for imported products",
        solution: "Content strategy + Meta Ads + LinkedIn Ads + lead automation",
        results: [
            { label: "Leads", value: "+580%" },
            { label: "Cost/Lead", value: "-62%" },
            { label: "Close rate", value: "35%" }
        ],
        testimonial: {
            text: "The Turbo Brand team understands the import market. Measurable results from the first month.",
            author: "Carlos Ruiz",
            position: "Director, Contenedor de Lujo"
        }
    },
    {
        company: "Tickets Premium",
        logo: "/clients/ticketspremium.svg",
        industry: "Large-Scale Events",
        color: "#8b5cf6",
        challenge: "High acquisition cost selling tickets for large concerts",
        solution: "Viral content funnel + TikTok Ads + Meta Ads + strategic remarketing",
        results: [
            { label: "Sales", value: "+425%" },
            { label: "ROI", value: "6.8x" },
            { label: "Retention", value: "+78%" }
        ],
        testimonial: {
            text: "We went from selling 500 to 2,000 tickets per event. Their content strategy was key.",
            author: "Ana Martínez",
            position: "Founder, Tickets Premium"
        }
    },
    {
        company: "VitaHealth",
        logo: "/clients/vitahealth.svg",
        industry: "Health & Wellness",
        color: "#10b981",
        challenge: "Low conversion on landing pages for natural products",
        solution: "User experience redesign + targeted paid media on Meta Ads",
        results: [
            { label: "ROI", value: "+280%" },
            { label: "Conversions", value: "3.8x" },
            { label: "CAC", value: "-38%" }
        ],
        testimonial: {
            text: "Turbo Brand transformed our digital presence. In 3 months we doubled our online sales.",
            author: "Laura Pérez",
            position: "CEO, VitaHealth"
        }
    },
    {
        company: "TechFlow",
        logo: "/clients/techflow.svg",
        industry: "Software & Tech",
        color: "#3b82f6",
        challenge: "They needed to scale B2B customer acquisition",
        solution: "Content strategy + LinkedIn Ads + lead automation",
        results: [
            { label: "Leads", value: "+450%" },
            { label: "Cost/Lead", value: "-55%" },
            { label: "Close rate", value: "32%" }
        ],
        testimonial: {
            text: "The Turbo Brand team understands the B2B market. Measurable results from the first month.",
            author: "Roberto Silva",
            position: "CMO, TechFlow"
        }
    },
    {
        company: "EduPro",
        logo: "/clients/edupro.svg",
        industry: "Online Education",
        color: "#f59e0b",
        challenge: "High acquisition cost for digital courses",
        solution: "Educational content funnel + TikTok Ads + strategic remarketing",
        results: [
            { label: "Enrollments", value: "+380%" },
            { label: "ROI", value: "5.2x" },
            { label: "Retention", value: "+65%" }
        ],
        testimonial: {
            text: "We went from 50 to 250 students per month. Their content strategy was key.",
            author: "Diego Morales",
            position: "Founder, EduPro"
        }
    }
];

export default function Clientes() {
    const { t } = useI18n();
    const studies = t(caseStudies, caseStudiesEn);
    const [expandedCards, setExpandedCards] = useState<number[]>([]);
    const [hasAnimated, setHasAnimated] = useState(false);
    const [counters, setCounters] = useState({
        clients: 0,
        roi: 0,
        years: 0,
        projects: 0,
        investment: 0
    });
    const statsRef = useRef<HTMLDivElement>(null);

    const toggleCard = (index: number) => {
        setExpandedCards(prev =>
            prev.includes(index)
                ? prev.filter(i => i !== index)
                : [...prev, index]
        );
    };

    // Intersection Observer for counter animation con requestAnimationFrame (más eficiente que setInterval)
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting && !hasAnimated) {
                        setHasAnimated(true);

                        const duration = 2000;
                        const startTime = performance.now();

                        const animate = (currentTime: number) => {
                            const elapsed = currentTime - startTime;
                            const progress = Math.min(elapsed / duration, 1);
                            // Easing cuadrático — más suave
                            const eased = progress < 0.5
                                ? 2 * progress * progress
                                : 1 - Math.pow(-2 * progress + 2, 2) / 2;

                            setCounters({
                                clients: Math.floor(30 * eased),
                                roi: parseFloat((5.5 * eased).toFixed(1)),
                                years: Math.floor(8 * eased),
                                projects: Math.floor(200 * eased),
                                investment: Math.floor(1000 * eased),
                            });

                            if (progress < 1) {
                                requestAnimationFrame(animate);
                            } else {
                                setCounters({
                                    clients: 30,
                                    roi: 5.5,
                                    years: 8,
                                    projects: 200,
                                    investment: 1000,
                                });
                            }
                        };

                        requestAnimationFrame(animate);
                    }
                });
            },
            { threshold: 0.1 }
        );

        const node = statsRef.current;
        if (node) observer.observe(node);

        return () => observer.disconnect();
    }, [hasAnimated]);

    return (
        <section className={styles.section} id="clientes">
            <div className="container">
                <div className={styles.header}>
                    <h2 className={styles.title}>
                        {t('Casos de éxito reales', 'Real success stories')}
                    </h2>
                    <p className={styles.intro}>
                        {t(
                            'Conoce cómo ayudamos a diferentes marcas a escalar con estrategias de marketing digital, generando resultados medibles y alcanzando sus objetivos de negocio.',
                            'See how we help different brands scale with digital marketing strategies, delivering measurable results and reaching their business goals.',
                        )}
                    </p>
                </div>

                {/* Global Stats */}
                <div ref={statsRef} className={styles.statsGrid}>
                    <div className={styles.statCard}>
                        <Users className={styles.statIcon} />
                        <div className={styles.statValue}>{counters.clients}+</div>
                        <div className={styles.statLabel}>{t('Clientes Activos', 'Active Clients')}</div>
                    </div>
                    <div className={styles.statCard}>
                        <TrendingUp className={styles.statIcon} />
                        <div className={styles.statValue}>{counters.roi}x</div>
                        <div className={styles.statLabel}>{t('ROI Promedio', 'Average ROI')}</div>
                    </div>
                    <div className={styles.statCard}>
                        <Award className={styles.statIcon} />
                        <div className={styles.statValue}>{counters.years}+</div>
                        <div className={styles.statLabel}>{t('Años de Experiencia', 'Years of Experience')}</div>
                    </div>
                    <div className={styles.statCard}>
                        <Target className={styles.statIcon} />
                        <div className={styles.statValue}>{counters.projects}+</div>
                        <div className={styles.statLabel}>{t('Proyectos Completados', 'Completed Projects')}</div>
                    </div>
                    <div className={styles.statCard}>
                        <TrendingUp className={styles.statIcon} />
                        <div className={styles.statValue}>{t(<>+${counters.investment}M</>, <>+{counters.investment.toLocaleString('en-US')}M</>)}</div>
                        {/* La cifra está en pesos colombianos: en inglés va sin el signo $ y con "COP" en el rótulo,
                                para que no se lea como mil millones de dólares. */}
                        <div className={styles.statLabel}>{t('Invertidos en Pauta', 'COP Invested in Paid Media')}</div>
                    </div>
                </div>

                {/* Kanban-style Case Studies */}
                <div className={styles.kanbanGrid}>
                    {studies.map((study, index) => (
                        <div key={index} className={styles.caseCard}>
                            {/* Header with company and industry */}
                            <div className={styles.cardHeader}>
                                <div className={styles.companyInfo}>
                                    <Image
                                        src={study.logo}
                                        alt={study.company}
                                        width={120}
                                        height={48}
                                        loading="lazy"
                                        sizes="(max-width: 768px) 100px, 120px"
                                        className={styles.companyLogo}
                                    />
                                </div>
                                <div className={styles.industryBadge}>
                                    {study.industry}
                                </div>
                            </div>

                            {/* Results Metrics - Always visible */}
                            <div className={styles.metricsGrid}>
                                {study.results.map((result, idx) => (
                                    <div key={idx} className={styles.metric}>
                                        <div className={styles.metricValue}>
                                            {result.value}
                                        </div>
                                        <div className={styles.metricLabel}>{result.label}</div>
                                    </div>
                                ))}
                            </div>

                            {/* Toggle Button */}
                            <button
                                className={styles.toggleButton}
                                onClick={() => toggleCard(index)}
                            >
                                {expandedCards.includes(index) ? (
                                    <>
                                        {t('Ocultar detalles', 'Hide details')}
                                        <ChevronUp size={18} />
                                    </>
                                ) : (
                                    <>
                                        {t('Ver caso completo', 'View full case study')}
                                        <ChevronDown size={18} />
                                    </>
                                )}
                            </button>

                            {/* Collapsible Content */}
                            {expandedCards.includes(index) && (
                                <div className={styles.expandedContent}>
                                    {/* Challenge & Solution */}
                                    <div className={styles.cardContent}>
                                        <div className={styles.section}>
                                            <div className={styles.sectionLabel}>{t('Desafío', 'Challenge')}</div>
                                            <p className={styles.sectionText}>{study.challenge}</p>
                                        </div>
                                        <div className={styles.section}>
                                            <div className={styles.sectionLabel}>{t('Solución', 'Solution')}</div>
                                            <p className={styles.sectionText}>{study.solution}</p>
                                        </div>
                                    </div>

                                    {/* Testimonial */}
                                    <div className={styles.testimonial}>
                                        <p className={styles.testimonialText}>“{study.testimonial.text}”</p>
                                        <div className={styles.testimonialAuthor}>
                                            <strong>{study.testimonial.author}</strong>
                                            <span>{study.testimonial.position}</span>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Categories */}
                <div className={styles.categories}>
                    <h3 className={styles.catTitle}>{t('Servicios Implementados:', 'Services Delivered:')}</h3>
                    <p className={styles.catList}>
                        {t(
                            'Pauta Digital • Estrategia • Contenido UGC • SEO • Automatización • Email Marketing • Branding • Analytics',
                            'Paid Media • Strategy • UGC Content • SEO • Automation • Email Marketing • Branding • Analytics',
                        )}
                    </p>
                </div>
            </div>
        </section>
    );
}
