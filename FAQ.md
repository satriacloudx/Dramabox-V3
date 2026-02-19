# Frequently Asked Questions (FAQ)

## General

### Apa itu DramaKu?
DramaKu adalah platform streaming drama Cina modern yang dibangun dengan Next.js 14, TypeScript, dan Tailwind CSS. Website ini menyediakan antarmuka yang elegan untuk menonton drama Cina dengan subtitle Indonesia.

### Apakah DramaKu gratis?
Ya, DramaKu adalah proyek open-source yang gratis untuk digunakan dan dimodifikasi sesuai kebutuhan Anda.

### Bagaimana cara menggunakan DramaKu?
Lihat [QUICKSTART.md](QUICKSTART.md) untuk panduan cepat atau [USAGE.md](USAGE.md) untuk panduan lengkap.

## Technical

### Apa saja teknologi yang digunakan?
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- HLS.js untuk video streaming
- Lucide React untuk icons

### Apakah support mobile?
Ya, DramaKu didesain dengan mobile-first approach dan fully responsive untuk semua device.

### Apakah bisa di-deploy di platform lain selain Vercel?
Ya, DramaKu bisa di-deploy di platform apapun yang support Next.js seperti:
- Vercel (recommended)
- Netlify
- Railway
- AWS Amplify
- Self-hosted dengan Node.js

### Bagaimana cara mengubah API endpoint?
Edit file `src/lib/api.ts` dan ubah `API_BASE` constant atau gunakan environment variable.

## Features

### Apakah support HLS streaming?
Ya, video player menggunakan HLS.js untuk support HLS streaming (.m3u8 files).

### Apakah ada fitur download?
Saat ini belum ada fitur download. Anda bisa menambahkannya sendiri jika diperlukan.

### Apakah ada fitur user authentication?
Saat ini belum ada. Ini adalah fitur yang bisa ditambahkan di masa depan.

### Apakah ada fitur watchlist/favorites?
Saat ini belum ada, tapi UI button sudah tersedia. Anda bisa implement logic-nya sendiri.

### Apakah support subtitle?
Video player support subtitle jika video source menyediakan subtitle track.

## Development

### Bagaimana cara menambah halaman baru?
Buat file baru di `src/app/nama-halaman/page.tsx`. Next.js akan otomatis create route.

### Bagaimana cara menambah komponen baru?
Buat file baru di `src/components/NamaKomponen.tsx` dan import di halaman yang membutuhkan.

### Bagaimana cara mengubah warna theme?
Edit `tailwind.config.ts` di bagian `colors`.

### Bagaimana cara menambah API endpoint baru?
Tambahkan function baru di `src/lib/api.ts`.

### Port 3000 sudah digunakan, bagaimana?
Jalankan dengan port lain: `PORT=3001 npm run dev`

## Deployment

### Bagaimana cara deploy ke Vercel?
Lihat [DEPLOYMENT.md](DEPLOYMENT.md) untuk panduan lengkap.

### Apakah perlu environment variables?
Tidak wajib, tapi Anda bisa menambahkan jika diperlukan.

### Berapa lama proses build?
Biasanya 2-3 menit untuk build pertama kali.

### Apakah otomatis deploy saat push ke GitHub?
Ya, jika sudah connect dengan Vercel, setiap push ke main branch akan trigger deployment.

## Customization

### Bagaimana cara mengubah logo?
Edit `src/components/Header.tsx` dan `src/components/Footer.tsx`.

### Bagaimana cara mengubah nama website?
1. Ubah di `src/components/Header.tsx` dan `src/components/Footer.tsx`
2. Ubah metadata di `src/app/layout.tsx`
3. Ubah di `package.json`

### Bagaimana cara menambah bahasa lain?
Saat ini hanya support Bahasa Indonesia. Untuk multi-language, Anda perlu implement i18n.

### Bagaimana cara mengubah font?
Edit `src/app/globals.css` dan tambahkan font yang diinginkan.

## Performance

### Bagaimana cara optimize performance?
- Gunakan next/image untuk semua gambar
- Enable ISR dengan set revalidate
- Minimize client-side JavaScript
- Use Server Components sebisa mungkin

### Apakah support PWA?
Saat ini belum, tapi bisa ditambahkan dengan next-pwa.

### Bagaimana cara enable caching?
Next.js otomatis handle caching. Anda bisa customize di `next.config.js`.

## Troubleshooting

### Build error: Module not found
```bash
rm -rf node_modules package-lock.json
npm install
```

### Video tidak play
1. Cek apakah URL video valid
2. Cek browser console untuk error
3. Pastikan hls.js terinstall

### Image tidak muncul
Pastikan `next.config.js` sudah configure `remotePatterns` untuk domain gambar.

### TypeScript errors
```bash
npm run lint
```

### Styling tidak apply
1. Restart development server
2. Clear browser cache
3. Check Tailwind config

## API

### Dari mana data drama berasal?
Data berasal dari REST API: `https://restxdb.onrender.com/api`

### Apakah bisa menggunakan API lain?
Ya, edit `src/lib/api.ts` dan sesuaikan dengan API yang Anda gunakan.

### Bagaimana cara handle CORS?
DramaKu menggunakan API proxy route di `/api/[...path]` untuk handle CORS.

### Apakah API memerlukan authentication?
Tidak, API yang digunakan saat ini tidak memerlukan authentication.

## Contributing

### Bagaimana cara contribute?
Lihat [CONTRIBUTING.md](CONTRIBUTING.md) untuk panduan lengkap.

### Apakah ada code style guide?
Ya, lihat di [CONTRIBUTING.md](CONTRIBUTING.md) bagian Code Style Guide.

### Bagaimana cara report bug?
Buat issue di GitHub dengan detail bug dan steps to reproduce.

### Bagaimana cara request fitur baru?
Buat issue di GitHub dengan label "feature request".

## License

### Apa license DramaKu?
MIT License. Anda bebas menggunakan, memodifikasi, dan mendistribusikan.

### Apakah bisa digunakan untuk komersial?
Ya, MIT License memperbolehkan penggunaan komersial.

### Apakah harus credit author?
Tidak wajib, tapi sangat diapresiasi jika Anda memberikan credit.

## Support

### Dimana bisa mendapat help?
- Buat issue di GitHub
- Baca dokumentasi lengkap
- Contact maintainer

### Apakah ada community?
Saat ini belum ada official community. Anda bisa create one!

### Bagaimana cara contact maintainer?
Melalui GitHub issues atau email yang tercantum di profile.

---

Tidak menemukan jawaban? Buat issue di GitHub atau hubungi maintainer!
