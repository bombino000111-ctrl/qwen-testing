import '@/styles/globals.css';
import { Inter_Tight, Inter, Courier_Prime } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const interTight = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

const courierPrime = Courier_Prime({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata = {
  title: {
    default: 'Stationery Co.',
    template: '%s | Stationery Co.',
  },
  description: 'Premium wholesale and retail stationery for professionals and businesses.',
};

export default function RootLayout({ children }) {
  return (
    <html 
      lang="en" 
      className={`${interTight.variable} ${inter.variable} ${courierPrime.variable}`}
    >
      <body className="font-body bg-warmcream text-deepcharcoal antialiased min-h-screen flex flex-col">
        <Header />
        <main id="main-content" className="flex-grow">
          {children}
        </main>
        <Footer />
        
        {/* Paper texture overlay */}
        <div className="paper-texture fixed inset-0 pointer-events-none z-50" />
      </body>
    </html>
  );
}
