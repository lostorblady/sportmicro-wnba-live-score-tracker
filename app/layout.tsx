import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'WNBA Live Score Tracker with Sportmicro API',
  description: 'Developer-focused WNBA live scores built with Next.js and Sportmicro.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
