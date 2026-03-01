# RoastersGeh — Dikembangkan oleh [codinggeh.com](https://codinggeh.com)

> Landing page kedai kopi artisan berkinerja tinggi yang dibangun dengan SvelteKit.

---

## Ringkasan

RoastersGeh adalah situs landing statis yang dioptimalkan untuk SEO, untuk brand kopi premium. Fitur utama: animasi halus (GSAP), kursor kustom, preloader, internasionalisasi (EN/ID), dan desain gelap yang selaras dengan brand.

- **Stack:** SvelteKit 2, Svelte 5, TypeScript, Tailwind CSS 4, Vite 7
- **Deploy:** Export statis (`@sveltejs/adapter-static`), siap dideploy ke **Netlify**.

---

## Fitur

- **Responsif** — Mobile-first, tampil baik di semua ukuran layar
- **i18n** — Bahasa Inggris & Indonesia via [svelte-i18n](https://github.com/kaisermann/svelte-i18n)
- **SEO** — JSON-LD (WebSite, WebPage, Person), Open Graph, Twitter cards, meta tag
- **Animasi** — GSAP + ScrollTrigger, Lenis smooth scroll, urutan preloader
- **Estetika** — Favicon SVG kustom, manifest siap PWA, tema gelap modern
- **Brand** — RoastersGeh (kopi) + codinggeh.com (kredit developer) diterapkan konsisten

---

## Tech Stack

| Kategori  | Teknologi                                                                               |
| --------- | --------------------------------------------------------------------------------------- |
| Framework | [SvelteKit](https://kit.svelte.dev/) 2                                                  |
| UI        | [Svelte](https://svelte.dev/) 5                                                         |
| Bahasa    | [TypeScript](https://www.typescriptlang.org/) 5                                         |
| Styling   | [Tailwind CSS](https://tailwindcss.com/) 4                                              |
| Build     | [Vite](https://vitejs.dev/) 7                                                           |
| i18n      | [svelte-i18n](https://github.com/kaisermann/svelte-i18n)                                |
| Animasi   | [GSAP](https://greensock.com/gsap/) 3, [Lenis](https://github.com/studio-freight/lenis) |
| Export    | `@sveltejs/adapter-static`                                                              |
| Hosting   | [Netlify](https://www.netlify.com/)                                                     |

---

## Struktur Proyek

```
├── src/
│   ├── app.css              # Gaya global, Tailwind, variabel tema
│   ├── app.html             # Shell HTML dengan link favicon & manifest
│   ├── lib/
│   │   ├── components/      # Navbar, Hero, About, Menu, Gallery, Contact, Footer, Preloader, dll.
│   │   ├── translations/    # en.json, id.json (Konten brand RoastersGeh)
│   │   ├── i18n.ts          # Setup svelte-i18n
│   │   └── stores/          # Store aplikasi (opsional)
│   └── routes/
│       ├── +layout.svelte   # Layout utama, meta SEO, JSON-LD, Lenis/GSAP
│       └── +page.svelte     # Komposisi halaman utama
├── static/
│   ├── favicon.svg          # Ikon brand SVG
│   ├── manifest.webmanifest # Manifest PWA
│   └── robots.txt
├── netlify.toml             # Konfigurasi deployment Netlify
├── svelte.config.js
├── vite.config.ts
├── package.json
└── LICENSE
```

---

## Memulai

### Persyaratan

- **Node.js** 18+ (disarankan: 20 LTS)
- **npm** atau **pnpm** atau **yarn**

### Instalasi

```bash
git clone <url-repositori>
cd coffe-shop-landing-main
npm install
```

### Pengembangan

```bash
npm run dev
```

Aplikasi berjalan di [http://localhost:5173](http://localhost:5173).

### Build (statis)

```bash
npm run build
```

Hasil build ada di folder `build/`.

---

## Lingkungan & Deploy

### Netlify (Disarankan)

Proyek ini sudah dikonfigurasi untuk Netlify melalui `netlify.toml`. Cukup hubungkan repositori Anda ke Netlify dan ia akan secara otomatis:

1. Menjalankan `npm run build`
2. Memublikasikan direktori `build`
3. Menangani routing SPA dan header keamanan.

---

## Lisensi

Proyek ini dilisensikan di bawah **MIT License**.

---

## Kredit

- **Desain & Pengembangan:** [codinggeh.com](https://codinggeh.com)
- **Demo Langsung:** [roasters-geh.netlify.app](https://roasters-geh.netlify.app)
- **Brand:** RoastersGeh

---

_Dibuat dengan penuh dedikasi oleh [codinggeh.com](https://codinggeh.com)._
