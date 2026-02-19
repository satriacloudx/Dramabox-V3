'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Lock, ChevronDown, ChevronUp } from 'lucide-react';
import { getEpisodeIndex, getEpisodeName, isEpisodeLocked } from '@/lib/utils';

interface EpisodeListProps {
  episodes: any[];
  dramaId: string;
  currentEpisode?: number;
}

export default function EpisodeList({ episodes, dramaId, currentEpisode }: EpisodeListProps) {
  const [expanded, setExpanded] = useState(episodes.length <= 20);
  const displayEpisodes = expanded ? episodes : episodes.slice(0, 20);

  return (
    <div>
      <h3 className="text-xl font-semibold mb-4">Daftar Episode</h3>
      
      <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-2 mb-4">
        {displayEpisodes.map((episode, index) => {
          const episodeIndex = getEpisodeIndex(episode);
          const episodeName = getEpisodeName(episode);
          const locked = isEpisodeLocked(episode);
          const isCurrent = currentEpisode !== undefined && episodeIndex === currentEpisode;

          return (
            <Link
              key={index}
              href={`/watch/${dramaId}/${episodeIndex}`}
              className={`relative aspect-square flex items-center justify-center rounded-lg font-semibold transition-all ${
                isCurrent
                  ? 'bg-primary text-white glow'
                  : locked
                  ? 'bg-dark-elevated text-gray-500 cursor-not-allowed'
                  : 'bg-dark-elevated hover:bg-dark-card hover:text-primary'
              }`}
              onClick={(e) => locked && e.preventDefault()}
            >
              {locked && (
                <Lock className="absolute top-1 right-1 w-3 h-3" />
              )}
              {episodeIndex + 1}
            </Link>
          );
        })}
      </div>

      {episodes.length > 20 && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-2 mx-auto px-4 py-2 bg-dark-elevated hover:bg-dark-card rounded-lg transition-colors"
        >
          {expanded ? (
            <>
              <ChevronUp className="w-4 h-4" />
              Tampilkan Lebih Sedikit
            </>
          ) : (
            <>
              <ChevronDown className="w-4 h-4" />
              Tampilkan Semua ({episodes.length} Episode)
            </>
          )}
        </button>
      )}
    </div>
  );
}
