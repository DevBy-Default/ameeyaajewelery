import './globals.css';
import type { Metadata } from 'next';
import { Playfair_Display, Poppins } from 'next/font/google';
import { Toaster } from '@/components/ui/sonner';
import { CartProvider } from '@/lib/cart-context';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700', '800', '900'],
});

const poppins = Poppins({
  variable: '--font-poppins',
  subsets: ['latin'],
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://ameeyaa.com'),
  title: {
    default: 'Ameeyaa Jewelery | Luxury Handcrafted Jewelry',
    template: '%s | Ameeyaa Jewelery',
  },
  description: 'Discover exquisite handcrafted jewelry at Ameeyaa. Shop luxury necklaces, rings, bracelets, earrings, and more. Timeless elegance for every occasion.',
  keywords: ['jewelry', 'luxury jewelry', 'gold jewelry', 'diamond jewelry', 'necklaces', 'rings', 'bracelets', 'earrings', 'handcrafted', 'Ameeyaa'],
  authors: [{ name: 'Ameeyaa Jewelery' }],
  creator: 'Ameeyaa Jewelery',
  publisher: 'Ameeyaa Jewelery',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://ameeyaa.com',
    siteName: 'Ameeyaa Jewelery',
    title: 'Ameeyaa Jewelery | Luxury Handcrafted Jewelry',
    description: 'Discover exquisite handcrafted jewelry at Ameeyaa. Shop luxury necklaces, rings, bracelets, earrings, and more.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Ameeyaa Jewelery - Luxury Handcrafted Jewelry',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ameeyaa Jewelery | Luxury Handcrafted Jewelry',
    description: 'Discover exquisite handcrafted jewelry at Ameeyaa.',
    images: ['/og-image.jpg'],
    creator: '@ameeyaa',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${poppins.variable}`}>
      <body className="font-body antialiased bg-white text-charcoal min-h-screen">
        <CartProvider>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow">{children}</main>
            <Footer />
          </div>
          <Toaster position="top-right" richColors closeButton />
        </CartProvider>
      </body>
    </html>
  );
}
