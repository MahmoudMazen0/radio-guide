# Neon Dial Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restyle the site to the approved Neon Dial design (radio-close neon palette, wide home landing with KPI/bento tiles, lazy interactive 3D radio section) without changing any content, table, number, widget id, or figure numbering.

**Architecture:** CSS-token-driven restyle in the shared `css/style.css` (new decorative `--neon` tokens per theme + glass/glow treatments + print reset), a wide home frame via a `page-home` body class, and a lazy-loaded Three.js 3D viewer (`js/radio3d.js` + generated `js/radio3d-textures.js` + tiny `js/radio3d-loader.js`) mounted in a new home section with a photo-poster fallback. Milestone pages get CSS-only header/KPI polish plus one accent-word span per H1.

**Tech Stack:** Hand-written HTML/CSS/JS, no build step; Three.js 0.170.0 from jsDelivr CDN (lazy dynamic import only); GitHub Pages.

**Spec:** `docs/superpowers/specs/2026-12-22-neon-dial-redesign-design.md`

## Global Constraints

- Baseline/freeze: tag `pre-neon-dial-2026-12-22` (commit `d3736bc`). Tables, equations, numbers, widget HTML/ids/scripts, figure numbering + caption texts, nav/footer/team order stay verbatim.
- Semantic tokens untouched: `--accent` teal (light/dark) = measured/interactive; `--accent-2` amber = estimates/warnings. Neon is decorative only.
- `--neon` values: light `#c2570b`, dark `#ff9e45`, radio `#ff8a3d`; `--neon-2` (radio sign amber): radio `#ffc857`.
- Home wide frame `--maxw-wide: 1140px` via `body.page-home`; milestone articles/nav stay `880px` (`--maxw`).
- Default theme unchanged in `js/theme.js` (saved → OS-dark → light; radius cycle intact).
- 3D loads lazily, pauses off-screen, poster fallback if WebGL/CDN fails, hidden in print.
- Team order: Mahmoud Mazen · Kareem Fareed · Jana Gamal. No fabricated measurements ever.

## Review Focus

- First visit in light theme: neon/glass must not wash out text or the black-box poster (expect: readable, copper accent only on headline word/glow edges) — pinned in Task 3 browser check.
- Theme switch while the 3D section is mounted: scene must not break or need reload (expect: CSS vars change around a transparent canvas) — pinned in Task 4.
- CDN or WebGL unavailable (offline grader): home still shows poster + caption, no console-breaking blank (expect: fallback message) — pinned in Task 4.
- Print from radio theme: dark/neon/glass must not leak into paper (expect: white page, dark text, poster not canvas) — pinned in Task 2.
- Touch scrolling past the 3D canvas on mobile: page scroll must not be hijacked (expect: one-finger page scroll still works outside drag handles; controls bar remains usable) — pinned in Task 4.

---

### Task 1: Baseline snapshot harness (Phase 0)

**Files:**
- Create (outside repo): `C:\Users\mmmah\AppData\Local\Temp\opencode\baseline_snapshot.py`
- Test: existing `check_page.py`, `verify_all.py`, `page_stats.py` in the same temp folder

**Interfaces:**
- Consumes: git tag `pre-neon-dial-2026-12-22` files via `git show <tag>:<page>`.
- Produces: `baseline.json` in temp: per page `{tables_text, ids, figure_numbers, visible_text}` used by later tasks' checks.

- [ ] **Step 1: Write the snapshot script** — reads each page at the tag, extracts tables (caption-stripped text), all `id=` values, `Figure N` caption numbers, and normalized visible text (tags stripped); writes JSON.
- [ ] **Step 2: Run it** — `python baseline_snapshot.py` → Expected: 6 pages, tables/ids non-empty, finale figures 1–13.
- [ ] **Step 3: Verify current tree matches baseline** for tables/ids (only doc/plan files differ) → Expected: no diffs besides `docs/`.

### Task 2: Tokens, wide frame, glass treatments, print reset

**Files:**
- Modify: `css/style.css` (root vars, `[data-theme=dark]`, `[data-theme=radio]` blocks; `.bigstat`, `.rule`, `.milestone`, `.page-head h1`, print block)

