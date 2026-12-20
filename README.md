# 🚀 Learn AI Interactive

> An interactive, gamified, offline-first platform for learning AI & data science — Python, NumPy, Pandas and Matplotlib — in **10 languages: English, فارسی, 中文, हिन्दी, Español, Français, Português, Русский, 日本語, Deutsch** (fa is RTL).

![Learn AI Interactive](docs/preview.png)

[![Live Demo](https://img.shields.io/badge/Live-Demo-6366f1?style=for-the-badge)](https://dani-devlop.github.io/LearnAi_interactive/)
[![License: MIT](https://img.shields.io/badge/License-MIT-8b5cf6?style=for-the-badge)](LICENSE)
[![Author](https://img.shields.io/badge/Author-Dani--Devlop-22d3ee?style=for-the-badge)](https://github.com/Dani-Devlop)

**Live demo:** https://dani-devlop.github.io/LearnAi_interactive/

---

## ✨ Features

### 📚 Complete interactive curriculum — 100 lessons in 10 languages
| Library | Beginner + Intermediate | Advanced | Total |
| --- | --- | --- | --- |
| Python Basics | 10 | — | 10 |
| NumPy | 11 | 4 | 15 |
| Pandas | 12 | 3 | 15 |
| Matplotlib | 10 | 2 | 12 |

- Every lesson: plain-language explanation (10 languages with en/fa fallback), **runnable code examples**, an exercise with auto-checked output, a 3-question quiz, common mistakes and further resources.
- Every single code sample in the repository was **executed and verified against its printed output** by an automated validator (120 real python runs).
- Advanced sections stay **locked until you finish ALL beginner lessons** of that library (the lock screen lists exactly which ones remain, each clickable); beginner lessons of NumPy/Pandas/Matplotlib are always open — including for anonymous visitors. Python Basics unlocks through the onboarding wizard for absolute beginners (with a skippable soft banner instead of a hard lock when the wizard was never done).

### 🐍 Real Python in the browser (Pyodide)
- Code editors (CodeMirror 6) inside every lesson and a full **Playground**.
- Runs on **Pyodide** (CPython compiled to WebAssembly) with `numpy`, `pandas`, `matplotlib`, `scipy`, `scikit-learn` loaded on demand.
- Matplotlib charts are captured from `plt.show()` and rendered inline.

### 🎬 Animation lab
- 12 interactive concept animations (array creation, reshape, broadcasting, indexing, slicing, row filtering, groupby, merge, line/bar/scatter/histogram drawing) with play / pause / replay / speed controls — built with Framer Motion.
- Each animation has a **"why does this happen?" explanation panel** and deep links (`/animations#reshape`).

### 🎮 Gamification (Duolingo-style)
- Daily **streak** 🔥, points, **6 levels** (Beginner → Master), **10 badges**, a fresh **daily challenge** (+50 points), confetti celebrations, and a self-comparison weekly leaderboard (100% local — no fake accounts, no tracking).

### 🌐 Decalanguage + RTL/LTR (v5)
- English (default), فارسی (RTL), 中文, हिन्दी, Español, Français, Português, Русский, 日本語, Deutsch — automatic `dir`/`lang` switching, Vazirmatn/Noto Sans SC/Devanagari/JP/Inter/JetBrains Mono unicode-range subsets, code always LTR. The fa locale is represented by the historical Lion-and-Sun flag of Iran (1907–1979).

### 📱 PWA — works offline
- Installable (manifest + icons), hand-rolled service worker precaching the app shell and Pyodide runtime, IndexedDB (via `idb`) + localStorage persistence for progress, saved codes and settings. Offline indicator + install prompt included.

### 🧭 Onboarding wizard & learning path
- 5 steps (experience, goal, daily time, display mode, language) that personalize the path, lock Python Basics for non-beginners and set the reading mode.
- **/learn roadmap page**: visual phases Python → NumPy → Pandas → Matplotlib with a progress line, overall progress ring, streak/points/level summary and a "continue learning" jump per library.

### 🌳 Sidebar lesson tree
- Every library expands into its full lesson tree (🌱 beginner / 🚀 advanced groups, ✅ done / 🔒 locked / ⭕ new status icons, current-lesson highlight) with **search across all 10 languages**, count badges, a mobile drawer (ESC / overlay close, focus trap, scroll lock) and persisted expand state.
- Lesson pages get a quick-jump "فهرست درس‌ها" popover, confetti + badge toast on completion (reduced-motion aware).

### 🎨 Awwwards-flavoured UI
- Dark/light/auto theme, glassmorphism cards, gradient text, **Three.js 3D hero** (particle sphere + wireframe core with mouse parallax — desktop; a gradient backdrop keeps mobile Lighthouse-fast), micro-interactions, custom cursor, confetti, responsive from 320px to 2560px with zero horizontal scroll.

### 📊 Dashboard upgrades
- 12-week activity **heatmap**, per-library progress bars, badge grid with locked/unlocked states, recently saved codes with one-click reload into the Playground.

### ⚙️ Settings
- Font size (3 steps), **reduce-motion toggle**, theme (dark/light/**auto**), language switcher, **export/import progress as JSON**, reset with confirmation.

### ♿ Quality & CI
- **43 automated Vitest tests**: gamification logic, content schema, i18n parity, the new v1.1 gating rules and navigation-route integrity.
- `npm run check-links` scans every built HTML file for dead internal links and **fails the CI workflow before deploy**; a post-build test suite asserts all 15 quality-bar routes + all 100 lesson pages exist; `npm run contrast` audits key controls in BOTH themes (>= 4.5:1) inside CI.
- **Playwright smoke suite** (`npm run smoke`) — 17 assertions: fresh visit renders the wizard in English with 10 languages, fa pick flips RTL and shows the golden Lion-and-Sun icon, sample clicks load code into the editor, opaque language menu in both themes, light-theme Run/Reset/Save contrast, 100-link drawer, playground run output, 360px safety, deep-link unlock, native zh titles + coverage chip, per-locale lazy chunk discipline, and the v6.1 legacy-locale reset (an old saved language is cleared once so English is the default; a newly picked language persists).
- axe-core clean on home, /learn, a lesson and the playground in BOTH themes; Lighthouse (desktop preset): 100 / 100 / 100 / 100.
- Skip-to-content link, aria-current navigation, ≥44px touch targets, focus rings, reduced-motion support.

---

## 🛠 Tech stack

Next.js 14 (App Router, static export) · React 18 · Three.js · Framer Motion · CodeMirror 6 · Pyodide · idb (IndexedDB) · Vitest · GitHub Actions + GitHub Pages

## 🚀 Run locally

```bash
git clone https://github.com/Dani-Devlop/LearnAi_interactive.git
cd LearnAi_interactive
npm install
npm run dev        # http://localhost:3000/LearnAi_interactive
npm test           # 43 tests
npm run build      # static export -> ./out (+ lesson manifest for the SW)
npm run check-links
npm run test:postbuild
npm run smoke      # Playwright suite against ./out (needs npx playwright install chromium)
```

The app uses a `basePath` of `/LearnAi_interactive` so it works on GitHub Pages project URLs out of the box.

## 📁 Project structure

```
├── .github/workflows/deploy.yml   # tests -> build -> check-links -> post-build tests -> Pages deploy
├── docs/preview.png               # README preview image
├── messages/                      # fa.json / en.json / ar.json
├── public/                        # manifest.webmanifest, sw.js, icons
├── src/
│   ├── app/                       # landing, learn, lesson/[id], playground,
│   │                              # animations, projects, challenges, dashboard,
│   │                              # glossary, settings, onboarding
│   ├── components/                # sidebar, topbar, code runner, quiz,
│   │   └── animations/            # 12 concept animations
│   ├── content/                   # 100 lessons + glossary + challenges + samples (.mjs data)
│   ├── lib/                       # i18n, storage, gamification, pyodide, content, progress
│   └── styles/globals.css         # design system
├── scripts/                       # gen-manifest, check-links, smoke (Playwright)
└── tests/                         # vitest suites
```

## 🌍 Language coverage (v6)

| Locale | UI strings | Lesson titles + goals | Lesson body | What you see |
|--------|------------|----------------------|-------------|--------------|
| 🇬🇧 English (default) | Full | Full | Full | Everything translated |
| 🇮🇷 فارسی (fa) | Full | Full | Full | Everything translated, RTL |
| 🇨🇳 中文 (zh) | Full | Native (100 lessons) | English | Coverage chip on lesson pages |
| 🇮🇳 हिन्दी (hi) | Full | Native (100 lessons) | English | Coverage chip on lesson pages |
| 🇪🇸 Español (es) | Full | Native (100 lessons) | English | Coverage chip on lesson pages |
| 🇫🇷 Français (fr) | Full | Native (100 lessons) | English | Coverage chip on lesson pages |
| 🇧🇷 Português (pt) | Full | Native (100 lessons) | English | Coverage chip on lesson pages |
| 🇷🇺 Русский (ru) | Full | Native (100 lessons) | English | Coverage chip on lesson pages |
| 🇯🇵 日本語 (ja) | Full | Native (100 lessons) | English | Coverage chip on lesson pages |
| 🇩🇪 Deutsch (de) | Full | Native (100 lessons) | English | Coverage chip on lesson pages |

- Every translated string is hand-authored (no machine translation).
- The language menu and the wizard mark each row: **Full** for fa/en, **UI + titles** for the other 8.
- In the 8 fallback locales every lesson page shows a small chip saying the body text is English;
  titles, goals, UI and navigation are fully native.
- Lesson bodies load as lazy chunks per library AND per locale — a first visit only downloads the
  app shell plus the active locale's chunks (first-load JS measured in RESUME.md).
- **v6.1**: English is the default for everyone — a language saved by a pre-v6.1 build is
  cleared exactly once (schema stamp `learnai.locale.v`), after which an explicit choice is
  always restored. The fa flag is the golden Lion-and-Sun (yellow lion + yellow sun) and the
  topbar controls share one height rhythm (44px buttons, compact chips) in RTL and LTR.

## 🧪 Content validation

All lesson code is machine-verified:

```bash
node scripts/validate_content.mjs   # executes every snippet with real python3
```

## 📄 License

Released under the [MIT License](LICENSE) — free forever, no accounts, no tracking, everything stays in your browser.

## 👤 Author

**Dani-Devlop** — [GitHub](https://github.com/Dani-Devlop)
