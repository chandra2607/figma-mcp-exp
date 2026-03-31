import CheckIcon from '../icons/CheckIcon';
import styles from './PricingSection.module.scss';

const basicFeatures = [
  'Time tracking up to 5 projects',
  'Basic productivity reports',
  'Focus timer with notifications',
];

const proFeatures = [
  'Unlimited project tracking',
  'Advanced analytics dashboard',
  'Team collaboration tools',
];

export default function PricingSection() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.headerBlock}>
          <h2 className={styles.heading}>Simple, transparent pricing</h2>
          <p className={styles.subtext}>
            Choose the plan that works best for your productivity needs. Upgrade or
            downgrade at any time.
          </p>
        </div>
        <div className={styles.cardsContainer}>
          {/* Basic plan */}
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <p className={styles.planName}>Basic</p>
              <div className={styles.priceRow}>
                <span className={styles.price}>$9</span>
                <span className={styles.perMonth}>/month</span>
              </div>
            </div>
            <ul className={styles.featureList}>
              {basicFeatures.map((feature) => (
                <li key={feature} className={styles.featureItem}>
                  <CheckIcon size={18} />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <button className={`${styles.ctaButton} ${styles.ctaOutline}`} type="button">
              Get Started
            </button>
          </div>

          {/* Pro plan */}
          <div className={`${styles.card} ${styles.cardFeatured}`}>
            <div className={styles.popularBadge}>Most Popular</div>
            <div className={styles.cardHeader}>
              <p className={styles.planName}>Pro</p>
              <div className={styles.priceRow}>
                <span className={styles.price}>$19</span>
                <span className={styles.perMonth}>/month</span>
              </div>
            </div>
            <ul className={styles.featureList}>
              {proFeatures.map((feature) => (
                <li key={feature} className={styles.featureItem}>
                  <CheckIcon size={18} />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <button className={`${styles.ctaButton} ${styles.ctaPrimary}`} type="button">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
