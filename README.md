# SDS — “Creativity is like a game”

[![SDS — Creativity is like a game](poster.png)](preview.mp4)

A 21-second motion piece rebuilt frame by frame in [Remotion](https://remotion.dev): kinetic
type, floating design-tool cursors, a scrolling services ticker, a 3D portfolio carousel and
the SDS lock-up.

This is a code recreation of the clip **“by sandydesignstudio”**
(Motionface recording `0b66f6e0-a1a5-457c-a4b2-d903a75df7f5`). All artwork, typography,
icons and gradients are rebuilt procedurally in React — no frames, stock photos or audio
from the original are redistributed here.

`preview.mp4` is a 960px render of this code (the full 1080p file is produced by
`npm run render`).

```
1920 × 1080 · 30 fps · 634 frames (21.13 s)
```

---

## Quick start

Requires **Node 18+** (tested on Node 22). Remotion downloads its own headless Chrome the
first time it renders, so the first run needs network access.

```bash
npm install

npm run dev      # Remotion Studio at http://localhost:3000 — scrub the timeline live
npm run render   # writes out/creativity-is-like-a-game.mp4
npm run still    # writes out/still.png at frame 150
npm run typecheck
```

Useful render flags:

```bash
# quick low-res preview
npx remotion render src/index.ts CreativityIsLikeAGame out/preview.mp4 --scale=0.5 --concurrency=6

# transparent-friendly formats
npx remotion render src/index.ts CreativityIsLikeAGame out/clip.gif --codec=gif
```

---

## Beat sheet

Timings are the ones measured off the reference clip (frame-stepped at 4 fps), and they
live in [`src/timeline.ts`](src/timeline.ts) as a single `TIMING` object.

| time | beat |
| --- | --- |
| 0.00 – 1.60 | `Creativity is like a game,` types in, per-character spring, blinking caret |
| 2.40 – 4.00 | the letters dissolve and hand off to floating design-tool cursors; words collapse one at a time until only `like` is left |
| 5.52 – 7.40 | `and yes, we like to play.` replaces it; words drop away until only `to play.` |
| 7.52 – 8.00 | `to play.` slides to the left gutter and the services ticker opens |
| 8.55 – 12.40 | nine services scroll past a focal line, each one growing, brightening and picking up a bullet |
| 12.60 – 16.45 | the ticker clears and a cover-flow carousel of client boards sweeps through |
| 16.55 – 18.60 | three discs orbit, the picture falls to black, then they settle into the SDS mark |
| 18.72 – 21.13 | `SDS` wipes on, `SANDYDESIGNSTUDIO` fades in, slow push-in on the lock-up |

---

## Project layout

```
src/
  index.ts               entry point — registers the root and the Inter font files
  Root.tsx               the <Composition> (1920×1080, 30 fps, 634 frames)
  Main.tsx               layer stack + the black-out bridge
  timeline.ts            fps, duration, timing table, service list, palette
  Background.tsx         procedural blue light field + grain + end-card bloom
  components/
    ToolIcons.tsx        hand-drawn SVG cursors (select, move, frame, pen, type, zoom…)
  scenes/
    Headline.tsx         typewriter, caret, letter dissolve, cursor constellation
    Services.tsx         vertical ticker with a focal line
    Carousel.tsx         3D cover-flow deck of six CSS-built client boards
    Outro.tsx            orbiting discs → SDS mark → wordmark wipe
public/
  noise.png              256px grain tile, tiled and nudged per frame
```

### Implementation notes

- **No measurement, no layout thrash.** Words that disappear are scaled to `font-size: 0`
  after their letters have faded, which collapses their advance width and lets the flex
  row re-centre the survivors smoothly. It is deterministic across machines, unlike
  `max-width: auto` tricks.
- **Everything is frame-driven.** No CSS transitions or keyframes: every value is derived
  from `useCurrentFrame()` so the render is identical at any concurrency.
- **Background** is a stack of radial gradients whose positions drift with out-of-phase
  sines, plus a grain tile whose background-position is offset per frame. The palette was
  sampled from the reference (`#010a36` → `#1666d8`).
- **Carousel** is a tiled deck driven by a single `progress` value: each card gets
  `rotateY(offset × 26°)`, a depth offset and a z-index, inside one `perspective` parent.
  The six board designs are authored in a 216×402 space and scaled with a transform, so the
  artwork stays resolution independent.
- **The type** is [Inter](https://rsms.me/inter/) (SIL Open Font License) shipped through
  `@fontsource/inter`, so renders never depend on what is installed on the machine.

### Audio

The reference clip has a music bed. That track is not ours to redistribute, so the
composition renders silent. If you have licensed music, drop it in `public/` and add
`<Audio src={staticFile('track.mp3')} />` in `src/Main.tsx`.

---

## Credits

- Original motion: **sandydesignstudio** (SDS).
- Typeface: **Inter** by Rasmus Andersson, SIL OFL 1.1.
- Built with **Remotion 4.0.547**, React 19 and TypeScript.

Released under the MIT license — see [LICENSE](LICENSE).
