import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '../globals.css';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { locales } from '@/i18n/config';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'AG Auto Serwis - Warsztat samochodowy Olsztyn',
  description: 'Profesjonalny warsztat samochodowy AG Auto Serwis w Olsztynie. Serwis mechaniczny, gwarancyjny i pogwarancyjny.',
  keywords: ['warsztat samochodowy', 'serwis mechaniczny', 'Olsztyn', 'naprawa aut', 'AG Auto Serwis'],
  authors: [{ name: 'AG Auto Serwis' }],
  openGraph: {
    title: 'AG Auto Serwis - Warsztat samochodowy Olsztyn',
    description: 'Profesjonalny warsztat samochodowy w Olsztynie',
    type: 'website',
    locale: 'pl_PL',
  },
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  if (!locales.includes(locale as any)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale}>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <meta name="theme-color" content="#0D0D0D" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "AutoRepair",
              "name": "AG Auto Serwis",
              "image": "/favicon.svg",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Mstowska 50",
                "addressLocality": "Olsztyn",
                "postalCode": "42-256",
                "addressRegion": "śląskie",
                "addressCountry": "PL"
              },
              "telephone": "+48609901945",
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 50.75089,
                "longitude": 19.26921
              },
              "openingHours": "Mo-Fr 08:00-18:00",
              "priceRange": "$$"
            })
          }}
        />
      </head>
      <body className={`${inter.className} bg-background text-white antialiased`}>
        <NextIntlClientProvider messages={messages}>
          <Header />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
