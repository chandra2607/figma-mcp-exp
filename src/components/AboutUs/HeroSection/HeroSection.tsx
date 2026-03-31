import styles from './HeroSection.module.scss';

export default function HeroSection() {
  return (
    <section className={styles.section}>
      <div className={`container ${styles.container}`}>
        <div className={styles.content}>
          <p className={styles.eyebrow}>About us</p>
          <h1 className={styles.heading}>About the company</h1>
          <p className={styles.description}>
            Learn more about the company and the team behind it.
          </p>
        </div>
      </div>
    </section>
  );
}
