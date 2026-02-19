# Panduan Deploy ke Vercel

## Persiapan

1. Pastikan semua file sudah di-commit ke Git repository
2. Buat akun di [Vercel](https://vercel.com) jika belum punya
3. Install Vercel CLI (opsional): `npm i -g vercel`

## Deploy via Vercel Dashboard

### Langkah 1: Import Project

1. Login ke [Vercel Dashboard](https://vercel.com/dashboard)
2. Klik tombol "Add New..." → "Project"
3. Import repository GitHub/GitLab/Bitbucket Anda
4. Pilih repository "dramaku" atau nama repository Anda

### Langkah 2: Configure Project

1. **Framework Preset**: Next.js (otomatis terdeteksi)
2. **Root Directory**: `./` (default)
3. **Build Command**: `npm run build` (default)
4. **Output Directory**: `.next` (default)
5. **Install Command**: `npm install` (default)

### Langkah 3: Environment Variables (Opsional)

Tidak ada environment variable yang wajib, tapi Anda bisa menambahkan:

```
NEXT_PUBLIC_API_URL=https://restxdb.onrender.com/api
```

### Langkah 4: Deploy

1. Klik tombol "Deploy"
2. Tunggu proses build selesai (2-3 menit)
3. Setelah selesai, Anda akan mendapat URL production

## Deploy via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login ke Vercel
vercel login

# Deploy ke production
vercel --prod

# Atau deploy ke preview
vercel
```

## Konfigurasi Domain Custom (Opsional)

1. Buka project di Vercel Dashboard
2. Pergi ke tab "Settings" → "Domains"
3. Tambahkan domain custom Anda
4. Update DNS records sesuai instruksi Vercel

## Automatic Deployments

Setelah setup awal, setiap push ke branch `main` akan otomatis trigger deployment baru.

- **Production**: Push ke `main` branch
- **Preview**: Push ke branch lain atau buat Pull Request

## Troubleshooting

### Build Error

Jika build gagal, cek:
1. Semua dependencies sudah ada di `package.json`
2. Tidak ada TypeScript errors
3. Tidak ada import errors

### Runtime Error

Jika aplikasi error saat running:
1. Cek Vercel logs di Dashboard → Deployments → [deployment] → Logs
2. Pastikan API endpoint bisa diakses
3. Cek browser console untuk error detail

### Image Loading Issues

Jika gambar tidak muncul:
1. Pastikan `next.config.js` sudah configure `remotePatterns`
2. Cek apakah URL gambar valid dan accessible

## Performance Optimization

Vercel otomatis mengoptimasi:
- ✅ Image optimization via Next.js Image component
- ✅ Static page generation (SSG)
- ✅ Incremental Static Regeneration (ISR)
- ✅ Edge caching
- ✅ Automatic code splitting

## Monitoring

Monitor aplikasi Anda di:
- **Analytics**: Vercel Dashboard → Analytics
- **Speed Insights**: Vercel Dashboard → Speed Insights
- **Logs**: Vercel Dashboard → Deployments → Logs

## Update Aplikasi

Untuk update aplikasi:

```bash
# Commit changes
git add .
git commit -m "Update feature"

# Push ke GitHub
git push origin main

# Vercel akan otomatis deploy
```

## Rollback

Jika ada masalah dengan deployment terbaru:

1. Buka Vercel Dashboard → Deployments
2. Pilih deployment sebelumnya yang stabil
3. Klik "Promote to Production"
