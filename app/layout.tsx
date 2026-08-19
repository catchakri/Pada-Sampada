import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'పద సంపద (PadaSampada) - కొత్త భావనలకు తెలుగు పదాల సృష్టి',
  description: 'A crowd-sourced Telugu coined-words dictionary for modern concepts and technologies. Coined words, community upvoting, and open linguistic data.',
  openGraph: {
    title: 'పద సంపద (PadaSampada) - Telugu Coined Words Dictionary',
    description: 'కొత్త భావనలకు తెలుగు పదాల సృష్టి - A crowd-sourced platform for Telugu coined words.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="te" className="scroll-smooth">
      <body suppressHydrationWarning className="min-h-screen bg-[#FDF8F0] text-[#2D2319] antialiased selection:bg-[#8B1E1E] selection:text-white">
        {children}
      </body>
    </html>
  );
}
