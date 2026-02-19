import Link from 'next/link';
import { Home, Search } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        <div className="mb-8">
          <h1 className="text-9xl font-bold gradient-text mb-4">404</h1>
          <h2 className="text-3xl font-semibold mb-2">Halaman Tidak Ditemukan</h2>
          <p className="text-gray-400 text-lg">
            Maaf, halaman yang Anda cari tidak dapat ditemukan.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="flex items-center justify-center gap-2 px-6 py-3 bg-primary hover:bg-primary/90 rounded-lg font-semibold transition-colors"
          >
            <Home className="w-5 h-5" />
            Kembali ke Beranda
          </Link>

          <Link
            href="/search"
            className="flex items-center justify-center gap-2 px-6 py-3 bg-dark-elevated hover:bg-dark-card rounded-lg font-semibold transition-colors"
          >
            <Search className="w-5 h-5" />
            Cari Drama
          </Link>
        </div>
      </div>
    </div>
  );
}
