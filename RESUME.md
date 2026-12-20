# RESUME.md — v6.2 state (updated 2026-12-21)

## What is DONE (all pushed to main of Dani-Devlop/LearnAi_interactive)

### v6.2 — authentic royal flag + README upgrade

1. **Authentic Lion-and-Sun flag as high-res PNG**: the v6.1 hand-drawn SVG was replaced by
   `public/icons/fa.png` (1400×800, ~93 KB) built from the standardised **state flag of Iran
   1964–1979** (public domain, via Wikimedia Commons standardization — the royal Pahlavi-era
   design; NOT any political-group variant). The golden lion (curved sword, decorated platform)
   + rayed sun are enlarged ×1.3 on a rebuilt 1050×600 (7:4) tricolor. `LocaleFlag` now takes
   the aspect ratio from locale metadata (`flagRatio: 1.75`) so the wide royal flag renders
   uncropped everywhere (topbar switcher now 22px tall / 38px wide; language menu rows widened
   to 31px). Old `fa.svg` removed; tests + live-verify updated to the PNG.
2. **README rewritten for GitHub**: CI/license/Lighthouse/PWA/tests badges, a screenshot
   collage banner (`docs/screenshots-v6.png`), corrected numbers (100 lessons = 17 py / 29 np /
   34 pd / 20 mpl, 82 beginner + 18 advanced, 22 animations, 66 vitest, 17 smoke), language
   coverage table kept, project structure updated, credits section added (flag provenance,
   Pyodide/CodeMirror/Three.js/Framer Motion). Old `docs/preview.png` removed.
3. **Screenshot collage**: `docs/screenshots-v6.png` — 8 sections (home, learning path,
   interactive lessons, playground, animations, projects, dashboard, challenges) captured at
   1280×800@2x and composed as 4 columns × 2 rows with captions (3308×1152, ~1.2 MB).
4. **Quality bar re-run, all green**: build export OK; vitest **66/66 in 7 files**;
   smoke **17/17**; check-links zero dead; curl-routes **15/15**; contrast **28/28** both
   themes; axe **0 violations** in BOTH themes; Lighthouse desktop first/returning
   **100/100/100/100**.

### v6.1 — owner feedback fixes (flag, English default, topbar balance)

1. **Real Lion-and-Sun flag (golden)**: `public/icons/fa.svg` redrawn — the lion is no
   longer red; both the lion AND the sun are yellow/gold per the historical flag:
   standing lion profile facing the hoist with a spiky golden mane, raised forepaw
   holding a golden scimitar (blade over the mane, tip up), S-curve tail with tuft,
   and a golden 12-ray sun with the classic face above the lion's back. Verified by
   rendering the SVG at 640 / 100 / 50 px — the golden emblem stays legible at topbar
   size (20×28 img). The fa rows in the language menu and wizard use the same file.
   *(Superseded in v6.2 by the authentic public-domain state-flag standardization as
   a high-res PNG — kept in history for context.)*
2. **English default enforced for pre-v6.1 visitors**: first-run default was already
   `en` (V-1, no browser sniffing), but a `learnai.locale` value saved by an older
   build (e.g. fa picked during testing) was restored on every visit — the owner saw
   Persian "by default". Fix: schema stamp `learnai.locale.v = 2` — on first load a
   saved locale WITHOUT the stamp is cleared exactly once and the app opens in
   English; after that an explicit choice (language menu or wizard) persists forever.
   `clearAllData()` removes the stamp too, so a full reset opens in English again.
   Smoke assertion **17** covers both halves: legacy fa (no stamp) → renders English
   (`lang=en`, `dir=ltr`, saved locale nulled, stamp written) → re-picking fa
   survives a reload (`lang=fa`).
3. **Balanced topbar/navbar**: one height rhythm everywhere — 44×44 icon buttons,
   34px chips, 8px gaps (6px on phones); the star chip's level text moved into
   `.chip-extra` which hides ≤900px so the page title keeps room instead of being
   crushed to zero width on phones (it now truncates with `flex: 1 1 0; min-width: 0`);
   locale switcher lost its ad-hoc inline sizes; identical balance in RTL and LTR,
   mobile + desktop (screenshot-verified on fa/en × mobile/desktop).
4. **Quality bar re-run, all green**: build export OK; vitest **66/66 in 7 files**;
   smoke **17/17**; check-links zero dead (116 html, 61 links); curl-routes **15/15**;
   contrast **28/28** both themes; axe **0 violations** in BOTH themes on home,
   /learn, one lesson, /playground; Lighthouse desktop: first visit
   **100/100/100/100**, returning visit **100/100/100/100**.

### v6 — released (W-1, W-2, W-3)

