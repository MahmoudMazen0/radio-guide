# Bespoke Radio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the Neon Dial home/milestone chrome with the bespoke "one radio, tuned step by step" design (3D platform hero with stage annotation cards, frequency roadmap, stage cards, case panel, instrument-panel milestone headers) without changing any table, number, widget id, or figure numbering.

**Architecture:** CSS-first restyle in shared `css/style.css` (mono instrument numerals, bench-grid texture, hero2/stage/roadmap/card/panel components, lab-sheet tables, tune-nav), one structural edit to `index.html` (hero2 grid reusing the existing `#radio3d` stage/bar ids verbatim, roadmap + stage cards + case panel inserted, old hero-visual/fig-narrow/bigstats blocks removed), a tiny `js/dial.js` scroll needle, and prev/next tune-nav footers on the five content pages. The 3D loader/module/textures stay untouched.

**Tech Stack:** Hand-written HTML/CSS/JS, no build step; Three.js via existing lazy loader; GitHub Pages.

**Spec:** `docs/superpowers/plans/2026-12-22-bespoke-radio-design-plan.md`

## Global Constraints

- Freeze baseline = tag `radio-palette-2026-12-22` (Neon Dial build). Tables, equations, numbers, widget HTML/ids/scripts, figure numbering + caption texts, team order stay verbatim on milestone pages.
- Home copy may move/condense only as listed in Task 3; every number shown already exists on the current home page.
- Semantic colours unchanged: copper/rust = measured/interactive, amber = estimates; mono font is decorative (tabular numerals).
- Keep ids `radio3d`, `r3d-stage`, `r3d-name`, `r3d-status`, `r3d-load`, `r3d-prev`, `r3d-play`, `r3d-next`, `r3d-vol`; keep `js/radio3d-loader.js` behaviour.
- LAB4 labels (current) stay; default theme behaviour in `theme.js` untouched.
- Rollback at any point: branch `backup/radio-palette` / tag `radio-palette-2026-12-22`.

## Review Focus

- 3D platform on phones: floating stage cards must not cover the box or block orbit/scroll (expect: cards reflow to a chip row under the stage < 860px, canvas keeps `touch-action: pan-y`) — pinned in Task 3.
- Copper-on-paper contrast in light theme tables/SVGs (expect: rust `#8f2d12` text ≥ readable, amber estimates still distinct) — pinned in Task 2 + Task 4 screenshots.
- Dial needle JS failing or roadmap mid-page on short viewports (expect: no errors, needle simply rests; page fully usable without JS) — pinned in Task 3.
- Removing home hero-visual/bigstats must not strand references (expect: no other page links to removed home anchors; verify_all + link spot-check) — pinned in Task 3.
- Print from radio theme with new panels (expect: paper-light, stage canvas hidden, poster shown) — pinned in Task 4.

---

### Task 1: Baseline snapshot (radio-palette tag)

**Files:**
- Modify: `C:\Users\mmmah\AppData\Local\Temp\opencode\baseline_snapshot.py` (TAG → `radio-palette-2026-12-22`)
- Produces: `baseline.json` (tables/ids/figures/visible per page)

- [ ] **Step 1:** Point TAG at `radio-palette-2026-12-22`, run → all pages tables/ids match current tree.
- [ ] **Step 2:** Record expected diffs: home visible text will change in Task 3 (approved restructure); milestone visible must stay identical through Task 4.

### Task 2: Instrument chrome CSS (tokens, mono numerals, panels, components)

**Files:**
- Modify: `css/style.css` — append one "Bespoke instrument" section before the print block.

**Interfaces:**
- Produces class hooks consumed by Task 3/4 markup: `.hero2`, `.hero2__text`, `.hero2__stats`, `.btn-neon`, `.btn-ghost`, `.stage-wrap`, `.stage-card` (+ `.sc1`–`.sc4`), `.roadmap`, `.roadmap__ruler`, `.roadmap__needle`, `.roadmap__cards`, `.roadmap__card`, `.stage-cards`, `.stage-card2`, `.case-panel`, `.tune-nav`, `.bench-grid`.

