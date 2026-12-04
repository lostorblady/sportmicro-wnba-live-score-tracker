import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Courtside — WNBA Scoreboard',
  description: 'Your courtside companion. Explore a sample WNBA scoreboard, follow matchups, and keep your favorites close.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `
          (() => {
            let theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
            try {
              const saved = localStorage.getItem('courtside-theme');
              if (saved === 'dark' || saved === 'light') theme = saved;
            } catch {}
            document.documentElement.dataset.theme = theme;
          })();
        ` }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
