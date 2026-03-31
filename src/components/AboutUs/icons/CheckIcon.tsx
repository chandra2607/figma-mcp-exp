interface CheckIconProps {
  className?: string;
  size?: number;
}

export default function CheckIcon({ className, size = 18 }: CheckIconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="18" height="18" rx="9" fill="#7F56D9" />
      <path
        d="M5 9L7.5 11.5L13 6"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
