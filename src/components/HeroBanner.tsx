'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Play, Info } from 'lucide-react';
import { getDramaId, getDramaTitle, getDramaCover, getDramaTags, getDramaDescription } from '@/lib/utils';

interface HeroBannerProps {
  dramas: any[];
}

export default function HeroBanner({ dramas }: HeroBannerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const topDramas = dramas.slice(0, 5);

  useEffect(() => {
    if (topDramas.length === 0) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % topDramas.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [topDramas.length]);

  if (topDramas.length === 0) return null;

  const currentDrama = topDramas[currentIndex];
  const dramaId = getDramaId(currentDrama);
  const title = getDramaTitle(currentDrama);
  const cover = getDramaCover(currentDrama);
  const tags = getDramaTags(currentDrama);
  const description = getDramaDescription(currentDrama);

  return (
    <div className="relative h-[70vh] overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={cover}
          alt={title}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent" />
      </div>

      <div className="relative container mx-auto px-4 h-full flex items-center">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 animate-fade-in">
            {title}
          </h1>
          
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {tags.slice(0, 3).map((tag, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-primary/20 border border-primary/50 rounded-full text-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          <p className="text-gray-300 text-lg mb-6 line-clamp-3">
            {description}
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href={`/drama/${dramaId}`}
              className="flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary/90 rounded-lg font-semibold transition-colors glow"
            >
              <Play className="w-5 h-5 fill-white" />
              Tonton Sekarang
            </Link>
            <Link
              href={`/drama/${dramaId}`}
              className="flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-lg font-semibold transition-colors"
            >
              <Info className="w-5 h-5" />
              Detail
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
        {topDramas.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentIndex ? 'bg-primary w-8' : 'bg-white/50'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
