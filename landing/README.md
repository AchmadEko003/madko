# MADKO Landing

Landing page resmi untuk ekosistem **MADKO** (`madko.id`) — rumah bagi berbagai aplikasi web, utilitas praktis, dan eksperimen digital, dimulai dari **MadTools** (`tools.madko.id`, *Live*) dan **MadExtractor** (*Coming Soon*).

## Tech Stack

- **Framework:** Nuxt 4 + Vue 3
- **Styling:** Tailwind CSS (`@nuxtjs/tailwindcss`)
- **Language & Tooling:** TypeScript, ESLint (`@nuxt/eslint`), `@nuxtjs/i18n`
- **Package Manager / Runtime:** Bun (`bun.lock`)

## Fitur Utama

- **Bilingual (ID / EN):** Dukungan Bahasa Indonesia dan Bahasa Inggris di seluruh halaman melalui `useLanguage`.
- **Light & Dark Mode:** Tema terang (`#FCFDFD`) dan tema gelap Deep Charcoal (`#1B1918`) dengan warna brand **Madko Sky Blue (`#1D9BF0`)**.
- **App Launcher & Command Palette:** Menu launcher 9-titik serta pencarian cepat (`Ctrl+K` / `Cmd+K`) untuk navigasi aplikasi dan halaman.
- **MadTools Playground:** Pratinjau interaktif simulasi **Kompres PDF** dan **Gabung PDF** langsung di beranda.
- **Katalog & Dokumen Legal Per Aplikasi:** Halaman `/products`, `/terms`, dan `/privacy` dengan pemisahan cakupan umum dan per aplikasi (`general`, `tools`, `extractor`).

## Struktur Folder

```text
landing/
├── app/
│   ├── assets/css/        # Global styles & base theme variables
│   ├── components/
│   │   ├── home/          # HeroSection, ProductExplorer, MadToolsPlayground, FaqSection, CtaCloser
│   │   ├── layout/        # AppHeader, AppFooter
│   │   └── ui/            # AppLauncher, CommandPalette, ThemeToggle, LanguageSwitcher, dll.
│   ├── composables/       # useLanguage, useTheme, useConstellation, useLegalDocs, useToast
│   ├── pages/             # index.vue (/), products.vue (/products), terms.vue (/terms), privacy.vue (/privacy)
│   └── app.vue
├── public/                # favicon.svg, favicon.ico, apple-touch-icon.png, og-image.png, logo-light/dark.svg
├── nuxt.config.ts
├── tailwind.config.ts
└── package.json
```

## Menjalankan Secara Lokal

Pastikan **Bun** (atau Node.js) sudah terpasang, lalu jalankan dari folder `landing/`:

```bash
# Install dependencies
bun install

# Jalankan development server (http://localhost:3000)
bun run dev
```

## Build & Preview Produksi

```bash
# Build untuk produksi
bun run build

# Preview hasil build produksi secara lokal
bun run preview

# Generate static site (opsional)
bun run generate
```
