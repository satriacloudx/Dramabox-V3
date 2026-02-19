import Link from 'next/link';
import { Film } from 'lucide-react';

export default function Footer() {
  const genres = ['Romance', 'Action', 'Comedy', 'Drama', 'Fantasy', 'Historical'];
  
  return (
    <footer className="bg-dark-surface border-t border-gray-800 mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Film className="w-8 h-8 text-primary" />
              <span className="text-2xl font-bold gradient-text">DramaKu</span>
            </Link>
            <p className="text-gray-400 text-sm">
              Platform streaming drama Cina terbaik dengan ribuan episode dan subtitle Indonesia.
              Tonton drama favoritmu kapan saja, di mana saja.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Navigasi</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="text-gray-400 hover:text-primary transition-colors">Beranda</Link></li>
              <li><Link href="/category" className="text-gray-400 hover:text-primary transition-colors">Kategori</Link></li>
              <li><Link href="/ranking" className="text-gray-400 hover:text-primary transition-colors">Peringkat</Link></li>
              <li><Link href="/new-releases" className="text-gray-400 hover:text-primary transition-colors">Terbaru</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Genre Populer</h3>
            <div className="flex flex-wrap gap-2">
              {genres.map((genre) => (
                <span
                  key={genre}
                  className="px-3 py-1 bg-dark-elevated rounded-full text-sm text-gray-400 hover:text-primary transition-colors cursor-pointer"
                >
                  {genre}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} DramaKu. Semua hak dilindungi.</p>
        </div>
      </div>
    </footer>
  );
}
