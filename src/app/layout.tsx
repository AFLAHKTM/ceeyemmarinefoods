import type { Metadata, Viewport } from 'next';
import { Inter, Space_Grotesk, Fraunces, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import { UIProvider } from '@/context/UIContext';
import { CartDrawer } from '@/components/ui/CartDrawer';
import { CheckoutModal } from '@/components/ui/CheckoutModal';
import { SearchModal } from '@/components/ui/SearchModal';
import { MobileMenu } from '@/components/layout/MobileMenu';
import { ProductDetailModal } from '@/components/shop/ProductDetailModal';
import { StickyMobileBar } from '@/components/ui/StickyMobileBar';
import { CustomCursor } from '@/components/motion/CustomCursor';
import { BrandLoader } from '@/components/motion/BrandLoader';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Ceeyem Marine Foods | Fresh From The Sea, Prepared For Modern Life',
  description:
    'Contemporary seafood and marine-foods brand. Premium wild-harvested tiger prawns, king seer fish, tender calamari, mud crabs, and chef-crafted ready-to-cook kits delivered unbroken at -18°C.',
  keywords: [
    'Ceeyem Marine Foods',
    'premium seafood',
    'fresh seafood online',
    'frozen seafood delivery',
    'black tiger prawns',
    'king seer fish',
    'surmai steaks',
    'cleaned squid rings',
    'mud crab',
    'wholesale seafood',
    'cold chain seafood delivery',
  ],
  authors: [{ name: 'Ceeyem Marine Foods' }],
  openGraph: {
    title: 'Ceeyem Marine Foods | Fresh From The Sea',
    description:
      'A premium modern marine-food brand delivering exceptional ocean catches with freshness, hygiene, and convenience.',
    url: 'https://ceeyme.com',
    siteName: 'Ceeyem Marine Foods',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1559742811-822873691df8?auto=format&fit=crop&w=1200&q=80',
        width: 1200,
        height: 630,
        alt: 'Ceeyem Marine Foods - Premium Seafood',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ceeyem Marine Foods | Fresh From The Sea',
    description:
      'A modern, trustworthy seafood brand delivering restaurant-grade marine foods with strict cold-chain integrity.',
    images: ['https://images.unsplash.com/photo-1559742811-822873691df8?auto=format&fit=crop&w=1200&q=80'],
  },
};

export const viewport: Viewport = {
  themeColor: '#09090B',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Ceeyem Marine Foods',
    url: 'https://ceeyme.com',
    logo: 'https://ceeyme.com/logo.png',
    description: 'A contemporary marine-food brand delivering fresh, hygienic, and responsibly caught seafood.',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+91-1800-233963',
      contactType: 'customer service',
      areaServed: 'IN',
      availableLanguage: ['en', 'hi'],
    },
    sameAs: [
      'https://instagram.com/ceeymemarine',
      'https://facebook.com/ceeymemarine',
    ],
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${fraunces.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-bucks-dark text-bucks-cream min-h-screen flex flex-col font-sans selection:bg-bucks-orange selection:text-bucks-dark">
        <CustomCursor />
        <CartProvider>
          <UIProvider>
            <BrandLoader />
            {children}
            <ProductDetailModal />
            <CartDrawer />
            <CheckoutModal />
            <SearchModal />
            <MobileMenu />
            <StickyMobileBar />
          </UIProvider>
        </CartProvider>
      </body>
    </html>
  );
}
