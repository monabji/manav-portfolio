import type { Metadata } from 'next';

import { BootScreen } from '@/components/boot-screen';
import { DesktopShell } from '@/components/desktop-shell';
import { DesktopSettingsProvider } from '@/components/desktop-settings';
import { publicPath } from '@/lib/public-path';
import { siteOpenGraph } from '@/lib/site-metadata';

import { DesktopExtras } from '@/components/desktop-extras';
import './tokens.css';
import './globals.css';
import './windows7.css';
import '7.css/dist/gui/window.css';
import '7.css/dist/gui/scrollbar.css';
import './explorer.css';
import './desktop-theme.css';
import './sticky-notes.css';
import './taskbar-clock.css';
import './aero-updates.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://monabji.github.io/manav-portfolio/'),
  title: {
    default: "Manav's portfolio",
    template: "%s - Manav's portfolio",
  },
  description:
    'The portfolio of Manav Bhavin Soni - student, 3D designer, game developer, and builder.',
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: publicPath('/favicon.png'),
  },
  openGraph: siteOpenGraph,
  twitter: {
    card: 'summary_large_image',
    title: "Manav's portfolio",
    description:
      'The portfolio of Manav Bhavin Soni - student, 3D designer, game developer, and builder.',
    images: ['/og.png?v=portfolio'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <BootScreen />
        <DesktopSettingsProvider>
          <DesktopExtras>
            <DesktopShell>{children}</DesktopShell>
          </DesktopExtras>
        </DesktopSettingsProvider>
      </body>
    </html>
  );
}
