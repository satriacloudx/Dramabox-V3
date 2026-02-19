import Link from 'next/link';
import Image from 'next/image';
import { Play } from 'lucide-react';
import { getDramaId, getDramaTitle, getDramaCover, getDramaTags, getEpisodeCount, getDramaViews, formatViews } from '@/lib/utils';

interface DramaCardProps {
  drama: any;
  rank?: number;
  showRank?: boolean;
}

export default function DramaCard({ drama, rank, showRank = false }: DramaCardProps) {
  const dramaId = getDramaId(drama);
  const title = getDramaTitle(drama);
  const cover = getDramaCover(drama);
  const tags = getDramaTags(drama);
  const episodeCount = getEpisodeCount(drama);
  const views = getDramaViews(drama);

  const getRankBadgeColor = (rank: number) => {
    if (rank === 1) return 'bg-gradient-to-br from-yellow-400 to-yellow-600';
    if (rank === 2) return 'bg-gradient-to-br from-gray-300 to-gray-500';
    if (rank === 3) return 'bg-gradient-to-br from-orange-400 to-orange-600';
    return 'bg-dark-card';
  };

  return (
    <Link href={`/drama/${dramaId}`} className="group block">
      <div className="relative aspect-drama rounded-lg overflow-hidden bg-dark-elevated">
        <Image
          src={cover}
          alt={title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-110"
          sizes="(max-width: 768px) 160px, 192px"
        />
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-12 h-12 rounded-full bg-primary/90 flex items-center justify-center">
              <Play className="w-6 h-6 fill-white" />
            </div>
          </div>
        </div>

        {showRank && rank && (
          <div className={`absolute top-2 left-2 w-8 h-8 ${getRankBadgeColor(rank)} rounded-full flex items-center justify-center font-bold text-sm shadow-lg`}>
            {rank}
          </div>
        )}

        {tags.length > 0 && (
          <div className="absolute top-2 right-2 px-2 py-1 bg-black/70 backdrop-blur-sm rounded text-xs">
            {tags[0]}
          </div>
        )}

        {episodeCount > 0 && (
          <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/70 backdrop-blur-sm rounded text-xs">
            {episodeCount} EP
          </div>
        )}
      </div>

      <div className="mt-2">
        <h3 className="font-medium line-clamp-2 group-hover:text-primary transition-colors">
          {title}
        </h3>
        {views > 0 && (
          <p className="text-sm text-gray-400 mt-1">{formatViews(views)} views</p>
        )}
      </div>
    </Link>
  );
}
