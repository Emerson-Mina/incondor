import type { Metadata, Viewport } from 'next';
import { Saira } from 'next/font/google';
import Link from 'next/link';
import { COMPANY, SITE_URL } from '@/lib/site';
import Arrow from '@/components/Arrow';
import Footer from '@/components/Footer';
import MainNav from '@/components/MainNav';
import MobileNav from '@/components/MobileNav';
import { NAV } from '@/lib/nav';
import './globals.css';

// Tipografía única de marca: Saira (cuadrada, redondeada, itálica), la más cercana al logotipo INCONDOR.
// Toda la página la usa; --font-body y --font-mono apuntan a ella en globals.css.
const display = Saira({ subsets: ['latin'], style: ['normal', 'italic'], axes: ['wdth'], variable: '--font-display', display: 'swap' });


export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Incondor S.A.S | Transporte de carga en Villavicencio y el Meta',
    template: '%s | Incondor S.A.S',
  },
  description: COMPANY.description,
  keywords: [
    'transporte de carga Villavicencio', 'volquetas Villavicencio', 'volqueta doble troque', 'carro tanque agua Meta',
    'cama baja maquinaria', 'transporte de agregados', 'mezcla asfáltica', 'tractocamión fertilizantes', 'Incondor',
  ],
  applicationName: COMPANY.name,
  authors: [{ name: COMPANY.name }],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'es_CO',
    siteName: COMPANY.name,
    title: 'Incondor S.A.S | Transporte de carga en Villavicencio',
    description: COMPANY.description,
    url: '/',
    images: [{ url: '/logo.png', width: 640, height: 305, alt: 'Incondor S.A.S' }],
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
  icons: { icon: '/favicon.png', apple: '/apple-touch-icon.png' },
};

export const viewport: Viewport = { themeColor: '#090c0f', colorScheme: 'dark', width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CO" className={display.variable}>
      <body>
        <a className="skip" href="#contenido">Saltar al contenido</a>
        <header className="site-header">
          <div className="container header-row">
            <Link href="/" className="brand" aria-label="Incondor S.A.S, inicio">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo-light-notag.png" srcSet="/logo-light-notag.png 1x, /logo-light-notag-hd.png 2x" alt="Incondor S.A.S" width={130} height={56} />
            </Link>
            <MainNav groups={NAV} />
            <div className="header-actions">
              <a className="btn btn-primary btn-sm" href={COMPANY.whatsapp[0].href} target="_blank" rel="noopener noreferrer">
                Cotizar <Arrow />
              </a>
              <MobileNav groups={NAV} />
            </div>
          </div>
        </header>
        <main id="contenido">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
