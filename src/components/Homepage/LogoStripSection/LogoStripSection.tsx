import { partnerLogos } from '@/lib/constants';
import styles from './LogoStripSection.module.scss';

export default function LogoStripSection() {
  return (
    <section className={styles.section} aria-label="Trusted by leading companies">
      <div className={`container ${styles.container}`}>
        <p className={styles.heading}>Join 4,000+ companies already growing</p>
        <ul className={styles.logoList}>
          {partnerLogos.map((logo) => (
            <li key={logo.name} className={styles.logoItem}>
              <div className={styles.logoWrap} style={{ ['--logo-width' as string]: `${logo.mobileWidth}px`, ['--logo-width-desktop' as string]: `${logo.width}px` }}>
                <img src={logo.markSrc} alt="" aria-hidden="true" className={styles.logoMark} />
                <img src={logo.logotypeSrc} alt={logo.name} className={styles.logoType} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
