import type { Metadata } from 'next';
import { ReceiptView } from './ReceiptView';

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
  return <ReceiptView />;
}
