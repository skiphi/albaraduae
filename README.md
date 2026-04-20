# albaraduae

A modern ecommerce demo for [Barad Atlanta Trading LLC](https://albaraduae.com/) — an authorized distributor of cold chain, refrigeration, and cold-room hardware based in Sharjah, UAE.

**Live:** https://skiphi.github.io/albaraduae/

## Stack

- **React 19** + **Vite 8** + **TypeScript**
- **Tailwind CSS** for styling
- **GSAP 3** + **@gsap/react** + **ScrollTrigger** for animations
- **Lenis** for smooth scrolling
- **React Router v7** for routing (with GitHub Pages SPA fallback)
- **Zustand** for the quote cart
- **React Hook Form** + **Zod** for form validation

## Features

- Royal-blue + white ecommerce layout matching the original brand
- Hero carousel with char-split reveals and mouse-parallax
- Ten category grid, brand strip, featured / new / deals product rails
- Five-panel branded route transition + logo-glint loader
- Product detail pages with specs, compatibility, applications, downloads
- B2B quote cart (persisted to localStorage) and review flow
- Fully responsive, respects `prefers-reduced-motion`

## Local development

```bash
cd web
npm install
npm run dev   # http://localhost:5173
```

## Production build

```bash
cd web
npm run build
npm run preview
```

## Deployment

Pushes to `main` trigger `.github/workflows/deploy.yml`, which builds the app with `BUILD_BASE=/albaraduae/` and deploys `web/dist/` to GitHub Pages.

To enable Pages after the first push:

1. Repo → **Settings** → **Pages** → **Build and deployment** → Source: **GitHub Actions**.
2. Re-run the workflow if needed (Actions tab → latest run → *Re-run all jobs*).

## Project layout

```
albaraduae/
├── photos/                    # original source images
├── web/
│   ├── public/photos/         # images served at BASE_URL + /photos
│   ├── src/
│   │   ├── components/        # Nav, Footer, ProductCard, home sections, etc.
│   │   ├── data/              # dummy product / brand / category / industry data
│   │   ├── lib/               # gsap, smoothScroll, asset(path) helper
│   │   ├── pages/             # Home, Shop, ProductDetail, About, …
│   │   └── store/             # Zustand quote store
│   ├── index.html
│   ├── tailwind.config.js
│   └── vite.config.ts
└── .github/workflows/deploy.yml
```

---

Demo only. Product data is representative placeholder — real catalog pending.
