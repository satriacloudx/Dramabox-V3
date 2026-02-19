# Panduan Penggunaan DramaKu

## Instalasi & Setup

### 1. Clone Repository

```bash
git clone <repository-url>
cd dramaku
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Jalankan Development Server

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

### 4. Build untuk Production

```bash
npm run build
npm start
```

## Struktur Proyek

```
dramaku/
├── src/
│   ├── app/                    # Pages & routing (App Router)
│   │   ├── page.tsx           # Beranda
│   │   ├── layout.tsx         # Root layout
│   │   ├── globals.css        # Global styles
│   │   ├── not-found.tsx      # 404 page
│   │   ├── drama/[id]/        # Detail drama
│   │   ├── watch/[id]/[ep]/   # Video player
│   │   ├── search/            # Pencarian
│   │   ├── category/          # Kategori
│   │   ├── ranking/           # Peringkat
│   │   ├── new-releases/      # Rilis terbaru
│   │   └── api/[...path]/     # API proxy
│   ├── components/            # React components
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── MobileNav.tsx
│   │   ├── HeroBanner.tsx
│   │   ├── DramaCard.tsx
│   │   ├── DramaCarousel.tsx
│   │   ├── VideoPlayer.tsx
│   │   ├── SearchBar.tsx
│   │   ├── GenreFilter.tsx
│   │   ├── EpisodeList.tsx
│   │   └── Skeleton.tsx
│   ├── lib/                   # Utilities & API
│   │   ├── api.ts            # API functions
│   │   └── utils.ts          # Helper functions
│   ├── hooks/                 # Custom hooks
│   │   └── useDebounce.ts
│   └── types/                 # TypeScript types
│       └── index.ts
├── public/                    # Static files
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
└── README.md
```

## Fitur Utama

### 1. Beranda

- Hero banner dengan auto-slide setiap 6 detik
- 3 section carousel: Rekomendasi, Rilis Terbaru, Paling Populer
- Scroll horizontal dengan tombol panah
- Link "Lihat Semua" untuk setiap section

### 2. Detail Drama

- Info lengkap drama: judul, episode, status, views, genre
- Tombol "Tonton Sekarang" langsung ke episode 1
- Daftar episode dalam grid
- Drama terkait di bawah

### 3. Video Player

- Support HLS streaming (.m3u8)
- Custom controls dengan keyboard shortcuts
- Auto-next episode dengan countdown
- Sidebar daftar episode

### 4. Pencarian

- Auto-suggest saat mengetik
- Debounce 300ms untuk performa
- Grid hasil pencarian
- Pagination

### 5. Kategori

- Filter berdasarkan genre
- Sort: Terpopuler, Terbaru, Rating
- Grid drama dengan pagination

### 6. Peringkat

- List drama populer dengan ranking
- Badge khusus untuk top 3
- Background gradient untuk top 3

## Keyboard Shortcuts (Video Player)

- **Spasi**: Play/Pause
- **Arrow Left**: Mundur 10 detik
- **Arrow Right**: Maju 10 detik
- **Arrow Up**: Volume naik
- **Arrow Down**: Volume turun
- **F**: Toggle fullscreen
- **M**: Toggle mute

## API Endpoints

Base URL: `https://restxdb.onrender.com/api`

### Rekomendasi
```
GET /foryou/{page}?lang=in
```

### Rilis Terbaru
```
GET /new/{page}?lang=in&pageSize=10
```

### Peringkat
```
GET /rank/{page}?lang=in
```

### Kategori/Genre
```
GET /classify?lang=in&pageNo=1&genre={genreId}&sort=1
```

### Pencarian
```
GET /search/{keyword}/{page}?lang=in
```

### Auto-suggest
```
GET /suggest/{keyword}?lang=in
```

### Daftar Episode
```
GET /chapters/{bookId}?lang=in
```

### Video URL (GET)
```
GET /watch/{bookId}/{chapterIndex}?lang=in&source=search_result
```

### Video URL (POST - fallback)
```
POST /watch/player?lang=in
Body: {"bookId":"...","chapterIndex":0,"lang":"in"}
```

## Customization

### Mengubah Warna

Edit `tailwind.config.ts`:

```typescript
colors: {
  primary: '#FF2D55',    // Warna utama
  accent: '#FFD700',     // Warna aksen
  dark: {
    bg: '#0a0a0f',       // Background
    surface: '#12121a',   // Surface
    elevated: '#1a1a2e',  // Elevated
    card: '#222236',      // Card
  },
}
```

### Mengubah Logo

Edit `src/components/Header.tsx` dan `src/components/Footer.tsx`:

```tsx
<span className="text-2xl font-bold gradient-text">
  NamaAnda
</span>
```

### Menambah Halaman Baru

1. Buat file di `src/app/nama-halaman/page.tsx`
2. Tambahkan link di `Header.tsx` dan `Footer.tsx`
3. Tambahkan item di `MobileNav.tsx` jika perlu

## Tips Development

### Hot Reload

Next.js otomatis reload saat ada perubahan file. Tidak perlu restart server.

### TypeScript Errors

Cek error dengan:
```bash
npm run lint
```

### Build Test

Test build sebelum deploy:
```bash
npm run build
npm start
```

### Debug API

Cek API response di browser DevTools → Network tab.

## Troubleshooting

### Port 3000 sudah digunakan

```bash
# Gunakan port lain
PORT=3001 npm run dev
```

### Module not found

```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Image tidak muncul

Pastikan `next.config.js` sudah configure `remotePatterns` untuk domain gambar.

### Video tidak play

1. Cek apakah URL video valid
2. Cek browser console untuk error
3. Pastikan hls.js terinstall

## Performance Tips

1. **Image Optimization**: Gunakan `next/image` untuk semua gambar
2. **Code Splitting**: Next.js otomatis split code per route
3. **Lazy Loading**: Gunakan `loading.tsx` untuk loading states
4. **ISR**: Set `revalidate` untuk cache data
5. **API Caching**: Gunakan `next: { revalidate: 300 }` di fetch

## Best Practices

1. Gunakan Server Components untuk data fetching
2. Gunakan Client Components hanya untuk interaktif
3. Minimize client-side JavaScript
4. Optimize images dengan next/image
5. Use TypeScript untuk type safety
6. Follow Next.js conventions
7. Keep components small and reusable
8. Use semantic HTML
9. Add proper alt text untuk images
10. Test di berbagai device dan browser
