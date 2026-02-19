# 📦 Installation Guide - DramaKu

Panduan instalasi lengkap untuk setup DramaKu di local machine Anda.

## Prerequisites

Sebelum memulai, pastikan sudah terinstall:

### Required
- **Node.js** 18.0 atau lebih tinggi
  - Download: https://nodejs.org/
  - Cek versi: `node --version`
  
- **npm** 9.0 atau lebih tinggi (included dengan Node.js)
  - Cek versi: `npm --version`

- **Git**
  - Download: https://git-scm.com/
  - Cek versi: `git --version`

### Optional
- **VS Code** (recommended code editor)
  - Download: https://code.visualstudio.com/
  
- **Vercel CLI** (untuk deployment)
  - Install: `npm i -g vercel`

## Installation Steps

### Step 1: Clone Repository

```bash
# Via HTTPS
git clone https://github.com/yourusername/dramaku.git

# Atau via SSH
git clone git@github.com:yourusername/dramaku.git

# Masuk ke folder project
cd dramaku
```

### Step 2: Install Dependencies

```bash
# Menggunakan npm
npm install

# Atau menggunakan yarn (jika prefer yarn)
yarn install

# Atau menggunakan pnpm (jika prefer pnpm)
pnpm install
```

Proses ini akan:
- Download semua dependencies dari package.json
- Create node_modules folder
- Generate package-lock.json (jika belum ada)

**Estimated time**: 2-3 menit (tergantung koneksi internet)

### Step 3: Environment Setup (Optional)

Jika ingin customize API URL:

```bash
# Copy .env.example ke .env.local
cp .env.example .env.local

# Edit .env.local
NEXT_PUBLIC_API_URL=https://restxdb.onrender.com/api
```

**Note**: Environment variables tidak wajib untuk development.

### Step 4: Run Development Server

```bash
npm run dev
```

Server akan berjalan di: http://localhost:3000

Output yang diharapkan:
```
▲ Next.js 14.x.x
- Local:        http://localhost:3000
- Network:      http://192.168.x.x:3000

✓ Ready in 2.5s
```

### Step 5: Verify Installation

Buka browser dan akses:
- http://localhost:3000 - Homepage
- http://localhost:3000/category - Category page
- http://localhost:3000/ranking - Ranking page

Jika semua halaman load dengan baik, instalasi berhasil! ✅

## Troubleshooting

### Issue: Port 3000 already in use

**Solution 1**: Kill process yang menggunakan port 3000
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:3000 | xargs kill -9
```

**Solution 2**: Gunakan port lain
```bash
PORT=3001 npm run dev
```

### Issue: Module not found

**Solution**: Reinstall dependencies
```bash
# Hapus node_modules dan package-lock.json
rm -rf node_modules package-lock.json

# Install ulang
npm install
```

### Issue: npm ERR! code EACCES

**Solution**: Fix npm permissions
```bash
# Mac/Linux
sudo chown -R $USER:$GROUP ~/.npm
sudo chown -R $USER:$GROUP ~/.config

# Atau gunakan nvm (recommended)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install 18
nvm use 18
```

### Issue: TypeScript errors

**Solution**: Check TypeScript version
```bash
# Cek versi
npx tsc --version

# Jika perlu, install ulang
npm install -D typescript@latest
```

### Issue: Tailwind CSS not working

**Solution**: Restart dev server
```bash
# Stop server (Ctrl+C)
# Clear Next.js cache
rm -rf .next

# Start ulang
npm run dev
```

### Issue: Images not loading

**Solution**: Check next.config.js
```javascript
// Pastikan remotePatterns sudah configured
images: {
  remotePatterns: [
    {
      protocol: 'https',
      hostname: '**',
    },
  ],
}
```

## Build for Production

### Step 1: Build

```bash
npm run build
```

Output yang diharapkan:
```
✓ Compiled successfully
✓ Linting and checking validity of types
✓ Collecting page data
✓ Generating static pages (8/8)
✓ Finalizing page optimization

