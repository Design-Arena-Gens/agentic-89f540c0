import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'PulseWave — Professional Music Distribution',
    template: '%s — PulseWave',
  },
  description: 'Distribute your music to Spotify, Apple Music, TikTok, and more with transparent pricing and real-time analytics.',
  keywords: ['music distribution', 'spotify', 'apple music', 'tiktok', 'artists', 'label'],
  metadataBase: new URL('https://agentic-89f540c0.vercel.app'),
  openGraph: {
    title: 'PulseWave — Professional Music Distribution',
    description: 'Release music everywhere. Keep your rights. Get paid fast.',
    url: 'https://agentic-89f540c0.vercel.app',
    siteName: 'PulseWave',
    images: [
      { url: '/og.png', width: 1200, height: 630, alt: 'PulseWave' }
    ],
    locale: 'en_US',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PulseWave — Professional Music Distribution',
    images: ['/og.png']
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