- [ ] **Step 1:** Mono numerals: `.bigstat__num, .freq-strip, .hero__kicker, td.num, th.num` → `ui-monospace` stack + `font-variant-numeric: tabular-nums`.
- [ ] **Step 2:** Instrument headers: `.page-head` panel (glass bg, border, radius, glow shadow), `h2` uppercase, table lab-sheet tweaks (`th` surface-2 bg + uppercase).
- [ ] **Step 3:** Components CSS for hero2 grid (2 cols > 980px, 1 col below), stage cards (absolute corners > 860px, static chip row below), roadmap ruler + needle, stage-cards grid, case-panel grid, tune-nav flex.
- [ ] **Step 4:** Verify: `verify_all.py` ALL OK.
- [ ] **Step 5: Commit** — `Bespoke chrome CSS: mono instrument numerals, hero2/stage/roadmap/panel components, tune-nav`.

### Task 3: Home restructure (hero2 platform, roadmap, stage cards, case panel)

**Files:**
- Modify: `index.html`
- Create: `js/dial.js`

**Interfaces:**
- Consumes: Task 2 classes; existing `#radio3d` stage/bar markup moved verbatim into `.hero2__stage`.
- Produces: home with hero2 (text + 3D platform + 4 stage cards), roadmap section with `#dial-needle`, stage-cards, case-panel; removed: old `.hero` header, hero-visual figure, freq-strip, fig--narrow figure, bigstats block, old standalone radio3d section.

- [ ] **Step 1:** Replace hero header block with `.hero2__text` (same kicker/H1/sub/CTA texts; stats line reuses 623 kHz · 1293× · 167× · 18→278 mV).
- [ ] **Step 2:** Move stage+bar into hero right column; add 4 `.stage-card` annotations (Tank/RF gain/Speaker/Signal meter with existing numbers).
- [ ] **Step 3:** Delete hero-visual, freq-strip, fig--narrow, bigstats, old radio3d section blocks.
- [ ] **Step 4:** Insert roadmap (5 linked markers), stage-cards (Select/Amplify/Show with line SVG icons), case-panel (radio-hero.jpg + journey chips + Finale link) before the milestones comment.
- [ ] **Step 5:** `js/dial.js`: scroll listener moves `#dial-needle` across `.roadmap__ruler` by roadmap progress; no-op without the element. Add `<script src="js/dial.js" defer>` after radio3d-loader.
- [ ] **Step 6: Verify** — baseline: tables/ids identical (new ids only `dial-needle`); browser: 3D lazy-loads in hero, cards reflow < 860px, needle moves, light/dark/radio screenshots.
- [ ] **Step 7: Commit** — `Home bespoke: 3D platform hero with stage cards, dial roadmap, stage cards, case panel`.

### Task 4: Milestone tune-nav footers + verify

**Files:**
- Modify: `m1.html`, `m2.html`, `m3.html`, `m4.html`, `finale.html` (insert `.tune-nav` before `</main>`)

**Interfaces:**
- Consumes: Task 2 `.tune-nav` CSS. Chain: Home→M1→M2→M3→M4→Finale→Home.

- [ ] **Step 1:** Insert prev/next links per page chain (labels: page names only, no new numbers).
- [ ] **Step 2: Verify all** — baseline visible diff = tune-nav additions only; `verify_all.py`; browser M4 (radio) + Finale (light) headers/tables; print spot-check from radio theme.
- [ ] **Step 3: Commit** — `Tune-nav footers on milestone pages (prev/next along the band)`.

### Task 5: Ship

- [ ] **Step 1:** Push `main` (plan doc + Tasks 2–4 commits).
- [ ] **Step 2:** Pages builds latest → `built` at new sha.
- [ ] **Step 3:** Live-check markers: `hero2`, `roadmap__needle`, `stage-card`, `tune-nav` (m4), `radio3d-loader.js`; open live home for the user.

## Self-review

- Spec coverage: concept/platform ✓ T3, roadmap ✓ T3, stage cards ✓ T3, case panel ✓ T3, instrument headers/tables ✓ T2+T4, needle motion ✓ T3, freeze ✓ T1/T4/T5, print ✓ T2 (existing reset) + T4 check.
- Interfaces consistent: class hooks defined T2, consumed T3/T4; ids unchanged; `dial.js` only touches `#dial-needle`.
- No content invention: every number in new home markup already exists on the current home page.
