# RoastersGeh — Crafted by [codinggeh.com](https://codinggeh.com)

> A high-performance, artisanal coffee shop landing page built with SvelteKit.

---

## Overview

RoastersGeh is a static, SEO-optimized landing site for a premium coffee brand. It features smooth animations (GSAP), custom cursor, preloader, internationalization (EN/ID), and a dark, modern design aligned with the brand.

- **Stack:** SvelteKit 2, Svelte 5, TypeScript, Tailwind CSS 4, Vite 7
- **Deploy:** Static export (`@sveltejs/adapter-static`), pre-configured for **Netlify** deployment.

---

## Features

- **Responsive** — Mobile-first, works across all screen sizes
- **i18n** — English & Indonesian via [svelte-i18n](https://github.com/kaisermann/svelte-i18n)
- **SEO** — JSON-LD (WebSite, WebPage, Person), Open Graph, Twitter cards, meta tags
- **Animations** — GSAP + ScrollTrigger, Lenis smooth scroll, preloader sequence
- **Aesthetics** — Custom SVG favicon, PWA-ready manifest, modern dark theme
- **Brand** — RoastersGeh (coffee) + codinggeh.com (developer credit) consistently applied

---

## Tech Stack

| Category  | Technology                                                                              |
| --------- | --------------------------------------------------------------------------------------- |
| Framework | [SvelteKit](https://kit.svelte.dev/) 2                                                  |
| UI        | [Svelte](https://svelte.dev/) 5                                                         |
| Language  | [TypeScript](https://www.typescriptlang.org/) 5                                         |
| Styling   | [Tailwind CSS](https://tailwindcss.com/) 4                                              |
| Build     | [Vite](https://vitejs.dev/) 7                                                           |
| i18n      | [svelte-i18n](https://github.com/kaisermann/svelte-i18n)                                |
| Animation | [GSAP](https://greensock.com/gsap/) 3, [Lenis](https://github.com/studio-freight/lenis) |
| Export    | `@sveltejs/adapter-static`                                                              |
| Hosting   | [Netlify](https://www.netlify.com/)                                                     |

---

## Project Structure

```
├── src/
│   ├── app.css              # Global styles, Tailwind, theme variables
│   ├── app.html             # HTML shell with favicon & manifest links
│   ├── lib/
│   │   ├── components/      # Navbar, Hero, About, Menu, Gallery, Contact, Footer, Preloader, etc.
│   │   ├── translations/    # en.json, id.json (RoastersGeh brand content)
│   │   ├── i18n.ts          # svelte-i18n setup
│   │   └── stores/          # (optional) app stores
│   └── routes/
│       ├── +layout.svelte   # Root layout, SEO meta, JSON-LD, Lenis/GSAP
│       └── +page.svelte     # Home page composition
├── static/
│   ├── favicon.svg          # Hand-crafted brand icon
│   ├── manifest.webmanifest # PWA manifest
│   └── robots.txt
├── netlify.toml             # Netlify deployment configuration
├── svelte.config.js
├── vite.config.ts
├── package.json
└── LICENSE
```

---

## Getting Started

### Prerequisites

- **Node.js** 18+ (recommended: 20 LTS)
- **npm** or **pnpm** or **yarn**

### Install

```bash
git clone <repository-url>
cd coffe-shop-landing-main
npm install
```

### Development

```bash
npm run dev
```

Runs the app at [http://localhost:5173](http://localhost:5173).

### Build (static)

```bash
npm run build
```

Output is in the `build/` directory.

---

## Environment & Deployment

### Netlify (Recommended)

This project is pre-configured for Netlify via `netlify.toml`. Simply connect your repository to Netlify and it will automatically:

1. Run `npm run build`
2. Publish the `build` directory
3. Handle single-page application routing and security headers.

---

## License

This project is licensed under the **MIT License**.

---

## Credits

- **Design & development:** [codinggeh.com](https://codinggeh.com)
- **Demo Live:** [roasters-geh.netlify.app](https://roasters-geh.netlify.app)
- **Brand:** RoastersGeh

---

_Crafted with passion by [codinggeh.com](https://codinggeh.com)._