Route (app)                              Size     First Load JS
┌ ○ /                                    5.2 kB         95 kB
├ ○ /category                            3.8 kB         93 kB
├ ○ /drama/[id]                          4.1 kB         94 kB
└ ○ /watch/[id]/[episode]                6.5 kB         96 kB
```

### Step 2: Start Production Server

```bash
npm start
```

Server akan berjalan di: http://localhost:3000

### Step 3: Test Production Build

Buka browser dan test semua fitur:
- ✅ Homepage loads
- ✅ Navigation works
- ✅ Search works
- ✅ Video player works
- ✅ All pages accessible

## IDE Setup (VS Code)

### Recommended Extensions

Install extensions berikut untuk development experience yang optimal:

1. **ES7+ React/Redux/React-Native snippets**
   - ID: `dsznajder.es7-react-js-snippets`

2. **Tailwind CSS IntelliSense**
   - ID: `bradlc.vscode-tailwindcss`

3. **TypeScript Vue Plugin (Volar)**
   - ID: `Vue.vscode-typescript-vue-plugin`

4. **ESLint**
   - ID: `dbaeumer.vscode-eslint`

5. **Prettier - Code formatter**
   - ID: `esbenp.prettier-vscode`

6. **Auto Rename Tag**
   - ID: `formulahendry.auto-rename-tag`

7. **Path Intellisense**
   - ID: `christian-kohler.path-intellisense`

### VS Code Settings

Create `.vscode/settings.json`:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "typescript.tsdk": "node_modules/typescript/lib",
  "typescript.enablePromptUseWorkspaceTsdk": true,
  "tailwindCSS.experimental.classRegex": [
    ["cn\\(([^)]*)\\)", "(?:'|\"|`)([^']*)(?:'|\"|`)"]
  ]
}
```

## Git Setup

### Initialize Git (if not cloned)

```bash
git init
git add .
git commit -m "Initial commit"
```

### Connect to GitHub

```bash
# Create repository di GitHub
# Kemudian connect
git remote add origin https://github.com/yourusername/dramaku.git
git branch -M main
git push -u origin main
```

### Git Workflow

```bash
# Create feature branch
git checkout -b feature/my-feature

# Make changes and commit
git add .
git commit -m "feat: add my feature"

# Push to GitHub
git push origin feature/my-feature

# Create Pull Request di GitHub
```

## Package Manager Alternatives

### Using Yarn

```bash
# Install yarn
npm install -g yarn

# Install dependencies
yarn install

# Run dev server
yarn dev

# Build
yarn build

# Start production
yarn start
```

### Using pnpm

```bash
# Install pnpm
npm install -g pnpm

# Install dependencies
pnpm install

# Run dev server
pnpm dev

# Build
pnpm build

# Start production
pnpm start
```

## Docker Setup (Optional)

### Create Dockerfile

```dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN npm run build

# Production image
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
```

### Create docker-compose.yml

```yaml
version: '3.8'

services:
  dramaku:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    restart: unless-stopped
```

### Run with Docker

```bash
# Build image
docker-compose build

# Run container
docker-compose up -d

# View logs
docker-compose logs -f

# Stop container
docker-compose down
```

## Verification Checklist

Setelah instalasi, verify bahwa:

- [ ] Development server berjalan di http://localhost:3000
- [ ] Homepage menampilkan hero banner dan carousel
- [ ] Navigation links berfungsi
- [ ] Search bar berfungsi
- [ ] Drama detail page menampilkan info lengkap
- [ ] Video player bisa play video
- [ ] Category filter berfungsi
- [ ] Ranking page menampilkan list
- [ ] Mobile responsive (test di DevTools)
- [ ] No console errors
- [ ] Build production berhasil
- [ ] Production server berjalan

## Next Steps

Setelah instalasi berhasil:

1. 📖 Baca [USAGE.md](USAGE.md) untuk panduan penggunaan
2. 🎨 Customize design sesuai kebutuhan
3. 🚀 Deploy ke Vercel (lihat [DEPLOYMENT.md](DEPLOYMENT.md))
4. 🤝 Contribute (lihat [CONTRIBUTING.md](CONTRIBUTING.md))

## Support

Jika mengalami masalah:

1. Check [FAQ.md](FAQ.md) untuk solusi umum
2. Search di GitHub Issues
3. Create new issue dengan detail error
4. Contact maintainer

---

Happy coding! 🎬✨
