import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { Header, Footer } from '@/components/field-notes/Chrome';
import './globals.css';
import './field-notes.css';

export const viewport: Viewport = { themeColor: '#301909', viewportFit: 'cover' };

export const metadata: Metadata = {
  metadataBase: new URL('https://www.dawsonrussell.com'),
  title: {
    default: 'Dawson Russell',
    template: '%s · Dawson Russell',
  },
  description:
    'I run RaiseLaunch, build apps, and make films in Austin, Texas.',
  alternates: { canonical: 'https://www.dawsonrussell.com/' },
  authors: [{name:'Dawson Russell',url:'https://www.dawsonrussell.com/about'}],
  robots: {index:true,follow:true,'max-image-preview':'large'},
  openGraph: {
    images: [{url:'/headshot.jpg',alt:'Dawson Russell'}],
    title: 'Dawson Russell',
    description:
      'Agency owner, app builder, and filmmaker based in Austin, Texas.',
    type: 'website',
    url: 'https://www.dawsonrussell.com/',
    siteName: 'Dawson Russell',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/headshot.jpg'],
    title: 'Dawson Russell',
    description: 'Agency owner, app builder, and filmmaker based in Austin, Texas.',
  },
  icons: {
    icon: [
      { url: '/hub-v1/assets/mark.svg', type: 'image/svg+xml' },
    ],
    apple: '/headshot.jpg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/hub-v1/assets/dm-sans.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/hub-v1/assets/cormorant-garamond.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Script src="/measure.js" strategy="afterInteractive" />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-V2FH4YZNRJ"
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-V2FH4YZNRJ');
          `}
        </Script>
      </body>
    </html>
  );
}
