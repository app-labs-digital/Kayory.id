import { assetPath } from '@/data/asset-path';
import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';

const grotesk = localFont({
  src: '../../public/fonts/space-variable.ttf',
  weight: '300 700',
  variable: '--font-grotesk',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Kayory.id — Small Things. Big Personality.',
  description:
    'Kayory.id: keychain rubber, acrylic dan enamel; patch rubber, tatami, cameleon dan velcro; label rubber, coaster, magnet, serta pin custom.',
  applicationName: 'Kayory.id',
  openGraph: {
    title: 'Kayory.id — A little piece of you.',
    description:
      'Keychain, patch, label rubber, coaster, magnet, dan pin. Jelajahi pilihan merchandise custom Kayory.id.',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: assetPath('/brand/favicon.svg'),
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // Browser translation can change lang/class before React hydrates.
    // Limit this exception to the document element; keep child checks enabled.
    <html lang="en" className={grotesk.variable} suppressHydrationWarning>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