**Interfaces:**
- Consumes: Task 1 baseline (no content change in this task).
- Produces: `--neon`, `--neon-2`, `--neon-glow`, `--glass` vars per theme; `body.page-home` wide nav/footer/main; `.freq-strip` styles; print reset shipping before any neon is used.

- [ ] **Step 1: Add tokens** — `--neon`/`--neon-2`/`--neon-glow` in `:root`, `[data-theme="dark"]`, `[data-theme="radio"]` with the exact values from Global Constraints; `--maxw-wide: 1140px` in `:root`.
- [ ] **Step 2: Wide home frame** — `body.page-home .nav__inner`, `.footer__inner`, `.wrap--wide { max-width: var(--maxw-wide) }` rules.
- [ ] **Step 3: Glass polish** — `.bigstat` gets translucent surface + blur + neon top edge; `.rule` gets soft neon left glow in radio/dark only (light stays flat); `.milestone:hover` neon border lift.
- [ ] **Step 4: Print reset** — extend `@media print`: force white background/dark text on all variable-driven surfaces, strip shadows/gradients/blur, hide `#radio3d` canvas container.
- [ ] **Step 5: Verify** — `verify_all.py` ALL OK; browser radio theme print-preview screenshot shows paper-light page.
- [ ] **Step 6: Commit** — `git commit -m "Neon Dial tokens: --neon palette, wide home frame, glass polish, paper-light print reset"`.

### Task 3: Home landing (hero accent, frequency strip, KPI/tile polish hooks)

**Files:**
- Modify: `index.html` (`<body class="page-home">`, hero H1 accent span, `.freq-strip` markup after hero-visual, `wrap wrap--wide` on main)
- Modify: `css/style.css` (`.hero h1` size/uppercase, `.neon-word`, `.freq-strip`)

**Interfaces:**
- Consumes: Task 2 tokens (`--neon`, `--maxw-wide`).
- Produces: wide home layout; `.neon-word` class reused by Task 5 H1 spans; freq-strip ticks labelled 531 · 623 · 1000 · 1293 · 1600 kHz.

