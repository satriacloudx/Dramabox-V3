import { api } from '@/lib/api';
import { extractList } from '@/lib/utils';
import HeroBanner from '@/components/HeroBanner';
import DramaCarousel from '@/components/DramaCarousel';

export const revalidate = 300;

export default async function HomePage() {
  try {
    const [forYouData, newData, rankData] = await Promise.all([
      api.getForYou(1),
      api.getNewReleases(1, 10),
      api.getRanking(1),
    ]);

    const forYouList = extractList(forYouData);
    const newList = extractList(newData);
    const rankList = extractList(rankData);

    return (
      <div className="pt-16">
        <HeroBanner dramas={forYouList} />

        <div className="container mx-auto px-4 py-12">
          <DramaCarousel
            title="Rekomendasi Untukmu"
            dramas={forYouList}
            viewAllHref="/category"
          />

          <DramaCarousel
            title="Rilis Terbaru"
            dramas={newList}
            viewAllHref="/new-releases"
          />

          <DramaCarousel
            title="Paling Populer"
            dramas={rankList}
            viewAllHref="/ranking"
            showRank
          />
        </div>
      </div>
    );
  } catch (error) {
    console.error('Error loading home page:', error);
    return (
      <div className="pt-16 container mx-auto px-4 py-20 text-center">
        <p className="text-xl">Gagal memuat data. Silakan coba lagi nanti.</p>
      </div>
    );
  }
}
