# Neon Dial Redesign — Design

Date: 2026-12-22 · Status: Draft for approval · Direction: **A · Neon Dial Landing**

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

## Goals

- Home page becomes a landing: oversized headline with one amber accent word,
  finished-radio photo as the hero object with a soft glow, a frequency-scale
  strip (531 kHz – 1.6 MHz) as a signature motif, glass KPI cards
  (623 kHz · 1293× · 167× · 18→278 mV · 30×20×15), and milestone cards upgraded
  to bento/glass tiles with line-icon motifs (coil, transistor, speaker, LED).
- Milestone pages adopt the same language in their headers, `.bigstat` KPI
  row, `.rule` cards, and pipeline — structure, tables, equations, and widget
  markup/ids stay byte-identical in behavior.
- All three themes (light / dark / radio) keep working in every figure;
  the Radio theme becomes the "signature" look the references point to.

## Non-goals / anti-goals

- No content changes: no new claims, no edited measurements. Measured data
  stays bold/verbatim; estimates stay amber (`is-est`); `todo` "to fill" rows
  stay as-is.
- No frameworks, no build step, no new dependencies: hand-written
  HTML/CSS/JS on GitHub Pages, as today.
- Not a dark-only poster site (approach C was rejected: it weakens table
  readability and print, and strains the three-theme system).
- Failure = a page that looks great but hides a table, breaks a widget id,
  overlaps an SVG label, or fails in light theme.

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
  applied to milestone headers/KPIs/cards. Strongest first impression from
  the references, lowest risk to content pages. Static CSS tokens + a few
  home-only components.
- **B · Glass polish (rejected).** Evolutionary polish of the current layout.
  Fastest and safest, but the visual payoff is small next to the references.
- **C · Dark neon poster (rejected).** Reference-faithful black/neon everywhere.
  Boldest, but hurts readability/print and forces three-theme compromises.

## The design (as picked)

**Home (index.html).** Hero: kicker line, oversized uppercase headline with
one amber word (e.g. "one milestone at a time" with «radio» accented),
one-line sub, pill CTAs ("Watch it work" → Finale video, "Start at M1").
Right/behind: `images/radio-hero.jpg` in a glowing glass frame with a soft
amber radial glow. Under it: a frequency-scale strip (531 · 623 · 1000 ·
1293 · 1600 kHz ticks) doubling as a section divider motif. KPI row becomes
glass stat cards with oversized numerals and one amber card. Milestone
entries become bento tiles: photo top, badge, headline figure in bold,
one-line outcome; finale tile highlighted. Signal-chain SVG hero and the
narrow hero photo are retired or folded into the flow (no content loss:
the chain is already explained on M1).

**Milestone pages (m1–m4, finale).** Header keeps badge/H1/lead/meta-row/
bigstats, restyled: H1 larger with the theme accent on one word, bigstats as
glass KPI cards, a thin amber rule + frequency-tick divider under the header.
Photo hero stays (`.hero-visual`); SVGs keep current palettes via tokens.
`.rule` cards get the glow treatment; tables and callouts keep current
semantics, only spacing/radius/token polish.

**Tokens & themes.** Extend CSS variables (type scale, glow, glass surface,
accent) per theme in `css/style.css`; Radio theme is the signature (warm
near-black, amber neon). Light theme gets a paper-panel interpretation of the
same components (no neon wash). Dark theme stays blue-neutral.

**Motion.** Existing reveal + `flowdash` only; no new animation libraries.
Respect `prefers-reduced-motion`.

## Parts left to the builder

- Exact headline copy/size steps and KPI card grid breakpoints.
- Glow intensity per theme; whether the frequency strip is SVG or CSS ticks.
- Whether `index.html` keeps its signal-chain SVG as a small strip under
  the hero or drops it.
- Open content question (separate from redesign): M4 still says LAB5 while
  the last lab was said to be LAB4 — confirm before any label change.

## Verification (per page, as in the cleanup)

- `check_page.py` (tables identical, no dup/missing ids, figure numbering),
  `verify_all.py`, `page_stats.py`.
- Browser in light/dark/radio: no SVG text overlap/outside, sim defaults
  sane, no horizontal overflow, screenshots at hero + each figure.
- Push, confirm Pages `built` at the new sha, spot-check live pages.

## Approval gate

Nothing is built until this doc is approved. After approval: invoke
writing-plans, then implement in phases — tokens/home first, then milestone
headers/cards, then per-page rollout with the checks above.
