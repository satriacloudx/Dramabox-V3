import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'DramaKu - Streaming Drama Cina',
    short_name: 'DramaKu',
    description: 'Platform streaming drama Cina terbaik dengan subtitle Indonesia',
    start_url: '/',
    display: 'standalone',
    background_color: '#0a0a0f',
    theme_color: '#FF2D55',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
