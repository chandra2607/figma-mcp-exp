import styles from './BrandLogo.module.scss';

interface BrandLogoProps {
  className?: string;
  darkMode?: boolean;
}

export default function BrandLogo({ className, darkMode = false }: BrandLogoProps) {
  return (
    <div className={`${styles.logo}${className ? ` ${className}` : ''}${darkMode ? ` ${styles.darkMode}` : ''}`}>
      <img
        className={styles.mark}
        src="/images/common/logomark.svg"
        alt=""
        aria-hidden="true"
      />
      <img
        className={styles.type}
        src="/images/common/logotype.svg"
        alt="Untitled UI"
      />
    </div>
  );
}
