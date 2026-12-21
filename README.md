# Our Medium-Wave Radio — a DIY guide

A static, hand-written HTML/CSS guide to the medium-wave AM radio our team builds for
**ELEG103 · Analog and Digital Electronics · Fall 2026** (SBME, Cairo University).
One section per milestone, telling the journey and the challenges we met.

No frameworks, no build step, no dependencies: hand-written HTML, CSS and a small vanilla-JS
widget, exactly what “a DIY guide on a static website” asks for.

---

## Structure

```
radio-guide/
├── index.html      Home: the team, the pipeline, the milestone list
├── m1.html         M1 · the radio's tuner and detector
├── m2.html         M2 · board 1′: link coil, two CE stages, biased detector (LAB3 Part B)
├── m3.html         M3 · soldering: board 1′ + LM386 audio board and speaker (LAB4 Part B)
├── m4.html         M4 · signal meter: LEVEL, LM358 zero/gain, LM339 LED ladder (LAB5 Part B)
├── finale.html     Finale · the boxed radio: foam enclosure, front panel, Type-C side socket, video
├── css/style.css   All styling (design tokens at the top of the file)
├── js/sim.js       The interactive tank simulator (M1 §4) — plain JS, no dependencies
├── js/sim2.js      M2 bias calculator (β / rail → VC) — hand model, not a Qucs-S run
├── js/sim3.js      M3 audio-gain calculator (test divider, volume, LM386 gain)
├── js/sim4.js      M4 meter calculator (LEVEL / zero → vM, LEDs lit)
├── favicon.svg     The tab icon
├── .nojekyll       Tells GitHub Pages to serve the files as they are
├── images/         Photographs and scope screenshots (see images/README.md)
└── README.md       This file
```

**M1–M4 are all written.** To add M5: copy `m1.html`, rewrite the sections,
and enable its link in the nav of every page. Measured cells that have no bench
reading yet stay marked `todo` — never fill them from a hand estimate.

---

## Editing

Everything is plain text. The `todo` class renders text in grey italic — use it for
placeholders you have not filled yet:

```html
<td class="num todo">measured</td>
```

When a measurement arrives, replace the whole cell with the value and drop the class:

```html
<td class="num">623</td>
```

Keep the section numbering (`1 ·`, `2 ·`, …) and the `id` anchors — the nav and the
figure captions rely on them.

---

## Publishing on GitHub Pages

The site is live at **https://mahmoudmazen0.github.io/radio-guide/** — the repository is
**https://github.com/MahmoudMazen0/radio-guide**. These are the steps that put it there, kept
here so the next milestone can follow them.

1. **The repository** — already created, public, at `MahmoudMazen0/radio-guide`.

2. **Push this folder**
   ```powershell
   cd D:\study\2-Electronics\Lab\Milestones\radio-guide
   git add .
   git commit -m "M1: the radio's tuner and detector"
   git push
   ```

3. **Pages** — already on: **Settings** → **Pages** → *Build and deployment* → Source:
   **Deploy from a branch** → Branch: **main** / **/(root)**. GitHub rebuilds on every push.

4. **Open the site** — after a minute or two:
   **https://mahmoudmazen0.github.io/radio-guide/**

   Put that link in your submission / show it to your M1 grader.

### Updating later

```powershell
cd D:\study\2-Electronics\Lab\Milestones\radio-guide
git add .
git commit -m "M1: fill Tables 5 and 6"
git push
```

Pages rebuilds itself on every push — usually within a minute.

---

## Design notes

- One stylesheet, tokens (colours, width, radius) declared in `:root` — change the accent
  once and the whole site follows.
- Readable at 17 px with a ~880 px column; collapses to a single column on phones.
- Print-friendly: the nav and footer drop out, so the grader can print a section.
- Images: keep them in `images/`, compress before committing (a screenshot at ~1500 px wide
  is plenty), and give every `<img>` an `alt`.
