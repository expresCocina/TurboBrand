import styles from "./HeroCards.module.css";
import { tr, type Lang } from "@/lib/i18n";

export default function HeroCards({ lang }: { lang: Lang }) {
  const t = tr(lang);
  return (
    <div className={styles.cardsGrid}>
      {/* Columna izquierda con servicios principales */}
      <div className={styles.left}>
        <div className={styles.card}>
          <span className={styles.tag}>GROWING TOGETHER</span>
          <h2>{t('Aumenta las ventas de tu tienda en línea', 'Grow your online store sales')}</h2>
        </div>

        <div className={styles.card}>
          <span className={styles.tag}>FAST RESULTS</span>
          <h2>{t('Posiciona tu marca en canales digitales', 'Position your brand across digital channels')}</h2>
        </div>
      </div>

      {/* Columna derecha destacada (Social Media) */}
      <div className={styles.right}>
        <div className={`${styles.card} ${styles.highlight}`}>
          <span className={styles.tag}>SOCIAL MEDIA</span>
          <h2>{t('Crea una comunidad digital', 'Build a digital community')}</h2>
        </div>
      </div>
    </div>
  );
}