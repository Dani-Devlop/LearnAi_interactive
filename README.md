# 🚀 Learn AI Interactive

> An interactive, gamified, offline-first platform for learning AI & data science — Python, NumPy, Pandas and Matplotlib — in **Persian, English and Arabic** (full RTL/LTR).

![Learn AI Interactive](docs/preview.png)

[![Live Demo](https://img.shields.io/badge/Live-Demo-6366f1?style=for-the-badge)](https://dani-devlop.github.io/LearnAi_interactive-/)
[![License: MIT](https://img.shields.io/badge/License-MIT-8b5cf6?style=for-the-badge)](LICENSE)
[![Author](https://img.shields.io/badge/Author-Dani--Devlop-22d3ee?style=for-the-badge)](https://github.com/Dani-Devlop)

**Live demo:** https://dani-devlop.github.io/LearnAi_interactive-/

---

## ✨ Features

### 📚 Complete interactive curriculum — 52 lessons
| Library | Beginner + Intermediate | Advanced | Total |
| --- | --- | --- | --- |
| Python Basics | 10 | — | 10 |
| NumPy | 11 | 4 | 15 |
| Pandas | 12 | 3 | 15 |
| Matplotlib | 10 | 2 | 12 |

- Every lesson: plain-language explanation (3 languages), **runnable code examples**, an exercise with auto-checked output, a 3-question quiz, common mistakes and further resources.
- Every single code sample in the repository was **executed and verified against its printed output** by an automated validator (120 real python runs).
- Advanced sections stay **locked until you finish 80% of the beginner track** of that library; Python Basics unlocks through the onboarding wizard for absolute beginners.

### 🐍 Real Python in the browser (Pyodide)
- Code editors (CodeMirror 6) inside every lesson and a full **Playground**.
- Runs on **Pyodide** (CPython compiled to WebAssembly) with `numpy`, `pandas`, `matplotlib`, `scipy`, `scikit-learn` loaded on demand.
- Matplotlib charts are captured from `plt.show()` and rendered inline.

### 🎬 Animation lab
- 12 interactive concept animations (array creation, reshape, broadcasting, indexing, slicing, row filtering, groupby, merge, line/bar/scatter/histogram drawing) with play / pause / replay / speed controls — built with Framer Motion.

### 🎮 Gamification (Duolingo-style)
- Daily **streak** 🔥, points, **6 levels** (Beginner → Master), **10 badges**, a fresh **daily challenge** (+50 points), confetti celebrations, and a self-comparison weekly leaderboard (100% local — no fake accounts, no tracking).

### 🌐 Trilingual + RTL/LTR
- Persian (default), English, Arabic — automatic `dir`/`lang` switching, Vazirmatn/Inter/JetBrains Mono fonts, code always LTR.

### 📱 PWA — works offline
- Installable (manifest + icons), hand-rolled service worker precaching the app shell and Pyodide runtime, IndexedDB (via `idb`) + localStorage persistence for progress, saved codes and settings. Offline indicator + install prompt included.

### 🧭 Onboarding wizard
- 5 steps (experience, goal, daily time, display mode, language) that personalize the path, lock Python Basics for non-beginners and set the reading mode.

### 🎨 Awwwards-flavoured UI
- Dark/light theme, glassmorphism cards, gradient text, **Three.js 3D hero** (particle sphere + wireframe core with mouse parallax), micro-interactions, custom cursor, confetti, responsive from 320px to 2560px.

### ♿ Quality
- 29 automated unit/integrity tests (Vitest) for gamification logic, content schema and i18n key parity.
- Keyboard-friendly focus states, ARIA labels, reduced-motion support.

---

## 🛠 Tech stack

Next.js 14 (App Router, static export) · React 18 · Three.js · Framer Motion · CodeMirror 6 · Pyodide · idb (IndexedDB) · Vitest · GitHub Actions + GitHub Pages

## 🚀 Run locally

```bash
git clone https://github.com/Dani-Devlop/LearnAi_interactive-.git
cd LearnAi_interactive-
npm install
npm run dev        # http://localhost:3000/LearnAi_interactive-
npm test           # 29 tests
npm run build      # static export -> ./out
```

The app uses a `basePath` of `/LearnAi_interactive-` so it works on GitHub Pages project URLs out of the box.

## 📁 Project structure

```
├── .github/workflows/deploy.yml   # build + deploy to GitHub Pages
├── docs/preview.png               # README preview image
├── messages/                      # fa.json / en.json / ar.json
├── public/                        # manifest.webmanifest, sw.js, icons
├── src/
│   ├── app/                       # landing, learn, lesson/[id], playground,
│   │                              # animations, projects, challenges, dashboard,
│   │                              # glossary, settings, onboarding
│   ├── components/                # sidebar, topbar, code runner, quiz,
│   │   └── animations/            # 12 concept animations
│   ├── content/                   # 52 lessons + glossary + challenges + samples (.mjs data)
│   ├── lib/                       # i18n, storage, gamification, pyodide, content, progress
│   └── styles/globals.css         # design system
└── tests/                         # vitest suites
```

## 🧪 Content validation

All lesson code is machine-verified:

```bash
node scripts/validate_content.mjs   # executes every snippet with real python3
```

## 📄 License

Released under the [MIT License](LICENSE) — free forever, no accounts, no tracking, everything stays in your browser.

## 👤 Author

**Dani-Devlop** — [GitHub](https://github.com/Dani-Devlop)
