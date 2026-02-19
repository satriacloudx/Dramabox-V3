# Contributing to DramaKu

Terima kasih atas minat Anda untuk berkontribusi pada DramaKu! 🎉

## Cara Berkontribusi

### 1. Fork Repository

Fork repository ini ke akun GitHub Anda.

### 2. Clone Repository

```bash
git clone https://github.com/username/dramaku.git
cd dramaku
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Buat Branch Baru

```bash
git checkout -b feature/nama-fitur
```

Naming convention untuk branch:
- `feature/` - Fitur baru
- `fix/` - Bug fix
- `docs/` - Dokumentasi
- `style/` - Styling changes
- `refactor/` - Code refactoring
- `test/` - Testing
- `chore/` - Maintenance

### 5. Lakukan Perubahan

Buat perubahan yang diperlukan dan pastikan:
- Code mengikuti style guide
- Tidak ada TypeScript errors
- Tidak ada console.log yang tertinggal
- Code sudah di-test

### 6. Commit Changes

```bash
git add .
git commit -m "feat: deskripsi singkat perubahan"
```

Commit message convention:
- `feat:` - Fitur baru
- `fix:` - Bug fix
- `docs:` - Dokumentasi
- `style:` - Formatting, missing semicolons, etc
- `refactor:` - Code refactoring
- `test:` - Testing
- `chore:` - Maintenance

### 7. Push ke GitHub

```bash
git push origin feature/nama-fitur
```

### 8. Buat Pull Request

1. Buka repository di GitHub
2. Klik "Pull Request"
3. Pilih branch Anda
4. Isi deskripsi PR dengan detail
5. Submit PR

## Code Style Guide

### TypeScript

- Gunakan TypeScript strict mode
- Definisikan types untuk semua props
- Hindari `any` type
- Gunakan interface untuk object types

### React

- Gunakan functional components
- Gunakan hooks (useState, useEffect, dll)
- Pisahkan logic ke custom hooks jika kompleks
- Gunakan Server Components untuk data fetching
- Gunakan Client Components untuk interaktif

### Naming Convention

- Components: PascalCase (e.g., `DramaCard.tsx`)
- Functions: camelCase (e.g., `getDramaTitle`)
- Constants: UPPER_SNAKE_CASE (e.g., `API_BASE_URL`)
- Files: kebab-case untuk non-components (e.g., `use-debounce.ts`)

### File Structure

```
src/
├── app/           # Pages (Next.js App Router)
├── components/    # Reusable components
├── lib/          # Utilities & helpers
├── hooks/        # Custom hooks
└── types/        # TypeScript types
```

### CSS/Tailwind

- Gunakan Tailwind utility classes
- Hindari custom CSS jika memungkinkan
- Gunakan responsive classes (sm:, md:, lg:)
- Gunakan dark mode classes jika perlu

### Comments

- Tambahkan comments untuk logic yang kompleks
- Gunakan JSDoc untuk functions
- Hindari obvious comments

## Testing

Sebelum submit PR, pastikan:

```bash
# Lint check
npm run lint

# Build test
npm run build

# Run development
npm run dev
```

## Pull Request Guidelines

### PR Title

Gunakan format: `[Type] Short description`

Contoh:
- `[Feature] Add user authentication`
- `[Fix] Fix video player controls`
- `[Docs] Update README`

### PR Description

Include:
1. Deskripsi perubahan
2. Motivation (kenapa perubahan ini diperlukan)
3. Screenshots (jika ada perubahan UI)
4. Testing steps
5. Related issues (jika ada)

Template:
```markdown
## Description
Deskripsi singkat perubahan

## Motivation
Kenapa perubahan ini diperlukan

## Screenshots
(jika ada)

## Testing
Langkah-langkah untuk test perubahan

## Related Issues
Closes #123
```

## Bug Reports

Untuk melaporkan bug, buat issue dengan:

1. **Title**: Deskripsi singkat bug
2. **Description**: Deskripsi detail bug
3. **Steps to Reproduce**: Langkah-langkah reproduce bug
4. **Expected Behavior**: Behavior yang diharapkan
5. **Actual Behavior**: Behavior yang terjadi
6. **Screenshots**: (jika ada)
7. **Environment**: Browser, OS, dll

## Feature Requests

Untuk request fitur baru, buat issue dengan:

1. **Title**: Nama fitur
2. **Description**: Deskripsi detail fitur
3. **Motivation**: Kenapa fitur ini diperlukan
4. **Proposed Solution**: Solusi yang diusulkan
5. **Alternatives**: Alternatif solusi (jika ada)

## Questions?

Jika ada pertanyaan, silakan:
- Buat issue dengan label "question"
- Atau hubungi maintainer

## Code of Conduct

- Be respectful
- Be collaborative
- Be constructive
- Be patient

## License

Dengan berkontribusi, Anda setuju bahwa kontribusi Anda akan dilisensikan di bawah MIT License.
