import type { Metadata } from 'next';
import { Manjari } from 'next/font/google';
import { ReceiptView } from './ReceiptView';

const manjari = Manjari({
  subsets: ['malayalam'],
  weight: ['400', '700'],
  display: 'swap',
  variable: '--receipt-malayalam-font',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://ceeyemmarinefoods.vercel.app'),
  title: 'Sales Receipt | Ceeyem Marine Foods',
  description: 'View and save your Ceeyem Marine Foods receipt in English and Malayalam.',
  robots: { index: false, follow: false },
  openGraph: {
    title: 'Ceeyem Marine Foods Receipt',
    description: 'View your bilingual sales receipt.',
  },
  twitter: {
    card: 'summary',
    title: 'Ceeyem Marine Foods Receipt',
    description: 'View your bilingual sales receipt.',
  },
};

export default function ReceiptPage() {
  return <ReceiptView fontClassName={manjari.variable} />;
}
