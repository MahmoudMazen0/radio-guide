# Neon Dial Redesign — Design

Date: 2026-12-22 · Status: Draft v2 for approval · Direction: **A · Neon Dial Landing**
Owner refinements folded in (2026-12-22): colours close to the physical radio;
current live version frozen as backup; interactive 3D radio added, adapted to
the site themes.

## Intent and why

The site already works and reads cleanly after the M1–M4 + Finale cleanup
(less text, photo/SVG-led, figure numbering sequential, tables and widgets
untouched). The redesign is purely presentational: make the guide *look* like
the three reference designs (oversized type with one accent word, glass/neon
cards, huge KPI numbers, alternating image/text story sections) while keeping
our own identity — a warm dark radio: black-brown panel, copper/amber neon,
tuning-dial and VU-meter motifs, waveform accents. Success = a visitor feels
the radio before reading a word, but a grader can still find every table,
number, and widget exactly where it is today.

## Backup (done)

Current live version frozen before any redesign work:

- Branch `backup/pre-neon-dial` and tag `pre-neon-dial-2026-12-22`, both at
  `d3736bc` (the pushed cleanup commit), pushed to origin.
- Restore at any time: `git checkout pre-neon-dial-2026-12-22` (view) or
  `git reset --hard pre-neon-dial-2026-12-22` on a scratch branch (revert).
- This tag is also the regression baseline for all checks below.

## Goals

- Home page becomes a landing: oversized headline with one neon accent word,
  finished-radio photo as the hero object with a soft glow, a frequency-scale
  strip (531 kHz – 1.6 MHz) as a signature motif, glass KPI cards
  (623 kHz · 1293× · 167× · 18→278 mV · 30×20×15), and milestone cards upgraded
  to bento/glass tiles with line-icon motifs (coil, transistor, speaker, LED).
- An interactive 3D radio (spin/zoom, working knobs, switch, LED presets,
  live stations) embedded on the home page, lazy-loaded, themed to the site.
- Milestone pages adopt the same language in their headers, `.bigstat` KPI
  row, `.rule` cards, and pipeline — structure, tables, equations, and widget
  markup/ids stay intact.
- All three themes (light / dark / radio) keep working in every figure;
  the Radio theme becomes the "signature" look the references point to.

## Non-goals / anti-goals

- No content changes: no new claims, no edited measurements. Measured data
  stays bold/verbatim; estimates stay amber (`is-est`); `todo` "to fill" rows
  stay as-is.
- No frameworks, no build step, no new dependencies beyond the 3D viewer's
  Three.js (CDN, lazy-loaded, with a poster fallback).
- Not a dark-only poster site (approach C was rejected: it weakens table
  readability and print, and strains the three-theme system).
- Failure = a page that looks great but hides a table, breaks a widget id,
  overlaps an SVG label, fails in light theme, or slows first paint with 3D.

## Constraints

- Static GitHub Pages; shared `css/style.css`, `js/theme.js`, `js/toc.js`,
  `js/reveal.js`, `js/sim*.js`. No build tooling.
- Preserve all ids (`#meter-widget`, `m4_*`, `audio-widget`, sim ids),
  table contents, and figure numbering produced by the cleanup.
- Team order site-wide: Mahmoud Mazen · Kareem Fareed · Jana Gamal.
- SVG figures must stay legible in light/dark/radio; labels inside panels.
- Reduced-motion and print styles must keep working.

## Approaches considered

- **A · Neon Dial (picked).** Landing-style home + the same visual language
  applied to milestone headers/KPIs/cards, plus the interactive 3D radio.
  Strongest first impression from the references, lowest risk to content pages.
- **B · Glass polish (rejected).** Evolutionary polish of the current layout.
  Fastest and safest, but the visual payoff is small next to the references.
- **C · Dark neon poster (rejected).** Reference-faithful black/neon everywhere.
  Boldest, but hurts readability/print and forces three-theme compromises.

## Colour architecture (close to the physical radio)

Palette sampled from the box itself: near-black panel, the neon RADIO sign
(orange-red → amber), and the four LED colours used only as tiny accents.

- **Semantic tokens stay untouched.** `--accent` (teal in light/dark,
  orange in radio) still means links/interactive/measured; `--accent-2`
  (amber/yellow) still means estimates/warnings (`is-est`, legends, sims).
  No measured/estimate coding changes, so no repaint-map risk.
- **New decorative token `--neon`** for the hero accent word, glows, the
  frequency strip, and glass highlights:
  light `#c2570b` (burnt copper, printable), dark `#ff9e45`,
  radio `#ff8a3d` with amber `#ffc857` secondary. In the radio theme this
  matches the existing `--accent`/`--accent-2` pair, so the signature look
  is coherent there; in light/dark the neon is decorative only and never
  carries meaning.

