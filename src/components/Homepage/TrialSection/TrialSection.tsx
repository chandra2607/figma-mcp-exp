import Link from 'next/link';
import styles from './TrialSection.module.scss';

export default function TrialSection() {
  return (
    <section className={styles.section} id="trial">
      <div className={`container ${styles.container}`}>
        <div className={styles.headingBlock}>
          <h2 className={styles.title}>Start your free trial</h2>
          <p className={styles.description}>Join over 4,000+ startups already growing with Untitled.</p>
        </div>

        <div className={styles.actions}>
          <Link href="#" className={`${styles.button} ${styles.primaryButton}`}>
            Get started
          </Link>
          <Link href="#advanced-features" className={`${styles.button} ${styles.secondaryButton}`}>
            Learn more
          </Link>
        </div>
      </div>
    </section>
  );
}
