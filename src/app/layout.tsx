import type { Metadata, Viewport } from 'next';
import { Merriweather, Plus_Jakarta_Sans } from 'next/font/google';
import { getSiteUrl, SITE_NAME } from '@/lib/constants';
import './globals.css';

const merriweather = Merriweather({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-merriweather',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const siteUrl = getSiteUrl();
const mediaOrigin = `https://${process.env.NEXT_PUBLIC_MEDIA_HOSTNAME || 'media.claudiacakes.site'}`;

export const viewport: Viewport = {
  themeColor: '#FAF9F6',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${SITE_NAME} | Pastelería en Ventanilla, Lima`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    'Claudia Cakes — Tortas y cupcakes personalizados en Ventanilla y en todo Lima. Hechos con amor y detalles únicos para cumpleaños, bodas y celebraciones.',
  keywords: [
    'tortas personalizadas en ventanilla',
    'tortas en ventanilla',
    'cupcakes en ventanilla',
    'pastelería en ventanilla',
    'tortas personalizadas lima',
    'Claudia Cakes',
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'es_PE',
    url: siteUrl,
    siteName: SITE_NAME,
    title: `${SITE_NAME} | Tortas y cupcakes personalizados en Ventanilla, Lima`,
    description:
      'Tortas y cupcakes personalizados hechos a pedido con detalles únicos en Ventanilla y todo Lima.',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_NAME} | Pastelería en Ventanilla, Lima`,
    description:
      'Tortas y cupcakes personalizados hechos a pedido con detalles únicos en Ventanilla y todo Lima.',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${merriweather.variable} ${plusJakartaSans.variable}`}>
      <head>
        <link rel="preconnect" href={mediaOrigin} crossOrigin="anonymous" />
        <link rel="dns-prefetch" href={mediaOrigin} />
      </head>
      <body className="min-h-screen flex flex-col bg-cream text-ink">{children}</body>
    </html>
  );
}
