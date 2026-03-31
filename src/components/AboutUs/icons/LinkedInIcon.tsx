interface LinkedInIconProps {
  className?: string;
  size?: number;
}

export default function LinkedInIcon({ className, size = 20 }: LinkedInIconProps) {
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
        d="M5.07143 18.3333H1.69048V7.12698H5.07143V18.3333ZM3.37698 5.63492C2.33333 5.63492 1.5 4.78571 1.5 3.74206C1.5 2.69841 2.33333 1.87698 3.37698 1.87698C4.42063 1.87698 5.25397 2.71032 5.25397 3.74206C5.25397 4.79762 4.42063 5.63492 3.37698 5.63492ZM18.4921 18.3333H15.1111V12.8889C15.1111 11.6508 15.0873 10.0635 13.3929 10.0635C11.6746 10.0635 11.4127 11.4127 11.4127 12.7937V18.3333H8.02381V7.12698H11.2698V8.61905H11.3175C11.754 7.79365 12.8095 6.92063 14.4048 6.92063C17.7937 6.92063 18.4921 9.13492 18.4921 12.0397V18.3333Z"
        fill="#667085"
      />
    </svg>
  );
}
