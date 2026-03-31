interface PaginationArrowRightIconProps {
  className?: string;
}

export default function PaginationArrowRightIcon({ className }: PaginationArrowRightIconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M4.16663 10H15.8333M15.8333 10L10.8333 5M15.8333 10L10.8333 15"
        stroke="currentColor"
        strokeWidth="1.67"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
