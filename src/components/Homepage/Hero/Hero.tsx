import Button from '@/components/Common/Button/Button';
import styles from './Hero.module.scss';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={`heroContainer ${styles.inner}`}>
        <h1 className={styles.heading}>Welcome to My App</h1>
        <p className={styles.subheading}>
          A modern web experience built with Next.js 16.
        </p>
        <div className={styles.actions}>
          <Button label="Get Started" href="/contact-us" variant="primary" />
          <Button label="Learn More" href="/about-us" variant="secondary" />
        </div>
      </div>
    </section>
  );
}
