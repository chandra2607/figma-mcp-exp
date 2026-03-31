import { overviewFeatures } from '@/lib/constants';
import { FeatureIcon } from '@/components/Homepage/icons/FeatureIcons';
import styles from './FeaturesOverviewSection.module.scss';

export default function FeaturesOverviewSection() {
  return (
    <section className={styles.section}>
      <div className={`container ${styles.container}`}>
        <div className={styles.headingBlock}>
          <p className={styles.eyebrow}>Features</p>
          <h2 className={styles.title}>Analytics that feels like it&apos;s from the future</h2>
          <p className={styles.description}>
            Powerful, self-serve product and growth analytics to help you convert, engage, and retain more users. Trusted by over 4,000 startups.
          </p>
        </div>

        <ul className={styles.grid}>
          {overviewFeatures.map((feature) => (
            <li key={feature.title} className={styles.card}>
              <span className={styles.iconWrap}>
                <FeatureIcon icon={feature.icon} className={styles.icon} />
              </span>
              <h3 className={styles.cardTitle}>{feature.title}</h3>
              <p className={styles.cardDescription}>{feature.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
