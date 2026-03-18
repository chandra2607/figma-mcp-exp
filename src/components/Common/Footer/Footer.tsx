"use cache";

import Link from 'next/link';
import styles from './Footer.module.scss';

export default async function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.copy}>
          &copy; {new Date().getFullYear()} My App. All rights reserved.
        </p>
        <nav className={styles.nav}>
          <Link href="/about-us" className={styles.link}>About Us</Link>
          <Link href="/contact-us" className={styles.link}>Contact Us</Link>
        </nav>
      </div>
    </footer>
  );
}
