interface TwitterIconProps {
  className?: string;
  size?: number;
}

export default function TwitterIcon({ className, size = 20 }: TwitterIconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M15.2719 1.87463H17.8303L12.1186 8.3513L18.8337 18.1246H13.5761L9.39534 12.7313L4.60783 18.1246H2.04783L8.1586 11.1913L1.66699 1.87463H7.0586L10.8303 6.80796L15.2719 1.87463ZM14.3736 16.5913H15.7919L6.22866 3.32963H4.70616L14.3736 16.5913Z"
        fill="#667085"
      />
    </svg>
  );
}
