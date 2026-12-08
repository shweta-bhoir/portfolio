# Shweta Bhoir — Portfolio

A fast, animated, fully responsive personal portfolio built with plain **HTML, CSS and JavaScript** — no build step, no framework, deploys anywhere.

![Web Developer Portfolio](https://img.shields.io/badge/Web-Developer-14b88a) ![No build step](https://img.shields.io/badge/build-none-brightgreen)

## ✨ Features
- Animated hero with typewriter effect and gradient text
- Scroll-reveal animations (IntersectionObserver)
- Animated stat counters
- Dark / light theme toggle (remembers your choice)
- Sticky nav with active-section highlight + scroll progress bar
- Experience timeline, skills grid, project cards
- Downloadable résumé (`resume.pdf`)
- Accessible, respects `prefers-reduced-motion`

## 📁 Files
```
portfolio/
├── index.html    # markup + content
├── styles.css    # all styling + animations
├── script.js     # interactions
├── resume.pdf    # downloadable CV (linked from the nav)
└── README.md
```

## 🚀 Run locally
Just open `index.html` in a browser. Or serve it:
```bash
npx serve .      # then open the printed URL
```

## ☁️ Deploy to Vercel
No configuration needed — it's a static site.
1. Push this folder to a GitHub repo.
2. On [vercel.com](https://vercel.com) → **Add New → Project** → import the repo.
3. Framework preset: **Other**. Leave build & output settings empty. **Deploy.**

See the top-level `SETUP.md` for the full step-by-step guide.

## 🔧 Make it yours
- Replace `github.com/shwetabhoir` and the demo URLs in `index.html` with your real links.
- Swap `resume.pdf` for your latest résumé.
- Tweak brand colours at the top of `styles.css` (`--accent`, `--accent-2`).

---
Built by Shweta Bhoir.
