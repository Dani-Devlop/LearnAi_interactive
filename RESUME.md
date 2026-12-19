# RESUME.md — v3 state (updated 2026-12-20)

## What is DONE (all pushed to main of Dani-Devlop/LearnAi_interactive)

1. **Migration**: full 23-commit history moved from LearnAi_interactive- (SHA-1) into
   LearnAi_interactive (SHA-256) via git fast-export|fast-import + merge; basePath,
   README, scripts BASE updated; Pages enabled (build_type=workflow); CI fixed for
   SHA-256 repos (`init.defaultObjectFormat` before actions/checkout).
2. **PART A**: onboarding client guard (localStorage `onboarding.v3`, ?next= kept),
   language-first wizard (10 native names + RTL/LTR badge, instant flip), skip link
   writes defaults, wizard reopen from Topbar + Settings, clickable progress segments,
   >=48px targets, CursorDot floating widget removed (allowlist clean).
3. **PART D**: 10 locales (fa/en/ar/ckb/ur/tr/es/fr/de/ru), messages parity 302 keys x 10,
   RTL = fa/ar/ckb/ur, locale->en->fa fallback via Proxy in content.js, self-hosted
   fonts via next/font (Vazirmatn/Inter/Noto Sans Arabic/Noto Naskh Arabic/JetBrains Mono).
4. **PART C**: 100 lessons (python 17, numpy 29, pandas 34, matplotlib 20), all topics of
   the checklist covered (tests/curriculum.test.mjs encodes every topic->lesson id),
   capstones: python-16-project-game, numpy-15-project-monte-carlo, pandas-15-project-real-data
   (+34-project-weather advanced), mpl-10-project-dashboard (+20 scientific-figure).
   All 299 code snippets executed with python3 and output-verified (scripts/validate_lessons.py
   kept OUTSIDE the repo in the assistant workspace).
5. **PART E**: vitest 53 tests green; check-links zero dead; postbuild green; Playwright
   smoke 10/10 (scripts/smoke.mjs); axe 0 violations on /, /learn, lesson, playground;
   Lighthouse mobile: first visit 44/100/100/100 (throttled 4x CPU + slow 4G),
   warm/unthrottled (returning-visit proxy) 87/100/100/100.
6. **Animations**: 22 (12 legacy + axis, broadcast-grid, where-mask, concat-stack,
   groupby-transform, pivot-melt, resample-rolling, str-accessor, gridspec, colormap).

## REMAINING (ordered)

1. **Per-locale/per-library lazy content chunks**: every page bundles ~1.4 MB JS because
   Sidebar/progress import the full lesson objects. Plan: create src/lib/lesson-index.js
   (slim: id/library/level/order/points/minutes/title/animation only) consumed by
   Sidebar, progress.jsx, LibraryClient, DashboardClient, learn pages; full bodies stay in
   lessons-*.mjs and get dynamic-imported only by LessonClient. Expected: Lighthouse
   first-visit performance from 44 to 70+.
2. **Full 10-locale lesson field translation**: lesson bodies are authored in fa/en/ar;
   tr/es/fr/de/ru/ckb/ur lesson text falls back to en via the Proxy (UI is fully
   translated). If wanted, translate per-lesson fields locale by locale — the fallback
   chain and tests already accept them.
3. Optional: GitHub repo setting "Deploy from branch" is NOT used (workflow deploy is
   correct for a Next.js build); wrong repo (LearnAi_interactive-) left intact as backup.

## Exact next commands

```
git clone https://github.com/Dani-Devlop/LearnAi_interactive.git
cd LearnAi_interactive && npm ci
npx playwright install chromium
npm test && npm run build && npm run check-links && npm run test:postbuild && npm run smoke
# deploy happens automatically on push to main (workflow: tests -> check-links -> build -> Pages)
```
