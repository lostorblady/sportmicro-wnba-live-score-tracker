import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Courtside — WNBA Scoreboard',
  description: 'Your courtside companion. Explore a sample WNBA scoreboard, follow matchups, and keep your favorites close.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
