import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/manrope';
import './globals.css';

export const metadata: Metadata = {
  // Set NEXT_PUBLIC_SITE_URL to the live domain so social previews get absolute image links.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  title: 'Trinto · Asset tokenization & blockchain infrastructure',
  description: 'We structure and build the issuance of tokenized assets under EU rules, and build the networks, nodes and custody they run on.',
  openGraph: {
    title: 'Trinto',
    description: 'Asset tokenization & blockchain infrastructure',
    images: ['/brand/trinto-lockup.jpg'],
  },
  icons: { icon: '/favicon.svg' },
};

export const viewport: Viewport = { themeColor: '#0a0a0b' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
