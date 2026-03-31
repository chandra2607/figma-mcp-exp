import Link from 'next/link';
import Image from 'next/image';
import BrandLogo from '@/components/Common/BrandLogo/BrandLogo';
import { ChevronDownIcon, MenuIcon } from '@/components/Common/icons/UIIcons';
import { navigationLinks } from '@/lib/constants';
import styles from './Header.module.scss';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.container}`}>
        <div className={styles.content}>
          <Link href="/" className={styles.brand} aria-label="Untitled UI home">
            <BrandLogo />
          </Link>

          <nav className={styles.navigation} aria-label="Primary">
            {navigationLinks.map((link) => (
              <Link key={link.label} href={link.href} className={styles.navLink}>
                <span>{link.label}</span>
                {link.hasChevron ? <ChevronDownIcon className={styles.chevron} /> : null}
              </Link>
            ))}
          </nav>
        </div>

        <button type="button" className={styles.profileButton} aria-label="Open profile menu">
          <Image
            src="/images/common/nav-avatar.png"
            alt=""
            aria-hidden="true"
            width={40}
            height={40}
            className={styles.profileAvatar}
          />
        </button>

        <button type="button" className={styles.menuButton} aria-label="Open menu">
          <MenuIcon className={styles.menuIcon} />
        </button>
      </div>
    </header>
  );
}
