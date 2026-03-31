interface PaginationArrowLeftIconProps {
  className?: string;
}

export default function PaginationArrowLeftIcon({ className }: PaginationArrowLeftIconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M15.8333 10H4.16663M4.16663 10L9.16663 15M4.16663 10L9.16663 5"
        stroke="currentColor"
        strokeWidth="1.67"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
