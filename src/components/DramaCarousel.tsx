'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import DramaCard from './DramaCard';

interface DramaCarouselProps {
  title: string;
  dramas: any[];
  viewAllHref?: string;
  showRank?: boolean;
}

export default function DramaCarousel({ title, dramas, viewAllHref, showRank = false }: DramaCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 400;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  if (!dramas || dramas.length === 0) return null;

  return (
    <section className="mb-12">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold">{title}</h2>
        <div className="flex items-center gap-2">
          {viewAllHref && (
            <Link href={viewAllHref} className="text-primary hover:underline mr-4">
              Lihat Semua
            </Link>
          )}
          <button
            onClick={() => scroll('left')}
            className="p-2 bg-dark-elevated hover:bg-dark-card rounded-full transition-colors"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="p-2 bg-dark-elevated hover:bg-dark-card rounded-full transition-colors"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto hide-scrollbar snap-x pb-4"
      >
        {dramas.map((drama, index) => (
          <div key={index} className="flex-shrink-0 w-40 md:w-48 snap-start">
            <DramaCard drama={drama} rank={showRank ? index + 1 : undefined} showRank={showRank} />
          </div>
        ))}
      </div>
    </section>
  );
}
