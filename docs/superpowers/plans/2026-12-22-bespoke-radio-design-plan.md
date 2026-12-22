# Bespoke Radio Design — Professional Plan

Date: 2026-12-22 · Status: Draft for approval · Replaces: Neon Dial (previous direction)
References: Nexora landing (floating glass cards around a glowing core, stat row,
feature cards, case-study panel) and Organix Protocol (isometric glowing platform,
protocol sections, exchange cards, roadmap timeline) — used as *structure and
craft references only*. Nothing is copied visually: no purple/blue gradient orb,
no stock illustration, no generic SaaS layout.

## 1. The concept (bespoke to our radio)

**"One radio, tuned step by step."** The site behaves like the physical product:

- The hero object is *our* radio — the existing interactive 3D model of the
  actual foam box, floating over a dark lab-bench platform (fine grid surface,
  hairline edge) instead of a generic gradient blob.
- Around it float annotation cards (the Nexora flow-diagram idea, made ours):
  each card is a real circuit stage in signal order — Tank → RF Gain → Detector
  → Audio → Meter — with its measured headline number. Connector hairlines tie
  cards to the box parts (coil, Q1/Q2, speaker, LED row).
- Scrolling the site = tuning across the band. A frequency ruler
  (531 → 1600 kHz) runs through the home page as the milestone roadmap
  (the Organix roadmap, made ours): each milestone sits at its measured
  frequency/gain point on the dial.
- The scroll progress becomes the dial needle: a small copper needle travels
  the ruler as the reader progresses. Functional motion, not decoration.

Why this reads handmade, not AI: real photos/3D of our hardware, bench numbers
everywhere, instrument typography (monospace dial readings), warm charcoal +
copper/amber taken from the neon RADIO sign and LED colours — zero purple,
zero blue gradients, zero stock shapes.

## 2. Visual system

- **Base:** warm near-black charcoal (`#14100c` family) sampled from the box
  panel; light theme = warm lab paper (`#f8f3ec` family, ink brown-black).
  All three themes stay, but they are now warm variants of one palette.
- **Glow (single source):** amber/copper from the neon sign
  (`#ff8a3d` → `#ffc857`), localised at the sign, LEDs, and dial ticks only.
  No full-page colour washes, no purple/blue.
- **Accent semantics kept:** copper/rust = measured & interactive,
  amber = predicted/estimated (tables, legends, sims unchanged in meaning).
- **LED colours** (red/yellow/green/blue) appear only as tiny functional dots
  (meter, stage cards, roadmap markers) — never as decoration fields.
- **Type:** tight uppercase grotesque for headlines (system stack, heavy
  weight, slight negative tracking); **monospace for every instrument reading**
  (frequencies, gains, table numbers, section dial labels) — the single most
  "bench instrument" cue. Kickers letterspaced mono-style.
- **Surfaces:** hairline borders `rgba(255,230,200,.09)` on dark,
  `rgba(90,55,20,.14)` on paper; glass reserved for floating annotation cards
  and the 3D control bar (functional overlays), not every section.
- **Texture:** very subtle bench-grid + grain on hero/platform only; content
  areas stay flat and quiet.

## 3. Home page structure

1. **Nav (Nexora-like, ours):** letterspaced wordmark left (`OUR RADIO`),
   centre links, right pill CTA `▶ Watch it work` → Finale video.
2. **Hero:** left — kicker `ELEG103 · SBME · Fall 2026`, H1
   `A medium-wave radio, built one milestone at a time` (amber on «radio»),
   one-line sub, two CTAs (solid copper `Start at M1`, ghost `Watch it work`),
   then the stat row in mono numerals: `623 kHz tank resonance · 1293× RF gain
   · 167× audio · 18→278 mV meter range` (Nexora stat row, our bench numbers).
3. **Hero right — the platform:** 3D radio on the bench platform with 3–4
   floating annotation cards (Tank 623 kHz / RF gain 1293× / Speaker 167× /
   Meter 4 LEDs), hairline connectors, soft copper under-glow from the sign.
   Poster fallback until lazy-load (existing mechanism reused).
4. **Dial roadmap (Organix roadmap, ours):** horizontal frequency ruler
   531 → 1600 kHz; milestone markers at 623 kHz (M1), 1000 kHz-ish (M2 gain),
   audio stage (M3), LED steps (M4), finale box (30×20×15) — each a small
   card/chip linking to its page. On mobile it stacks vertically.