- [ ] **Step 1: Body/main classes** — `<body class="page-home">`, `<main class="wrap wrap--wide">`; visible text unchanged.
- [ ] **Step 2: Accent word** — wrap `radio` in `<span class="neon-word">` inside the H1 only; CSS: `.neon-word { color: var(--neon); }`, hero H1 `text-transform: uppercase` with clamped size.
- [ ] **Step 3: Frequency strip** — static HTML strip under the hero-visual figure: tick marks + labels `531 kHz · 623 kHz measured · 1000 kHz · 1293× gain · 1600 kHz`, styled with `--neon` ticks (decorative, `aria-hidden` duplicates avoided: real text, no new numbers).
- [ ] **Step 4: Verify** — baseline visible-text diff shows only the freq-strip additions; browser light/dark/radio screenshots (Review Focus #1).
- [ ] **Step 5: Commit** — `git commit -m "Home landing: wide frame, neon accent word, frequency-scale strip"`.

### Task 4: Interactive 3D radio section (lazy, themed, fallback)

**Files:**
- Create: `js/radio3d-textures.js` (generated from `radio-3d.html` TEX data URIs, `export const TEX = {...}`)
- Create: `js/radio3d.js` (adapted module: full-URL CDN imports, container-scoped, `mountRadio3d(el)` export)
- Create: `js/radio3d-loader.js` (IntersectionObserver + button lazy loader, poster fallback)
- Modify: `index.html` (section `#radio3d` after bigstats: poster img, `#r3d-stage`, control bar `#r3d-name/#r3d-status/#r3d-prev/#r3d-play/#r3d-next/#r3d-vol`, caption; script tag for loader)
- Modify: `css/style.css` (`.radio3d` section, glass bar with tokens, poster/canvas stacking, print hide)

**Interfaces:**
- Consumes: Task 3 wide home frame; poster `images/radio-hero.jpg`.
- Produces: `mountRadio3d(stageEl, controls)` in `radio3d.js`; loader swaps poster→canvas on first visibility/button. Stations/streams and knob/LED/switch behavior copied unchanged from the source file.

- [ ] **Step 1: Extract textures** — script reads `D:\study\2-Electronics\Lab\Milestones\radio-3d.html`, writes `js/radio3d-textures.js` with the five data URIs verbatim. Check: file parses (`node --check` or import in browser), five keys `front/top/left/right/glow`.
- [ ] **Step 2: Adapt the module** — copy source script; replace importmap imports with full jsDelivr URLs; replace `document.body.prepend` + `innerWidth/innerHeight` sizing/picking with container-rect sizing and `ResizeObserver`; scope `$()` lookups to the section; pause `setAnimationLoop` body when section off-screen (IntersectionObserver flag); wrap in `export async function mountRadio3d(...)`; keep stations, hiss, click/drag logic identical.
- [ ] **Step 3: Loader** — `radio3d-loader.js`: on intersect or “Load 3D radio” click, `await import('./radio3d.js')` then mount; on failure keep poster and set status text; hide the load button once mounted.
- [ ] **Step 4: Markup + styles** — section after `.bigstats` in `index.html`; bar restyled from `#222/#3a3a3a` to `var(--surface)/var(--neon)` tokens; canvas `touch-action: pan-y` so vertical page scroll still works (drag handled horizontally/by controls).
- [ ] **Step 5: Verify in browser** — light/dark/radio: poster visible pre-load, canvas appears after scroll/click, knobs/switch/LED presets respond, play starts a station, theme toggle keeps scene alive, no horizontal overflow; DevTools offline reload shows poster fallback (Review Focus #2, #3, #5).
- [ ] **Step 6: Commit** — `git commit -m "Add lazy interactive 3D radio section to home (adapted, themed, poster fallback)"` including both new JS files (textures file is large by design).

### Task 5: Milestone + finale header polish rollout

**Files:**
- Modify: `m1.html`, `m2.html`, `m3.html`, `m4.html`, `finale.html` (one `.neon-word` span in each H1)
- Modify: `css/style.css` (`.page-head h1` larger; tick divider via repeating gradient under H1)

**Interfaces:**
- Consumes: Tasks 2–3 (`.neon-word`, tokens).
- Produces: consistent milestone headers; zero text/table/id changes (verified vs Task 1 baseline).

- [ ] **Step 1: Accent spans** — wrap one word per H1: M1 “tuner”, M2 “Amplifier” title word, M3 “speaks”/H1 word, M4 “meter”, Finale “box”. Apply with a script asserting exactly one replacement per file.
- [ ] **Step 2: Header CSS** — bigger H1 clamp, tick-gradient divider under `.page-head`.
- [ ] **Step 3: Verify all pages** — `check_page.py` per page vs its `.before-cleanup` backup (tables identical, ids intact, figures sequential), `verify_all.py`, baseline visible-text diff = only span wrappers; browser spot-check M1 + M4 + Finale in radio theme; print from radio theme still paper-light.
- [ ] **Step 4: Commit** — `git commit -m "Milestone headers: neon accent word + frequency-tick divider (CSS/text-freeze verified)"`.

### Task 6: Ship

**Files:** none (git + verification only)

- [ ] **Step 1:** Push `main` (doc commits 8a375aa, 2405248, plan, and Tasks 2–5 commits) and the plan file.
- [ ] **Step 2:** `gh api repos/MahmoudMazen0/radio-guide/pages/builds/latest` → `built` at new sha.
- [ ] **Step 3:** Live-check home (3D section present), `m4.html`, `finale.html` markers over HTTPS.
- [ ] **Step 4:** Report in Arabic: what changed per page, backup tag/branch for rollback, and the still-open LAB5-vs-LAB4 label question.

## Self-review notes

- Spec coverage: backup ✓ (Task 1 baseline + existing tag), radio-close palette ✓ (Task 2), wide home ✓ (2–3), 3D lazy/themed/fallback ✓ (Task 4), milestone rollout ✓ (Task 5), print rule ✓ (Task 2 + checks in 5), freeze/verification ✓ (Tasks 1, 5, 6). Default theme unchanged ✓ (no task touches theme.js).
- No task changes table/widget/id text; Task 5's span edit is text-preserving and pinned by the baseline diff.
- Interfaces are consistent: `.neon-word` (Task 3 → 5), `--neon*` tokens (Task 2 → 3/4/5), `mountRadio3d` (Task 4 internal), baseline.json (Task 1 → 3/5).
