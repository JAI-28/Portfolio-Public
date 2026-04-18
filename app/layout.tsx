import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import Script from 'next/script';
import './globals.css';

export const metadata: Metadata = {
  title: 'Jayasai Nagarajan',
  description:
    'Full-Stack Development | React | NodeJs | Express | Mongodb | Bootstrap | Tailwind',
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    type: 'website',
    url: 'https://jayasai-nagarajan.site/',
    title: 'Jayasai Nagarajan',
    description:
      'Full-Stack Development | React | NodeJs | Express | Mongodb | Bootstrap | Tailwind',
    images: [
      {
        url: 'https://jayasai-nagarajan.site/jayasai_nagarajan.png',
        width: 1200,
        height: 630,
        alt: 'Jayasai Nagarajan',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: 'https://jayasai-nagarajan.site/',
    title: 'Jayasai Nagarajan',
    description:
      'Full-Stack Development | React | NodeJs | Express | Mongodb | Bootstrap | Tailwind',
    images: ['https://jayasai-nagarajan.site/jayasai_nagarajan.png'],
  },
};

import { Toaster } from '@/components/ui/toaster';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <Script
          src="https://www.google.com/recaptcha/enterprise.js?render=6LeKQ74sAAAAAORoko81P1mGmULryo1rmau8NJUn"
          strategy="beforeInteractive"
        />
      </head>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
