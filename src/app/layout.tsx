import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MobileNav from '@/components/MobileNav';

export const metadata: Metadata = {
  title: 'DramaKu - Streaming Drama Cina Terbaik',
  description: 'Tonton drama Cina terbaru dan terpopuler dengan subtitle Indonesia. Ribuan episode drama tersedia gratis.',
  keywords: 'drama cina, streaming drama, drama asia, subtitle indonesia',
  openGraph: {
    title: 'DramaKu - Streaming Drama Cina Terbaik',
    description: 'Tonton drama Cina terbaru dan terpopuler dengan subtitle Indonesia',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <MobileNav />
      </body>
    </html>
  );
}
