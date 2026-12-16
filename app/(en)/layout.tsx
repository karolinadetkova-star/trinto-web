import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/manrope';
import '../globals.css';

export const metadata: Metadata = {
  // Set NEXT_PUBLIC_SITE_URL to the live domain so canonical links and social previews are absolute.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  icons: { icon: '/favicon.svg' },
};

export const viewport: Viewport = { themeColor: '#0a0a0b' };

/** Root layout for the English pages. */
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
