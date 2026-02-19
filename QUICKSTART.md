# Quick Start Guide - DramaKu

Panduan cepat untuk menjalankan DramaKu dalam 5 menit! ⚡

## Prerequisites

Pastikan sudah terinstall:
- Node.js 18+ ([Download](https://nodejs.org/))
- npm atau yarn
- Git

## Langkah 1: Clone & Install (2 menit)

```bash
# Clone repository
git clone <repository-url>
cd dramaku

# Install dependencies
npm install
```

## Langkah 2: Run Development Server (1 menit)

```bash
npm run dev
```

Buka browser dan akses: **http://localhost:3000**

🎉 Done! Website sudah berjalan!

## Langkah 3: Explore Features

### Halaman Utama
- **Beranda** (`/`) - Hero banner + carousel drama
- **Detail Drama** (`/drama/[id]`) - Info lengkap drama
- **Video Player** (`/watch/[id]/[episode]`) - Nonton drama
- **Pencarian** (`/search`) - Cari drama
- **Kategori** (`/category`) - Filter berdasarkan genre
- **Peringkat** (`/ranking`) - Drama terpopuler
- **Rilis Terbaru** (`/new-releases`) - Drama terbaru

### Fitur Interaktif
- Klik drama card untuk lihat detail
- Klik "Tonton Sekarang" untuk mulai nonton
- Gunakan search bar untuk cari drama
- Filter drama berdasarkan genre di halaman kategori
- Lihat ranking drama populer

### Keyboard Shortcuts (Video Player)
- **Spasi** - Play/Pause
- **Arrow Left/Right** - Seek ±10 detik
- **Arrow Up/Down** - Volume
- **F** - Fullscreen
- **M** - Mute

## Langkah 4: Deploy ke Vercel (2 menit)

### Option A: Via Dashboard

1. Push code ke GitHub
2. Login ke [Vercel](https://vercel.com)
3. Import repository
4. Klik "Deploy"
5. Done! 🚀

### Option B: Via CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

## Struktur Folder (Simplified)

```
dramaku/
├── src/
│   ├── app/              # Pages & routing
│   │   ├── page.tsx     # Beranda
│   │   ├── drama/       # Detail drama
│   │   ├── watch/       # Video player
│   │   ├── search/      # Pencarian
│   │   └── category/    # Kategori
│   ├── components/       # UI components
│   └── lib/             # Utilities & API
├── public/              # Static files
└── package.json
```

## Customization Quick Tips

### 1. Ubah Warna

Edit `tailwind.config.ts`:
```typescript
colors: {
  primary: '#FF2D55',  // Ganti dengan warna Anda
}
```

### 2. Ubah Logo

Edit `src/components/Header.tsx`:
```tsx
<span className="gradient-text">NamaAnda</span>
```

### 3. Tambah Halaman

Buat file baru di `src/app/nama-halaman/page.tsx`

## Common Issues & Solutions

### Port 3000 sudah digunakan?
```bash
PORT=3001 npm run dev
```

### Module not found?
```bash
rm -rf node_modules
npm install
```

### Build error?
```bash
npm run lint
npm run build
```

## Next Steps

- 📖 Baca [USAGE.md](USAGE.md) untuk panduan lengkap
- 🚀 Baca [DEPLOYMENT.md](DEPLOYMENT.md) untuk deploy guide
- ✨ Baca [FEATURES.md](FEATURES.md) untuk fitur lengkap
- 🤝 Baca [CONTRIBUTING.md](CONTRIBUTING.md) untuk contribute

## Need Help?

- 📝 Buat issue di GitHub
- 📧 Contact maintainer
- 💬 Join community

## Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [TypeScript Docs](https://www.typescriptlang.org/docs)
- [Vercel Docs](https://vercel.com/docs)

---

Happy coding! 🎬✨
