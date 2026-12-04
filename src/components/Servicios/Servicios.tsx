"use client";

import { Rocket, Target, Code, Megaphone, GraduationCap, Cpu } from 'lucide-react';
import styles from './Servicios.module.css';
import { useI18n } from '@/contexts/LangContext';
import type { T } from '@/lib/i18n';

const getServicios = (t: T) => [
  {
    title: t("Pauta Digital", "Paid Media"),
    desc: t(
      "Gestionamos tus campañas de Meta Ads, Google Ads y TikTok para que tu presupuesto llegue a las personas que realmente compran",
      "We manage your Meta Ads, Google Ads and TikTok campaigns so your budget reaches the people who actually buy",
    ),
    icon: <Target className={styles.iconMain} />,
    tag: t("ROI & VENTAS", "ROI & SALES")
  },
  {
    title: t("Clases Personalizadas", "One-on-One Training"),
    desc: t(
      "Aprende paso a paso cómo funciona la pauta digital para monitorear tus campañas con claridad y sin misterios",
      "Learn step by step how paid media works so you can monitor your campaigns with clarity and no mystery",
    ),
    icon: <GraduationCap className={styles.iconMain} />,
    tag: t("APRENDIZAJE", "LEARNING")
  },
  {
    title: t("Ingeniería Web", "Web Engineering"),
    desc: t(
      "Creamos páginas y landings que NO solo se ven bonitas, sino que están hechas para convertir visitantes en clientes",
      "We build websites and landing pages that do NOT just look good: they are made to turn visitors into customers",
    ),
    icon: <Code className={styles.iconMain} />,
    tag: t("CONVERSIÓN", "CONVERSION")
  },
  {
    title: t("Contenidos Digitales", "Digital Content"),
    desc: t(
      "Diseñamos estrategias de contenido, modelos UGC y piezas que generan confianza antes de que llegue la pauta",
      "We design content strategies, UGC models and assets that build trust before the ads arrive",
    ),
    icon: <Megaphone className={styles.iconMain} />,
    tag: t("REPUTACIÓN", "REPUTATION")
  },
  {
    title: t("Consultoría Estratégica", "Strategic Consulting"),
    desc: t(
      "Te ayudamos a entender qué pasa en tu negocio digital para tomar decisiones claras y crecer con cabeza",
      "We help you understand what is happening in your digital business so you can make clear decisions and grow wisely",
    ),
    icon: <Rocket className={styles.iconMain} />,
    tag: t("ESTRATEGIA", "STRATEGY")
  },
  {
    title: t("Automatización", "Automation"),
    desc: t(
      "Desarrollamos procesos que automatizan tareas clave para que tu negocio escale sin que tú pases más horas frente al PC",
      "We build processes that automate key tasks so your business scales without you spending more hours at the computer",
    ),
    icon: <Cpu className={styles.iconMain} />,
    tag: t("EFICIENCIA", "EFFICIENCY")
  }
];

export default function Servicios() {
  const { t } = useI18n();
  const servicios = getServicios(t);
  return (
    <section className={styles.serviciosSection} id="servicios">
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>
            {t('Nuestros productos y servicios', 'Our products and services')}
          </h2>
          <p className={styles.subtitle}>
            {t(
              'Ayudamos a marcas como la tuya a escalar con pauta digital, automatización y activos que generan flujo de compra real.',
              'We help brands like yours scale with paid media, automation and assets that drive real sales.',
            )}
          </p>
        </div>

        <div className={styles.grid}>
          {servicios.map((servicio, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.cardHeader}>
                <div className={styles.iconContainer}>
                  {servicio.icon}
                </div>
                <span className={styles.cardTag}>{servicio.tag}</span>
              </div>
              <div className={styles.content}>
                <h3>{servicio.title}</h3>
                <p>{servicio.desc}</p>
                <a
                  href={t(
                    `https://wa.me/573007543238?text=¡Hola Turbo Brand! Me interesa conocer más detalles sobre ${servicio.title}. ¿Podrían brindarme información?`,
                    `https://wa.me/573007543238?text=${encodeURIComponent(`Hi Turbo Brand! I would like to know more about ${servicio.title}. Could you send me some information?`)}`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.btnVerMas}
                >
                  {t('Más info', 'More info')} <span>→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}