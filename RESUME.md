# RESUME.md — v5 state (updated 2026-12-20)

## What is DONE (all pushed to main of Dani-Devlop/LearnAi_interactive)

1. **Migration integrity (STEP 0)**: full 23-commit history from LearnAi_interactive-
   present in this repo (ancestor of HEAD); basePath `/LearnAi_interactive` (no dash) in
   next.config.mjs, manifest uses relative paths, zero dash-repo references in code;
   Pages source = GitHub Actions, deploy workflow green. NOTE: the old repo
   LearnAi_interactive- has since been DELETED from GitHub (404) — its Pages is
   definitively off; nothing to restore, history lives here.
2. **V-1**: default locale = English (DEFAULT_LOCALE 'en', no browser-language sniffing,
   skip writes en, static html lang=en dir=ltr, manifest lang=en).
3. **V-2**: exactly 10 locales — en, fa, zh, hi, es, fr, pt, ru, ja, de. RTL = fa ONLY.
   ar/ckb/ur/tr removed from messages, content chunks, wizard, topbar, settings,
   tests, README, fonts. zh/hi/pt/ja UI strings authored (303 keys each, parity-tested).
   Content fields: full fa/en; all other locales resolve via the en fallback Proxy.
4. **V-3**: fa is represented by the Lion-and-Sun flag of Iran (1907-1979) —
   public/icons/fa.svg, rendered via LocaleFlag (Misc.jsx) in topbar button, language
   menu rows, wizard step 1 and settings.
5. **V-4**: language dropdown fully opaque (var(--bg2)), elevation shadow, fixed grid
   rows (flag | native | RTL/LTR badge), max-height 60vh scroll, ESC + outside-click
   close, correct in dark AND light.
6. **V-5**: light-theme contrast overhaul — theme-aware editor chrome (--code-chrome),
   darker light-theme --muted/--accent/--warning/--success/--danger, --grad-solid for
   all white-on-gradient controls, lesson title var(--text). Automated
   scripts/contrast-check.mjs (28 checks, both themes, >= 4.5:1) wired into CI.
7. **V-6**: sample clicks actually load code now — root cause was CodeRunner never
   syncing external initialCode changes; now syncs (samples, saved codes, #code= hash),
   scrolls editor into view, toasts sample name, exposes window.__learnaiEditor.
8. **V-7**: sample carousel cards fully wrap labels (no ellipsis), scroll-snap at 360px.
9. **V-8**: editor height fits content: min 320px, max 60vh (playground fitContent).
10. **PART A/B**: onboarding guard (onboarding.v5), language-first wizard, allowlist,
    sidebar tree, /learn roadmap, gating, rich 404, install button (104px offset clears
    the 91px bottom nav), check-links CI, active-state grouping — verified by smoke.
11. **PART C**: 100 lessons (python 17, numpy 29, pandas 34, matplotlib 20), every
    checklist topic covered (tests/curriculum.test.mjs), 22 animations.
12. **PART E**: vitest 57 tests green (6 files); check-links zero dead; postbuild green;
    smoke 14/14; axe 0 violations on home, /learn, lesson, playground in BOTH themes;
    Lighthouse desktop preset: first and second run 100/100/100/100
    (scripts/lh-run.mjs); contrast-check 28/28 both themes; CI order:
    tests -> build -> contrast -> check-links -> postbuild -> deploy.

## REMAINING (ordered, concrete next steps)

1. **Per-locale/per-library lazy content chunks** (perf): pages bundle all lesson
   bodies (~1.4 MB). Plan: slim src/lib/lesson-index.js for Sidebar/progress/learn
   pages; dynamic-import lessons-*.mjs only in LessonClient.
2. **Deep lesson-field translations**: content fields are authored fa/en only; zh/hi/
   pt/ja/es/fr/de/ru fall back to en via the Proxy (UI fully translated, parity-tested).
   To go further, translate lesson fields locale by locale (fallback + tests accept).
3. **Content chunks for the 8 non-fa/en locales** are NOT separate files — the
   spec's per-locale chunking is approximated by the fallback Proxy; splitting is
   part of item 1.

## Exact next commands

```
git clone https://github.com/Dani-Devlop/LearnAi_interactive.git
cd LearnAi_interactive && npm ci
npx playwright install chromium
npm test && npm run build && npm run check-links && npm run test:postbuild
npm run contrast && npm run smoke && node scripts/axe-scan.mjs && node scripts/lh-run.mjs
# deploy happens automatically on push to main (tests -> build -> contrast -> check-links -> Pages)
```
