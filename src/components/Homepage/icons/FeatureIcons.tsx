interface FeatureIconProps {
  icon: string;
  className?: string;
}

export function FeatureIcon({ icon, className }: FeatureIconProps) {
  switch (icon) {
    case 'mail':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M3 7.75C3 6.78 3.78 6 4.75 6H19.25C20.22 6 21 6.78 21 7.75V16.25C21 17.22 20.22 18 19.25 18H4.75C3.78 18 3 17.22 3 16.25V7.75Z" stroke="currentColor" strokeWidth="1.67" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M3.5 7L11.04 12.28C11.64 12.7 12.36 12.7 12.96 12.28L20.5 7" stroke="currentColor" strokeWidth="1.67" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'bar-chart-2':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M18 20V10M12 20V4M6 20V14" stroke="currentColor" strokeWidth="1.67" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'zap':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M13 2L4 14H11L10 22L19 10H12L13 2Z" stroke="currentColor" strokeWidth="1.67" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'smile':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M22 12C22 17.52 17.52 22 12 22C6.48 22 2 17.52 2 12C2 6.48 6.48 2 12 2C17.52 2 22 6.48 22 12Z" stroke="currentColor" strokeWidth="1.67" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8 14.5C8.8 15.83 10.25 16.67 12 16.67C13.75 16.67 15.2 15.83 16 14.5" stroke="currentColor" strokeWidth="1.67" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M9 9.5H9.01M15 9.5H15.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'command':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M8 9V7C8 5.34 6.66 4 5 4C3.34 4 2 5.34 2 7C2 8.66 3.34 10 5 10H7V14H5C3.34 14 2 15.34 2 17C2 18.66 3.34 20 5 20C6.66 20 8 18.66 8 17V15H12V17C12 18.66 13.34 20 15 20C16.66 20 18 18.66 18 17C18 15.34 16.66 14 15 14H13V10H15C16.66 10 18 8.66 18 7C18 5.34 16.66 4 15 4C13.34 4 12 5.34 12 7V9H8Z" stroke="currentColor" strokeWidth="1.67" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8 10H12V14H8V10Z" stroke="currentColor" strokeWidth="1.67" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'message-circle':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M7 18L3 21V7C3 5.9 3.9 5 5 5H19C20.1 5 21 5.9 21 7V15C21 16.1 20.1 17 19 17H8.5" stroke="currentColor" strokeWidth="1.67" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
          <path d="M12 8V12M12 16H12.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}
