# 🎬 DramaKu - Platform Streaming Drama Cina

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=for-the-badge&logo=tailwind-css)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

Website streaming drama Cina modern dengan desain premium, video player custom, dan pengalaman pengguna yang optimal.

[Demo](https://dramaku.vercel.app) • [Dokumentasi](USAGE.md) • [Kontribusi](CONTRIBUTING.md)

</div>

---

## ✨ Fitur Utama

### 🎥 Video Streaming
- Custom video player dengan HLS support
- Keyboard shortcuts lengkap
- Auto-next episode dengan countdown
- Progress bar dengan buffered indicator
- Volume control & fullscreen

### 🔍 Pencarian & Filter
- Auto-suggest saat mengetik
- Debounce untuk performa optimal
- Filter berdasarkan genre
- Sort: Terpopuler, Terbaru, Rating

### 📱 Responsive Design
- Mobile-first approach
- Bottom navigation untuk mobile
- Touch-friendly interface
- Optimized untuk semua device

### 🌙 Dark Theme Premium
- Background gelap (#0a0a0f)
- Warna primary merah-pink (#FF2D55)
- Glassmorphism effects
- Gradient text & glow effects

### ⚡ Performance
- Server-side rendering (SSR)
- Incremental Static Regeneration (ISR)
- Image optimization
- Code splitting otomatis
- Edge caching

### 🎨 UI/UX
- Hero banner dengan auto-slide
- Horizontal carousel dengan smooth scroll
- Loading skeletons dengan shimmer
- Hover effects & animations
- Custom scrollbar

## 🚀 Quick Start

```bash
# Clone repository
git clone <repository-url>
cd dramaku

# Install dependencies
npm install

# Run development server
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

📖 Lihat [QUICKSTART.md](QUICKSTART.md) untuk panduan lengkap.

## 📦 Tech Stack

### Core
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (Strict Mode)
- **Styling**: Tailwind CSS
- **Deployment**: Vercel

### Libraries
- **Video**: HLS.js - HLS streaming support
- **Icons**: Lucide React - Beautiful icons
- **Animation**: Framer Motion - Smooth animations

### Features
- Server Components untuk SSR
- Client Components untuk interaktif
- API Routes untuk proxy
- Image optimization dengan next/image
- Custom hooks (useDebounce)

## 📁 Struktur Proyek

```
dramaku/
├── src/
│   ├── app/                    # Pages & routing (App Router)
│   │   ├── page.tsx           # 🏠 Beranda
│   │   ├── drama/[id]/        # 📺 Detail drama
│   │   ├── watch/[id]/[ep]/   # ▶️ Video player
│   │   ├── search/            # 🔍 Pencarian
│   │   ├── category/          # 🏷️ Kategori
│   │   ├── ranking/           # 📊 Peringkat
│   │   ├── new-releases/      # 🆕 Rilis terbaru
│   │   └── api/[...path]/     # 🔌 API proxy
│   ├── components/            # 🧩 React components
│   ├── lib/                   # 🛠️ Utilities & API
│   ├── hooks/                 # 🪝 Custom hooks
│   └── types/                 # 📝 TypeScript types
├── public/                    # 📂 Static files
└── docs/                      # 📚 Documentation
```

## 🎯 Halaman

| Halaman | Route | Deskripsi |
|---------|-------|-----------|
| Beranda | `/` | Hero banner + carousel drama |
| Detail Drama | `/drama/[id]` | Info lengkap + daftar episode |
| Video Player | `/watch/[id]/[episode]` | Streaming video dengan controls |
| Pencarian | `/search` | Cari drama dengan auto-suggest |
| Kategori | `/category` | Filter berdasarkan genre |
| Peringkat | `/ranking` | Drama terpopuler dengan badge |
| Rilis Terbaru | `/new-releases` | Drama terbaru |

## ⌨️ Keyboard Shortcuts

Video Player:
- `Space` - Play/Pause
- `←/→` - Seek ±10 detik
- `↑/↓` - Volume
- `F` - Fullscreen
- `M` - Mute

## 🎨 Customization

### Ubah Warna

Edit `tailwind.config.ts`:
```typescript
colors: {
  primary: '#FF2D55',    // Warna utama
  accent: '#FFD700',     // Warna aksen
}
```

### Ubah Logo

Edit `src/components/Header.tsx`:
```tsx
<span className="gradient-text">NamaAnda</span>
```

## 🚀 Deploy ke Vercel

### Via Dashboard
1. Push ke GitHub
2. Import di [Vercel](https://vercel.com)
3. Deploy otomatis

### Via CLI
```bash
npm i -g vercel
vercel --prod
```

📖 Lihat [DEPLOYMENT.md](DEPLOYMENT.md) untuk panduan lengkap.

## 📚 Dokumentasi

- [📖 Usage Guide](USAGE.md) - Panduan penggunaan lengkap
- [🚀 Deployment Guide](DEPLOYMENT.md) - Panduan deploy
- [✨ Features](FEATURES.md) - Daftar fitur lengkap
- [⚡ Quick Start](QUICKSTART.md) - Mulai dalam 5 menit
- [🤝 Contributing](CONTRIBUTING.md) - Panduan kontribusi
- [📝 Changelog](CHANGELOG.md) - Riwayat perubahan

## 🔌 API Endpoints

Base URL: `https://restxdb.onrender.com/api`

| Endpoint | Method | Deskripsi |
|----------|--------|-----------|
| `/foryou/{page}` | GET | Rekomendasi drama |
| `/new/{page}` | GET | Rilis terbaru |
| `/rank/{page}` | GET | Peringkat populer |
| `/classify` | GET | Kategori/genre |
| `/search/{keyword}/{page}` | GET | Pencarian drama |
| `/suggest/{keyword}` | GET | Auto-suggest |
| `/chapters/{bookId}` | GET | Daftar episode |
| `/watch/{bookId}/{index}` | GET | Video URL |

## 🤝 Contributing

Kontribusi sangat diterima! Silakan baca [CONTRIBUTING.md](CONTRIBUTING.md) untuk panduan.

1. Fork repository
2. Buat branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

## 📝 License

Distributed under the MIT License. See [LICENSE](LICENSE) for more information.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [HLS.js](https://github.com/video-dev/hls.js/) - HLS player
- [Lucide](https://lucide.dev/) - Icon library
- [Vercel](https://vercel.com/) - Hosting platform

## 📧 Contact

Project Link: [https://github.com/yourusername/dramaku](https://github.com/yourusername/dramaku)

---

<div align="center">

Made with ❤️ using Next.js 14

⭐ Star this repo if you like it!

</div>
