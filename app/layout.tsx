import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';

const cormorant = localFont({
  src: './fonts/cormorant-garamond/variable.woff2',
  weight: '300 600',
  style: 'normal',
  variable: '--font-cormorant',
  display: 'swap',
});

const montserrat = localFont({
  src: './fonts/montserrat/variable.woff2',
  weight: '300 700',
  style: 'normal',
  variable: '--font-montserrat',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Purslane Queen',
    template: '%s | Purslane Queen',
  },
  description: 'A flower garden journal and photo gallery: blooms, borders, and everything growing.',
  authors: [{ name: 'Purslane Queen' }],
  creator: 'Purslane Queen',
  publisher: 'Purslane Queen',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://purslanequeen.com'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    title: 'Purslane Queen',
    description: 'A flower garden journal and photo gallery: blooms, borders, and everything growing.',
    siteName: 'Purslane Queen',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Purslane Queen',
    description: 'A flower garden journal and photo gallery.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${cormorant.variable} ${montserrat.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
