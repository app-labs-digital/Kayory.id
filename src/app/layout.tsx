import { assetPath } from '@/data/asset-path';
import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';

const grotesk = localFont({
  src: '../../public/fonts/space-variable.woff2',
  weight: '300 700',
  variable: '--font-grotesk',
  display: 'swap',
});

const resetOnReload = `(() => {
  if (performance.getEntriesByType('navigation')[0]?.type !== 'reload') return;
  const originalRestoration = history.scrollRestoration;
  history.scrollRestoration = 'manual';
  if (location.hash) history.replaceState(history.state, '', location.pathname + location.search);
  const reset = () => window.scrollTo({top: 0, left: 0, behavior: 'instant'});
  reset();
  const userIntent = ['pointerdown', 'touchstart', 'wheel', 'keydown', 'popstate'];
  let interrupted = false;
  const resumeRestoration = () => {
    interrupted = true;
    history.scrollRestoration = originalRestoration;
    for (const event of userIntent) removeEventListener(event, resumeRestoration);
  };
  for (const event of userIntent) addEventListener(event, resumeRestoration, {passive: true});
  addEventListener('pageshow', () => {
    requestAnimationFrame(() => requestAnimationFrame(() => { if (!interrupted) reset(); }));
  }, {once: true});
})();`;

export const metadata: Metadata = {
  title: 'Kayory.id',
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
      <head><script dangerouslySetInnerHTML={{ __html: resetOnReload }} /></head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
