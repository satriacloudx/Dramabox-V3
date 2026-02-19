'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import VideoPlayer from '@/components/VideoPlayer';
import { getVideoUrl, getDramaTitle, getEpisodeIndex, getEpisodeName, isEpisodeLocked } from '@/lib/utils';

interface WatchClientProps {
  videoData: any;
  episodes: any[];
  drama: any;
  dramaId: string;
  currentEpisode: number;
}

export default function WatchClient({
  videoData,
  episodes,
  drama,
  dramaId,
  currentEpisode,
}: WatchClientProps) {
  const router = useRouter();
  const videoUrl = getVideoUrl(videoData);
  const dramaTitle = getDramaTitle(drama);

  const handlePrevious = () => {
    if (currentEpisode > 0) {
      router.push(`/watch/${dramaId}/${currentEpisode - 1}`);
    }
  };

  const handleNext = () => {
    if (currentEpisode < episodes.length - 1) {
      router.push(`/watch/${dramaId}/${currentEpisode + 1}`);
    }
  };

  return (
    <div className="min-h-screen bg-black">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <VideoPlayer
              videoUrl={videoUrl}
              onPrevious={handlePrevious}
              onNext={handleNext}
              hasPrevious={currentEpisode > 0}
              hasNext={currentEpisode < episodes.length - 1}
            />

            <div className="p-4 bg-dark-surface">
              <h1 className="text-2xl font-bold mb-2">{dramaTitle}</h1>
              <p className="text-gray-400">Episode {currentEpisode + 1}</p>
            </div>
          </div>

          <div className="lg:w-80 bg-dark-surface">
            <div className="p-4">
              <h2 className="text-xl font-semibold mb-4">Daftar Episode</h2>
              <div className="space-y-2 max-h-[600px] overflow-y-auto">
                {episodes.map((episode, index) => {
                  const episodeIndex = getEpisodeIndex(episode);
                  const episodeName = getEpisodeName(episode);
                  const locked = isEpisodeLocked(episode);
                  const isCurrent = episodeIndex === currentEpisode;

                  return (
                    <Link
                      key={index}
                      href={`/watch/${dramaId}/${episodeIndex}`}
                      className={`block p-3 rounded-lg transition-colors ${
                        isCurrent
                          ? 'bg-primary text-white'
                          : locked
                          ? 'bg-dark-elevated text-gray-500 cursor-not-allowed'
                          : 'bg-dark-elevated hover:bg-dark-card'
                      }`}
                      onClick={(e) => locked && e.preventDefault()}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium">Episode {episodeIndex + 1}</span>
                        {locked && <span className="text-xs">🔒</span>}
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
