# RBT Portfolio — Reach Build Trust

A premium 3D animated portfolio website for **RBT**, a startup digital studio.

## Features

- **Interactive 3D hero** — Three.js scene with icosahedron, orbiting rings, particle field, and mouse parallax
- **Cinematic animations** — GSAP scroll reveals, preloader, tilt cards, and counter animations
- **Premium dark UI** — Glass navigation, gradient accents (cyan · violet · gold), and film grain overlay
- **Full sections** — About, Pillars (Reach/Build/Trust), Services, Process, CTA, and Contact form
- **Responsive** — Mobile menu and adaptive layouts

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Build for Production

```bash
npm run build
npm run preview
```

## Tech Stack

- [Vite](https://vitejs.dev/)
- [Three.js](https://threejs.org/)
- [GSAP](https://gsap.com/)

## Customize

- **Contact email** — Update `hello@rbt.studio` in `index.html`
- **Services / copy** — Edit section content in `index.html`
- **Colors** — CSS variables in `src/style.css` (`:root`)
- **3D scene** — `src/hero3d.js`
