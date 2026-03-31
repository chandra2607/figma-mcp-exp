import Link from 'next/link';
import BrandLogo from '@/components/Common/BrandLogo/BrandLogo';
import { footerLinkGroups } from '@/lib/constants';
import styles from './Footer.module.scss';

interface FooterProps {
  className?: string;
}

export default function Footer({ className }: FooterProps) {
  return (
    <footer className={`${styles.footer}${className ? ` ${className}` : ''}`}>
      <div className={`container ${styles.hero}`}>
        <div className={styles.heroContent}>
          <h2 className={styles.heroTitle}>Let’s get started on something great</h2>
          <p className={styles.heroDescription}>Join over 4,000+ startups already growing with Untitled.</p>
          <Link href="#" className={styles.heroButton}>
            Get started
          </Link>
        </div>
      </div>

      <div className={`container ${styles.top}`}>
        {footerLinkGroups.map((group) => {
          const headingId = `footer-${group.title.toLowerCase().replace(/\s+/g, '-')}`;

          return (
            <section key={group.title} className={styles.column} aria-labelledby={headingId}>
              <h3 id={headingId} className={styles.title}>
                {group.title}
              </h3>
              <ul className={styles.links}>
                {group.links.map((link) => (
                  <li key={link.label} className={styles.linkItem}>
                    <Link href={link.href} className={styles.link}>
                      <span>{link.label}</span>
                      {link.badge ? <span className={styles.badge}>{link.badge}</span> : null}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      <div className={`container ${styles.bottom}`}>
        <div className={styles.divider} />
        <div className={styles.bottomRow}>
          <Link href="/" className={styles.brand} aria-label="Untitled UI home">
            <BrandLogo darkMode />
          </Link>
          <p className={styles.copyright}>© 2077 Untitled UI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
