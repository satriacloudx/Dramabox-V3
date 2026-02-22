import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Play, Heart, Share2, Film } from 'lucide-react';
import { api } from '@/lib/api';
import {
  extractList,
  getDramaTitle,
  getDramaCover,
  getDramaTags,
  getDramaDescription,
  getEpisodeCount,
  getDramaViews,
  getDramaStatus,
  formatViews,
} from '@/lib/utils';
import EpisodeList from '@/components/EpisodeList';
import DramaCarousel from '@/components/DramaCarousel';

export const revalidate = 300;

interface PageProps {
  params: { id: string };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  try {
    const data = await api.getChapters(params.id);
    const drama = data.data || data;
    const title = getDramaTitle(drama);
    const description = getDramaDescription(drama);

    return {
      title: `${title} - DramaKu`,
      description,
      openGraph: {
        title,
        description,
      },
    };
  } catch {
    return {
      title: 'Drama - DramaKu',
    };
  }
}

export default async function DramaDetailPage({ params }: PageProps) {
  try {
    const [chaptersData, relatedData] = await Promise.all([
      api.getChapters(params.id),
      api.getForYou(1).catch(() => ({ data: [] })),
    ]);

    // Debug: Log data structure
    console.log('Chapters Data:', JSON.stringify(chaptersData, null, 2));

    const drama = chaptersData.data || chaptersData;
    const episodes = extractList(chaptersData);
    const relatedDramas = extractList(relatedData).slice(0, 10);

    const title = getDramaTitle(drama);
    const cover = getDramaCover(drama);
    const tags = getDramaTags(drama);
    const description = getDramaDescription(drama);
    const episodeCount = getEpisodeCount(drama) || episodes.length;
    const views = getDramaViews(drama);
    const status = getDramaStatus(drama);

    // Debug: Log extracted values
    console.log('Extracted values:', { title, cover, description, episodeCount, status });

    return (
      <div className="pt-16 min-h-screen">
        <div className="relative">
          <div className="absolute inset-0 h-96">
            {cover && (
              <Image
                src={cover}
                alt={title || 'Drama'}
                fill
                className="object-cover blur-2xl opacity-30"
                sizes="100vw"
                onError={(e) => {
                  console.error('Background image failed to load:', cover);
                  e.currentTarget.style.display = 'none';
                }}
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-dark-bg" />
          </div>

          <div className="relative container mx-auto px-4 py-12">
            <div className="flex flex-col md:flex-row gap-8">
              <div className="w-full md:w-80 flex-shrink-0">
                <div className="relative aspect-drama rounded-lg overflow-hidden shadow-2xl bg-dark-elevated">
                  {cover ? (
                    <Image
                      src={cover}
                      alt={title || 'Drama'}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 320px"
                      priority
                      onError={(e) => {
                        console.error('Cover image failed to load:', cover);
                      }}
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-gray-500">
                      <Film className="w-20 h-20" />
                    </div>
                  )}
                </div>
              </div>

              <div className="flex-1">
                <h1 className="text-4xl font-bold mb-4">{title || 'Drama'}</h1>

                <div className="flex flex-wrap gap-4 mb-4 text-gray-300">
                  {episodeCount > 0 && <span>{episodeCount} Episode</span>}
                  {episodeCount > 0 && status && <span>•</span>}
                  {status && <span>{status}</span>}
                  {views > 0 && (
                    <>
                      <span>•</span>
                      <span>{formatViews(views)} views</span>
                    </>
                  )}
                </div>

                {tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-6">
                    {tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-dark-elevated rounded-full text-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {description && (
                  <p className="text-gray-300 mb-6 leading-relaxed">{description}</p>
                )}

                <div className="flex flex-wrap gap-4">
                  <Link
                    href={`/watch/${params.id}/0`}
                    className="flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary/90 rounded-lg font-semibold transition-colors glow"
                  >
                    <Play className="w-5 h-5 fill-white" />
                    Tonton Sekarang
                  </Link>

                  <button className="flex items-center gap-2 px-6 py-3 bg-dark-elevated hover:bg-dark-card rounded-lg font-semibold transition-colors">
                    <Heart className="w-5 h-5" />
                    Favorit
                  </button>

                  <button className="flex items-center gap-2 px-6 py-3 bg-dark-elevated hover:bg-dark-card rounded-lg font-semibold transition-colors">
                    <Share2 className="w-5 h-5" />
                    Bagikan
                  </button>
                </div>
              </div>
            </div>

            {episodes.length > 0 && (
              <div className="mt-12">
                <EpisodeList episodes={episodes} dramaId={params.id} />
              </div>
            )}

            {relatedDramas.length > 0 && (
              <div className="mt-12">
                <DramaCarousel title="Drama Terkait" dramas={relatedDramas} />
              </div>
            )}
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('Error loading drama detail:', error);
    return (
      <div className="pt-16 container mx-auto px-4 py-20 text-center">
        <p className="text-xl mb-4">Gagal memuat detail drama.</p>
        <Link href="/" className="text-primary hover:underline">
          Kembali ke Beranda
        </Link>
      </div>
    );
  }
}
