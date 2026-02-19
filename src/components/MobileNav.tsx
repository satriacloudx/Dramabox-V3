'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Grid, Search, TrendingUp, Clock } from 'lucide-react';

export default function MobileNav() {
  const pathname = usePathname();
  const isWatchPage = pathname?.startsWith('/watch');

  if (isWatchPage) return null;

  const navItems = [
    { href: '/', icon: Home, label: 'Beranda' },
    { href: '/category', icon: Grid, label: 'Kategori' },
    { href: '/search', icon: Search, label: 'Cari' },
    { href: '/ranking', icon: TrendingUp, label: 'Peringkat' },
    { href: '/new-releases', icon: Clock, label: 'Terbaru' },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-dark-surface border-t border-gray-800 z-40">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center flex-1 h-full transition-colors ${
                isActive ? 'text-primary' : 'text-gray-400'
              }`}
            >
              <Icon className="w-5 h-5 mb-1" />
              <span className="text-xs">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
