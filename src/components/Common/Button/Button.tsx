import Link from 'next/link';
import styles from './Button.module.scss';

interface Props {
  label: string;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

export default function Button({
  label,
  href,
  onClick,
  variant = 'primary',
  type = 'button',
  disabled = false,
}: Props) {
  if (href) {
    return (
      <Link href={href} className={`${styles.button} ${styles[variant]}`}>
        {label}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${styles.button} ${styles[variant]}`}
    >
      {label}
    </button>
  );
}
