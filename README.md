# 🚀 Kishan Rana's 3D Web Portfolio

A 3D developer portfolio built with **React**, **TypeScript**, **Three.js**, **GSAP**, and **WebGL**.

Built on a template my cousin shared with me, then rewritten with my own content, projects, and contact details.

## ✨ Highlights

- Custom interactive 3D avatar powered by **Three.js**
- Smooth entrance animations & scrolling with **GSAP & Lenis**
- Dark-mode aesthetic, fully responsive
- A bonus **Play Chess** page against a built-in chess engine
- Clean, modular **React + TypeScript** architecture

## 🧰 Tech Stack

- **Frontend:** React, TypeScript, HTML5
- **3D & Rendering:** Three.js, React Three Fiber, WebGL, DRACOLoader
- **Animations:** GSAP (GreenSock), ScrollTrigger, Lenis Smooth Scroll
- **Styling:** Vanilla CSS
- **Deployment:** Vercel

## 🚀 Deploying

This is a single-page app (client-side routing for `/play` and `/myworks`), so the
host needs to serve `index.html` for any path. That's already handled for you:

- **Netlify** — `netlify.toml` + `public/_redirects` set the build command,
  publish directory (`dist`), and the catch-all redirect. Just connect the repo,
  no manual config needed.
- **Vercel** — `vercel.json` already has the same catch-all rewrite.

If you ever see a "Page not found" host error after deploying (but it works fine
locally), it's almost always this exact issue on whichever new host you're trying.

## 🚀 Running Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## ✏️ Adding project screenshots

All three current projects (SheharBuddy, YOLO-Memoria, 3D Interactive Portfolio)
already have screenshots wired up in `src/config.ts`.

For a **new** project without a screenshot yet, set `image: null` and add a
`// TODO-SCREENSHOT` comment next to it. `WorkImage.tsx` and `MyWorks.tsx` will
automatically show a "screenshot coming soon" placeholder card until you:

1. Drop the image into `public/images/` (e.g. `newproject.png`).
2. Change that project's line in `src/config.ts` to:
   ```ts
   image: "/images/newproject.png",
   ```

## 🪪 License

MIT License. See [LICENSE](LICENSE).
