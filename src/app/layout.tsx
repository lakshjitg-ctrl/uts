import type { Metadata } from 'next';
import { Roboto, Noto_Sans_Devanagari } from 'next/font/google';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-roboto',
});

const notoSansDevanagari = Noto_Sans_Devanagari({
  subsets: ['devanagari'],
  weight: ['400', '700'],
  variable: '--font-noto-sans-devanagari',
})

export const metadata: Metadata = {
  title: 'UTS Demo',
  description: 'A demo replicating the Indian Railways UTS app.',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${roboto.variable} ${notoSansDevanagari.variable}`}>
      <body className="font-body antialiased bg-muted/40">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
