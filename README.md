<div align="center">

# 🚀 Learn AI Interactive

**An interactive, gamified, offline-first platform for learning AI & data science — Python, NumPy, Pandas and Matplotlib — in 10 languages.**

English (default) · فارسی (RTL) · 中文 · हिन्दी · Español · Français · Português · Русский · 日本語 · Deutsch

[![CI](https://github.com/Dani-Devlop/LearnAi_interactive/actions/workflows/deploy.yml/badge.svg)](https://github.com/Dani-Devlop/LearnAi_interactive/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-8b5cf6?style=flat)](LICENSE)
[![Lighthouse](https://img.shields.io/badge/Lighthouse-100%2F100%2F100%2F100-22c55e?style=flat)](#-quality--ci)
[![PWA](https://img.shields.io/badge/PWA-offline--ready-38bdf8?style=flat)](#-pwa--works-offline)
[![Tests](https://img.shields.io/badge/tests-66%20vitest%20%2B%2017%20smoke-f59e0b?style=flat)](#-quality--ci)

[**🌐 Open the live site**](https://dani-devlop.github.io/LearnAi_interactive/) · [**Install as an app**](https://dani-devlop.github.io/LearnAi_interactive/) (PWA) · [Getting started](#-run-locally)

<img src="docs/screenshots-v6.png" alt="Learn AI Interactive — home, learning path, lessons, playground, animations, projects, dashboard and challenges" width="100%">

*Home · Learning Path · Interactive Lessons · Python Playground · Animation Lab · Projects · Dashboard · Daily Challenges*

</div>

---

## ✨ What's inside

### 📚 100 interactive lessons across 4 libraries

| Library | Beginner | Advanced | Total |
| --- | ---: | ---: | ---: |
| Python Basics | 17 | — | **17** |
| NumPy | 22 | 7 | **29** |
| Pandas | 26 | 8 | **34** |
| Matplotlib | 17 | 3 | **20** |
| **Total** | **82** | **18** | **100** |

- Every lesson has a plain-language explanation, **runnable code**, an exercise with auto-checked output, a 3-question quiz, common mistakes and further resources.
- Every code sample in the repository was **executed and verified against its printed output** by an automated validator (real `python3` runs).
- Advanced sections stay **locked until you finish ALL beginner lessons** of that library (the lock screen lists exactly which ones remain, each clickable). Beginner lessons are always open — including for anonymous visitors.

### 🐍 Real Python in the browser (Pyodide)

- CodeMirror 6 editors inside every lesson and a full **Playground**.
- Runs **Pyodide** (CPython compiled to WebAssembly) with `numpy`, `pandas`, `matplotlib`, `scipy`, `scikit-learn` loaded on demand.
- Matplotlib charts are captured from `plt.show()` and rendered inline.

### 🎬 Animation Lab — 22 concept animations

Array creation, reshape, broadcasting, indexing, slicing, row filtering, groupby, merge, pivot/melt, string accessors, line/bar/scatter/histogram charts and more — with play / pause / replay / speed controls, a **"why does this happen?"** explanation panel and deep links (`/animations#reshape`).

### 🎮 Gamification (Duolingo-style)

Daily **streak** 🔥, points, **6 levels** (Beginner → Master), **10 badges**, a fresh **daily challenge** (+50 points), confetti celebrations and a self-comparison weekly leaderboard — 100% local, no accounts, no tracking.

### 🌐 10 languages + RTL/LTR

- **English is the default**; every other language is one tap away in the topbar, the wizard or Settings.
- fa renders fully RTL with automatic `dir`/`lang` switching; code stays LTR.
- Fonts ship as self-hosted `unicode-range` subsets (Vazirmatn, Noto Sans SC, Devanagari, JP, Inter, JetBrains Mono).
- The fa locale is represented by the authentic **Lion-and-Sun flag of Iran** — the 1964–1979 state standardization (public domain), shipped as a high-resolution image.
- Lesson titles and goals are hand-authored natives in all 10 languages; lesson **bodies** are fully translated for fa and English (see the [coverage table](#-language-coverage)).

### 📱 PWA — works offline

Installable (manifest + icons), a hand-rolled service worker precaching the app shell, the active locale's chunks and the Pyodide runtime, IndexedDB + localStorage persistence for progress, saved codes and settings. Offline indicator and install prompt included.

### 🧭 Onboarding wizard & learning path

A 5-step wizard (experience, goal, daily time, display mode, language) personalizes the path, and the **/learn roadmap** visualizes phases Python → NumPy → Pandas → Matplotlib with a progress line, progress ring and a "continue learning" jump per library.

### 🌳 Sidebar lesson tree & navigation

Full lesson tree per library (🌱 beginner / 🚀 advanced, ✅ done / 🔒 locked / ⭕ new), **search across all 10 languages**, count badges, a mobile drawer with focus trap, a quick-jump popover on lesson pages and prev/next navigation.

### 🎨 Polished UI

Dark/light/**auto** theme, glassmorphism cards, gradient text, a **Three.js 3D hero** (desktop; a gradient backdrop keeps mobile Lighthouse-fast), micro-interactions, custom cursor, confetti — responsive from 320px to 2560px with zero horizontal scroll.

### 📊 Dashboard & projects

12-week activity **heatmap**, per-library progress bars, badge grid, recently saved codes with one-click reload into the Playground, and guided **projects** (calculator, number guessing game, estimating π, NumPy report cards).

---

## 🌍 Language coverage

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

- Every translated string is **hand-authored** — no machine translation, no external LLMs.
- In the 8 fallback locales each lesson page shows a small chip stating that the body text is English; titles, goals, UI and navigation are fully native.
- Lesson bodies load as **lazy chunks per library AND per locale** — a first visit downloads only the app shell plus the active locale's chunks (measured: −40% first-load JS on `/` vs v5; details in RESUME.md).
- **v6.1+**: English is the default for everyone — a language saved by an older build is cleared exactly once (schema stamp `learnai.locale.v`), after which an explicit choice is always restored.

## 🛠 Tech stack

Next.js 14 (App Router, static export) · React 18 · Three.js · Framer Motion · CodeMirror 6 · Pyodide · idb (IndexedDB) · Vitest · Playwright · GitHub Actions + GitHub Pages

## 🚀 Run locally

```bash
git clone https://github.com/Dani-Devlop/LearnAi_interactive.git
cd LearnAi_interactive
npm install
npm run dev        # http://localhost:3000/LearnAi_interactive
npm test           # 66 vitest tests
npm run build      # static export -> ./out (+ SW manifest)
npm run check-links
npm run test:postbuild
npm run smoke      # 17-assertion Playwright suite against ./out
                   # (needs: npx playwright install chromium)
```

The app uses a `basePath` of `/LearnAi_interactive` so it works on GitHub Pages project URLs out of the box.

## 📁 Project structure

```
├── .github/workflows/deploy.yml   # tests -> build -> contrast -> check-links -> post-build tests -> Pages deploy
├── docs/screenshots-v6.png        # README screenshot collage (4 columns x 2 rows)
├── messages/                      # 10 UI locale files (en, fa, zh, hi, es, fr, pt, ru, ja, de)
├── public/                        # manifest.webmanifest, sw.js, icons (incl. fa.png Lion-and-Sun flag)
├── src/
│   ├── app/                       # landing, learn, lesson/[id], playground, animations,
│   │                              # projects, challenges, dashboard, glossary, settings, onboarding
│   ├── components/                # sidebar, topbar, code runner, quiz, wizard, animations/
│   ├── content/                   # 100 lessons + glossary + challenges + samples (.mjs data),
│   │                              # meta/ + bodies/ + titles/ lazy chunks (per library & locale)
│   ├── lib/                       # i18n, storage, gamification, pyodide, content, progress
│   └── styles/globals.css         # design system
├── scripts/                       # build helpers, check-links, smoke & live-verify (Playwright)
└── tests/                         # vitest suites
```

## 🧪 Content validation

All lesson code is machine-verified:

```bash
node scripts/validate_content.mjs   # executes every snippet with real python3
```

## 🧯 Quality & CI

- **66 Vitest tests** in 7 suites: gamification logic, content schema, i18n parity across 10 locales, lesson-field completeness (title + goal × 10 languages × 100 lessons), navigation-route integrity.
- **17-assertion Playwright smoke suite**: English-first fresh visit, RTL + flag icon, sample click-loading, opaque language menu in both themes, light-theme contrast, 100-link drawer, playground run output, 360px safety, deep-link unlock, native zh titles, per-locale chunk discipline and the one-time locale reset.
- `check-links` scans every built HTML file for dead internal links and **fails CI before deploy**; contrast audits key controls in **both** themes (≥ 4.5:1); axe-core clean on 4 key pages in both themes.
- **Lighthouse (desktop preset): 100 / 100 / 100 / 100** — first visit and returning visit.
- CI deploys on every push to `main`: tests → build → contrast → check-links → post-build tests → Pages.

## 🙌 Credits

- The fa locale icon is the standardised **Lion-and-Sun state flag of Iran (1964–1979)**, a historical flag in the public domain (source standardization via Wikimedia Commons), rebuilt as a high-resolution PNG.
- Powered by [Pyodide](https://pyodide.org/), [CodeMirror](https://codemirror.net/), [Three.js](https://threejs.org/) and [Framer Motion](https://www.framer.com/motion/).

## 📄 License

Released under the [MIT License](LICENSE) — free forever, no accounts, no tracking, everything stays in your browser.

## 👤 Author

**Dani-Devlop** — [GitHub](https://github.com/Dani-Devlop)