## Freeze inventory (what must not move)

- **Verbatim & in place:** every table body, equation, and number; widget
  HTML, ids, and scripts; figure numbering and caption texts (restyle only);
  nav links, footer, team order; meta-row facts; tile LAB/date lines.
- **May condense to one line:** home hero sub-line and milestone tile
  sublines (meaning and figures unchanged).
- **May move/retire (home only):** the signal-chain SVG hero (its content
  already lives on M1) and the narrow hero photo (superseded by the 3D
  section + poster). Nothing on milestone pages moves.
- **Regression snapshot (Phase 0, before any edit):** extract from the
  `pre-neon-dial-2026-12-22` tag, per page: table texts, all ids, figure
  numbers, and visible text. Compare after each page restyle.

## Layout width & default theme (decisions)

- **Width:** home breaks out to a wider landing frame (`--maxw-wide: 1140px`)
  for hero, KPI row, 3D section, and bento tiles. Milestone articles, nav,
  and TOC stay at the current 880px reading measure so tables never stretch.
- **Default theme:** unchanged (`theme.js` untouched: saved choice, else
  OS-dark, else light; radio stays the third toggle stop). "Signature" means
  design language, not default — first paint stays grader/print-safe.

## Print rule

`@media print` forces a paper-light rendering from *any* active theme:
glass/glow/gradients stripped, surfaces reset to white with dark text, SVG
panels reset light, 3D canvas hidden (poster shown instead). Print is
spot-checked from the radio theme as well as light.

## Interactive 3D radio (adapted from `radio-3d.html`)

The supplied file is a self-contained Three.js viewer of our exact box:
embedded photo textures (front/top/left/right/glow), orbit controls,
clickable rocker switch, VOL/TUNING/TONE knobs, four LED preset lights +
power light, pulsing speaker cone, tuning hiss (WebAudio), and three live
station streams plus one empty slot.

Adaptation to the site:

- **Placement (recommended):** its own full-width section on the home page
  after the KPI row — "Spin the finished radio" — not inside the hero
  (avoids scroll-hijack on touch) and not replacing the Finale video.
  A text link from `finale.html` §1 points to it.
- **Lazy & light:** Three.js (jsDelivr, pinned 0.170.0) and the texture
  module load only when the section nears the viewport or its button is
  pressed; until then the radio photo poster shows. Rendering pauses when
  the section is off-screen. First paint never waits for WebGL.
- **Theme fit:** canvas stays transparent over the site surface; the
  control bar (station name, status, prev/play/next, volume) is restyled
  with site tokens and `--neon`; theme switches need no JS recolour (scene
  lights are theme-neutral). Light-theme container gets a paper panel so
  the black box still reads as the hero object.
- **Fallbacks:** no WebGL / CDN unreachable → poster photo + caption, no
  broken layout. Audio starts only on user press (browser policy), with
  the existing "station not responding" handling kept.
- **Accessibility:** canvas `aria-label`, labelled bar controls (already in
  the file), keyboard-operable bar, `prefers-reduced-motion` respected
  (no auto-rotation is introduced).

## The design (milestone pages)

Header keeps badge/H1/lead/meta-row/bigstats, restyled: H1 larger with the
neon accent on one word, bigstats as glass KPI cards, a thin neon rule +
frequency-tick divider under the header. Photo hero stays (`.hero-visual`);
SVGs keep current palettes via tokens. `.rule` cards get the glow treatment;
tables and callouts keep current semantics, only spacing/radius/token polish.

## Verification (baseline = backup tag `pre-neon-dial-2026-12-22`)

- Local scripts (kept outside the repo): `check_page.py`, `verify_all.py`,
  `page_stats.py` in
  `C:\Users\mmmah\AppData\Local\Temp\opencode\` — Phase 0 rebuilds the
  snapshot harness from the tag if a fresh machine lacks them.
- Per page: tables identical to baseline, no dup/missing ids, figure
  numbering sequential, visible-text diff reviewed.
- Browser in light/dark/radio: no SVG text overlap/outside, sim defaults
  sane, 3D section lazy-loads and plays, no horizontal overflow,
  screenshots at hero + each figure + print preview from radio theme.
- Push, confirm Pages `built` at the new sha, spot-check live pages.

## Open items for approval

1. 3D placement: home section (recommended) vs. Finale §1 vs. home hero.
2. Default theme unchanged (above) — say if first visit should open in Radio.
3. Content question (separate): M4 still says LAB5 while the last lab was
   said to be LAB4 — confirm before any label change.

## Approval gate

Nothing is built until this doc is approved. After approval: invoke
writing-plans, then implement in phases — tokens/home + 3D section first,
then milestone headers/cards page by page with the checks above.
