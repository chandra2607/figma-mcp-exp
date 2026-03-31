import Link from 'next/link';
import { ArrowRightIcon } from '@/components/Common/icons/UIIcons';
import { advancedFeatures } from '@/lib/constants';
import { FeatureIcon } from '@/components/Homepage/icons/FeatureIcons';
import styles from './AdvancedFeaturesSection.module.scss';

function PhoneMockup() {
  return (
    <div className={styles.phoneMockup} aria-hidden="true">
      <div className={styles.phoneScreenWrap}>
        <img src="/images/home/advanced-features/advanced-mobile-screen.png" alt="" className={styles.phoneScreen} />
        <img src="/images/home/advanced-features/phone-right.png" alt="" className={styles.phoneRight} />
        <img src="/images/home/advanced-features/phone-date.png" alt="" className={styles.phoneDate} />
        <span className={styles.phoneHome} />
      </div>
      <img src="/images/home/advanced-features/phone-buttons.png" alt="" className={styles.phoneButtons} />
      <img src="/images/home/advanced-features/phone-device-surround.png" alt="" className={styles.phoneDevice} />
      <img src="/images/home/advanced-features/phone-highlight-band.png" alt="" className={styles.phoneHighlight} />
      <img src="/images/home/advanced-features/phone-background.png" alt="" className={styles.phoneBackground} />
      <img src="/images/home/advanced-features/phone-camera.png" alt="" className={styles.phoneCamera} />
      <img src="/images/home/advanced-features/phone-speaker.png" alt="" className={styles.phoneSpeaker} />
    </div>
  );
}

export default function AdvancedFeaturesSection() {
  return (
    <section className={styles.section} id="advanced-features">
      <div className={`container ${styles.container}`}>
        <div className={styles.headingBlock}>
          <span className={styles.badge}>Features</span>
          <h2 className={styles.title}>Cutting-edge features for advanced analytics</h2>
          <p className={styles.description}>
            Powerful, self-serve product and growth analytics to help you convert, engage, and retain more users. Trusted by over 4,000 startups.
          </p>
        </div>

        <div className={styles.visual} role="img" aria-label="Preview of Untitled UI analytics on desktop and mobile devices">
          <img src="/images/home/advanced-features/mobile-blob.png" alt="" className={styles.blob} />
          <div className={styles.desktopScreenWrap}>
            <img src="/images/home/advanced-features/advanced-desktop-screen.png" alt="" className={styles.desktopScreen} />
          </div>
          <PhoneMockup />
        </div>

        <div className={styles.featuresRow}>
          {advancedFeatures.map((feature) => (
            <article key={feature.title} className={styles.card}>
              <span className={styles.iconWrap}>
                <FeatureIcon icon={feature.icon} className={styles.icon} />
              </span>
              <div className={styles.cardBody}>
                <h3 className={styles.cardTitle}>{feature.title}</h3>
                <p className={styles.cardDescription}>{feature.description}</p>
              </div>
              <Link href={feature.href ?? '#'} className={styles.cardAction}>
                {feature.actionLabel}
                <ArrowRightIcon className={styles.actionIcon} />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
