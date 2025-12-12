import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

// Optional: Use a custom font (Tailwind-compatible)
const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'NFC Interactive Card Deck',
  description: 'Phygital experience - swipe through 60 digital cards',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.className}>
      <body>{children}</body>
    </html>
  );
}