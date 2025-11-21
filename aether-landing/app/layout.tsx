import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AetherAI | Sovereign American Compute',
  description: 'CMMC-compliant hyperscale data centers. Built in the Midwest. Owned by Americans. Cryptographically proven.',
  keywords: 'sovereign compute, CMMC, data sovereignty, hyperscale, defense contractors',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
