import Link from 'next/link';
import styles from './BlogHeroSection.module.scss';

export default function BlogHeroSection() {
  return (
    <section className={styles.section}>
      <div className={`container ${styles.container}`}>
        <div className={styles.content}>
          <div className={styles.copy}>
            <p className={styles.eyebrow}>Our blog</p>
            <h1 className={styles.title}>Stories and interviews</h1>
            <p className={styles.description}>
              Subscribe to learn about new product features, the latest in technology, solutions, and updates.
            </p>
          </div>

          <form className={styles.form}>
            <label htmlFor="blog-email" className={styles.srOnly}>
              Enter your email address
            </label>
            <div className={styles.formRow}>
              <input id="blog-email" type="email" name="email" placeholder="Enter your email" className={styles.input} />
              <button type="submit" className={styles.button}>
                Subscribe
              </button>
            </div>
            <p className={styles.helperText}>
              We care about your data in our{' '}
              <Link href="#" className={styles.helperLink}>
                privacy policy
              </Link>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