1. **W-1 lazy content chunks (perf)**: lesson bodies split out of the static bundle into
   dynamic chunks **per library AND per locale** — `src/content/meta/<lib>.mjs` (shell) +
   `src/content/bodies/<lib>-{en,fa}.mjs` (8 lazy chunks, split by
   `scripts/split-content.mjs`, round-trip verified 100% identical against the source
   lessons). Body locale rule: fa users get `<lib>-fa`, every other locale gets
   `<lib>-en`. `loadLessonBody()` (src/lib/content.js) fetches exactly one body chunk per
   lesson view; LessonClient shows a skeleton until it arrives. Native title chunks
   (`src/content/titles/<loc>.mjs`, 8) are lazy too.
   Service Worker (public/sw.js, cache `learnai-v6-<buildId>`) precaches: app shell
   (routes + shell chunks from generated `out/sw-manifest.json`), the ACTIVE locale's
   chunks (default en at install, runtime locale via postMessage from AppChrome) and
   Pyodide; every other locale is fetched on demand and cached after first use by the
   runtime handler.
   **Honest first-load JS, measured with scripts/measure-firstload.mjs (fresh Playwright
   context, all JS responses, raw / re-gzipped):**
   | Route | before (v5) | after (v6) | delta |
   |---|---|---|---|
   | home `/` | 1183.0 KB raw / 352.3 KB gz | **705.1 KB raw / 218.8 KB gz** | −40.4% raw / −37.9% gz |
   | lesson page | 1222.5 KB raw / 372.2 KB gz | **787.5 KB raw / 254.7 KB gz** | −35.6% raw / −31.6% gz |
2. **W-2 native short fields**: every one of the **100 lessons** now has a hand-authored
   (P-2, no external LLM) **title + goal in zh, hi, es, fr, pt, ru, ja, de**
   (100 × 8 × 2 = **1600 strings**), authored in 10 commits of 10 lessons each
   (batches of 5–10 per commit). fa and en were already full. These native strings
   render in: sidebar lesson tree, /learn roadmap cards (next-lesson title),
   /learn/<lib> rows, lesson header h1, breadcrumbs (new on lesson pages),
   prev/next buttons, jump list, dashboard, projects, 404 suggestions and the
   per-page `document.title` (late chunk arrival re-runs the title effect).
   Bodies, explanations, exercises and quizzes remain English in these 8 locales;
   fa/en stay fully translated.
3. **W-3 coverage transparency**: lesson header shows a translated
   `🌐 Body: English` chip (`data-testid=coverage-chip`, key `lesson.bodyEnglishChip`)
   in exactly the 8 fallback locales (fa/en never show it). Language menu rows
   (Topbar locale menu) and Wizard language rows show a per-locale coverage label —
   `lang.covFull` for fa/en, `lang.covUiTitles` for the other 8 (translated in all
   10 UI locales). README gained the language-coverage table
   (UI strings / titles+goals / body per locale). RESUME.md updated (this file) —
   completed items removed, REMAINING is empty.
4. **Quality bar (all green locally + CI)**:
   - build export OK; check-links zero dead (116 html files, 61 links);
   - vitest **66/66 in 7 files**, including i18n parity (UI keys, 10 locales) and the
     new `tests/lesson-fields.test.mjs` asserting every lesson has non-empty
     title+goal in all 10 locales (plus no-verbatim-en guard for zh/hi/ru/ja and
     length guards);
   - smoke **16/16 at v6** (16→17 in v6.1): the previous 14 assertions still pass PLUS
     (15) zh sidebar titles 17/17 CJK + coverage chip `正文为英文` + zh doc title,
     (16) fresh zh home visit downloads only shell+zh chunks — 0 foreign, 0 unknown,
     **0 body chunks**, zh title chunk loaded (classified via out/sw-manifest.json);
   - axe **0 violations in BOTH themes** on home, /learn, one lesson, /playground;
   - Lighthouse desktop preset: first **100/100/100/100**, returning-visit
     **100/100/100/100** (bar was ≥ 85/90/90/90);
   - `scripts/curl-routes.mjs`: **15/15** standard routes HTTP 200;
   - contrast-check 28/28 both themes (V-5 preserved).
5. **Live verification** (scripts/live-verify-v6.mjs against the deployed Pages site):
   4/4 — fresh visit → English wizard with 10 locales; zh sidebar titles native
   (17/17 CJK, e.g. 「像计算机一样思考」); lesson page shows `🌐 正文为英文` chip and zh
   `<title>`; fresh zh visit fetches only shell+zh chunks (foreign=0, body=0,
   zhTitleLoaded=true).

### Carried from v5 (all preserved, no regressions)

- V-1 default locale English (no browser sniffing); V-2 exactly 10 locales, RTL = fa only;
  V-3 fa = Lion-and-Sun icon (public/icons/fa.png since v6.2); V-4 opaque locale menu both themes;
  V-5 light-theme contrast 28/28; V-6 samples click-load code; V-7 carousel labels wrap;
  V-8 editor 320px..60vh; onboarding guard (onboarding.v5), allowlist, install button
  offset, 404 rich view, gating rules, 100 lessons (17 py / 29 np / 34 pd / 20 mpl),
  22 animations, check-links CI, deploy workflow: tests → build → contrast →
  check-links → postbuild → Pages.

## REMAINING

(none — v6.1 feedback fixes shipped, quality bar green; awaiting next owner feedback)

## Exact next commands

```
git clone https://github.com/Dani-Devlop/LearnAi_interactive.git
cd LearnAi_interactive && npm ci
npx playwright install chromium
npm test && npm run build && npm run check-links && npm run test:postbuild
npm run contrast && npm run smoke && node scripts/axe-scan.mjs && node scripts/lh-run.mjs
node scripts/curl-routes.mjs && node scripts/live-verify-v6.mjs && node scripts/live-verify-v61.mjs
# deploy happens automatically on push to main
```
