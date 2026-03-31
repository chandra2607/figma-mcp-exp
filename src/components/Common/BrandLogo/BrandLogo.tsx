import styles from './BrandLogo.module.scss';

interface BrandLogoProps {
  className?: string;
}

export default function BrandLogo({ className }: BrandLogoProps) {
  return (
    <div className={`${styles.logo}${className ? ` ${className}` : ''}`}>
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
