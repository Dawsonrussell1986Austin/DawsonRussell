import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';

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
      { url: '/headshot.jpg', type: 'image/jpeg' },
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
        <Script src="/measure.js" strategy="afterInteractive" />
      </body>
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
    </html>
  );
}
