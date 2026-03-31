import '@/_styles/globals.scss';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Header from '@/components/Common/Header/Header';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Untitled UI',
    template: '%s | Untitled UI',
  },
  description: 'A modern product built with Untitled UI.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