5. **Stage cards (Nexora service cards, ours):** 3 glass cards — `Select`
   (tank+detector), `Amplify` (RF+audio), `Show` (meter+box) — line SVG icons
   drawn for coil/transistor/speaker/LED, one measured number each, arrow link.
6. **Case-study panel (Nexora featured case, ours):** dark panel,
   `From loose boards to one boxed radio` + final front-panel photo left,
   inside/power photos right, chips of the journey (M1–M4 + Finale) and link
   to the Finale page.
7. **Team + footer:** compact mono-label team line (order preserved),
   standard footer.

## 4. Milestone pages (same content, new instrument chrome)

- Header becomes an instrument panel: mono kicker (`M2 · AMPLIFIER · LAB3`),
  large H1 with one copper word, lead, meta-row in mono labels, KPI strip as
  mono-numeral readouts (existing `.bigstat` values, restyled, not moved).
- Dial-tick divider under the header; section numbers get mono dial labels
  (`01 · WHAT IT DOES` style kickers above H2s).
- Tables restyled as lab sheets: warm paper rows, mono numerals, hairline
  separators; measured bold / estimate amber rules unchanged.
- Callouts restyled as bench notes (left copper rule, mono tag), `.rule`
  cards keep content, flatter styling (less glow — glow only on live elements).
- Prev/next milestone footer = tuning steps (`← 531 kHz · M1` … `M4 →`), reinforcing scroll = tuning.
- Finale page: hero photo + inside photos lead (visual-first), power section
  keeps its SVG + photos; captions/numbers unchanged.

## 5. Motion (restrained, functional)

- Scroll-progress dial needle on the frequency ruler (home) and a slim top
  progress kept on articles.
- Existing reveal (fade/translate) and SVG `flowdash` only.
- Meter sim keeps its LED behaviour; no new animation libraries.
- `prefers-reduced-motion` disables needle/reveal animations.

## 6. Implementation phases

- **Phase 0 — Freeze:** rollback already exists (`backup/radio-palette` +
  tag `radio-palette-2026-12-22`, Neon Dial build). Snapshot tables/ids/
  visible text per page from that tag (existing harness in Temp).
- **Phase 1 — Tokens & type:** warm charcoal/paper scales per theme, copper vs
  amber semantics, mono numeral utility class, hairline/glass tokens, print
  paper-light reset. No HTML changes yet.
- **Phase 2 — Home hero & platform:** nav, hero grid, stats row, 3D platform
  + floating annotation cards (reuse `js/radio3d*.js`, restyle container,
  cards positioned over stage corners; hide/reflow cards on small screens).
- **Phase 3 — Home sections:** dial roadmap, stage cards, case-study panel,
  team/footer polish.
- **Phase 4 — Milestone chrome:** headers, dial dividers, lab-sheet tables,
  bench-note callouts, prev/next tuning footer — page by page (M1→Finale),
  each verified against the Phase-0 snapshot before committing.
- **Phase 5 — Ship:** push per phase, Pages `built` checks, live spot-checks
  (themes, 3D lazy-load, sim defaults, no SVG label overlap), screenshots.

## 7. Verification & acceptance

- Per page: tables identical to snapshot, no dup/missing ids, figure
  numbering sequential, visible-text diff only where a phase explicitly
  approves copy (home hero/roadmap labels).
- Browser light/dark/radio: hero/API legibility, SVG labels inside panels,
  3D loads lazily and plays, no horizontal overflow, print = paper-light.
- Acceptance: a first-time visitor identifies the radio, its four stages and
  the headline numbers within one screen; a grader finds every table/widget
  exactly as frozen; nothing looks like a stock SaaS template.

## 8. Risks & mitigations

- Floating cards over 3D on small screens → collapse to a 2×2 chip row under
  the stage below 860px; canvas keeps `touch-action: pan-y`.
- Copper-on-paper contrast → measured accent stays dark rust `#8f2d12`
  (high contrast); neon `#ff8a3d` used decoratively on dark hero only.
- Scope creep into content → freeze inventory from Phase 0 governs every phase.

## Approval gate

No build until this plan is approved. After approval: convert to the
task-level implementation plan (writing-plans), then execute phase by phase
with the checks above. Rollback at any point: `backup/radio-palette`.
