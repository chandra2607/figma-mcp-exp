// Shared TypeScript types and interfaces

export interface NavLink {
  href: string;
  label: string;
}

export type ButtonVariant = 'primary' | 'secondary';

export interface SeoMetadata {
  title: string;
  description: string;
  ogImage?: string;
}
