import Link from 'next/link';
import { ArrowRightIcon, PlayCircleIcon } from '@/components/Common/icons/UIIcons';
import styles from './HeroSection.module.scss';

function HeroMockup() {
  return (
    <div className={styles.mockup} role="img" aria-label="Preview of the Untitled UI analytics dashboard on a laptop screen">
      <img src="/images/home/hero/hero-shadow.png" alt="" aria-hidden="true" className={styles.mockupShadow} />
      <img src="/images/home/hero/hero-macbook.png" alt="" aria-hidden="true" className={styles.mockupFrame} />
      <img src="/images/home/hero/hero-camera.png" alt="" aria-hidden="true" className={styles.mockupCamera} />
      <img src="/images/home/hero/hero-logo.png" alt="" aria-hidden="true" className={styles.mockupLogo} />
      <img src="/images/home/hero/hero-dashboard-screen.png" alt="" aria-hidden="true" className={styles.mockupScreen} />
    </div>
  );
}

export default function HeroSection() {
  return (
    <section className={styles.section}>
      <div className={`container ${styles.content}`}>
        <div className={styles.headingBlock}>
          <Link href="#advanced-features" className={styles.badgeGroup}>
            <span className={styles.badgeLabel}>New feature</span>
            <span className={styles.badgeText}>
              Check out the team dashboard
              <ArrowRightIcon className={styles.badgeIcon} />
            </span>
          </Link>

          <div className={styles.copy}>
            <h1 className={styles.title}>Beautiful analytics to grow smarter</h1>
            <p className={styles.description}>
              Powerful, self-serve product and growth analytics to help you convert, engage, and retain more users. Trusted by over 4,000 startups.
            </p>
          </div>

          <div className={styles.actions}>
            <Link href="#trial" className={`${styles.actionButton} ${styles.primaryAction}`}>
              Sign up
            </Link>
            <Link href="#advanced-features" className={`${styles.actionButton} ${styles.secondaryAction}`}>
              <PlayCircleIcon className={styles.actionIcon} />
              Demo
            </Link>
          </div>
        </div>
      </div>

      <div className="heroContainer">
        <div className={styles.mockupShell}>
          <HeroMockup />
        </div>
      </div>
    </section>
  );
}
