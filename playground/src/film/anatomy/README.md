# Anatomy of a card

A 25-second, 1920 × 1080 film at 60 fps that loops. The finished Upcoming call card goes dark and is rebuilt from its first corner: radius, padding, badge, host row, details, buttons. The numbers are read from the live component, so the film follows the system if a token changes. The token names and the title’s type label are written by hand in `blueprint.tsx`.

The drafting look takes inspiration from [Sarkhan Meshadiev's animation](https://x.com/drylipz879/status/2099275086603944096) and the [Michael Nowak film](https://x.com/mnowakdesign) it quotes.

## How a frame is made

1. `stage.tsx` draws a flat sheet: the real card from `src/app/examples/screens/elements/upcoming-call-card.tsx` with the drawing on top.
2. Chromium photographs the part of the sheet the camera can see, up to 4600 px wide.
3. `lens.ts` (WebGL) adds perspective, focus, motion blur, glow and grain.

## Edit map

| Seconds | Drawing in `blueprint.tsx` | What it measures |
| --- | --- | --- |
| 0–3 | `Overview` | Lights out, every guide at once |
| 3–5 | `Corner` | Radius 16 |
| 5–8 | `Padding` | Padding 20, title 15/24 |
| 8–10 | `Status` | Badge 24 high, full radius |
| 10–14 | `Host` | Gap 16, radius 12, padding 12, avatar 40 |
| 14–17 | `Details` | Row gap 8, avatar overlap 6 |
| 17–20 | `Actions` | Height 36, radius 8, gap 8 |
| 20–25 | `Overview` | 320 × 344, then lights on |

- `camera.ts` holds the shots. `card.ts` decides when each part of the card appears and what gets typed.
- Cue times are repeated in `playground/scripts/anatomy-score.py`. Change them there too.

## Render

Run from the repository root with the playground dependencies, Playwright Chromium, Python with NumPy and SciPy, and FFmpeg.

```sh
npm --prefix playground run prepare:registry-runtime
python playground/scripts/anatomy-score.py
node playground/scripts/render-anatomy.mjs
```

A graphics card makes the lens about 20 times faster. Use `stills 3.7 12.3` to preview moments, or `frames 10 14` and then `encode` after changing one shot. Everything lands in `output/anatomy`. Copy the reviewed MP4 to `playground/showcase/public/showcase/anatomy.mp4`; `anatomy.jpg` is a centered 960 × 600 crop of the frame at 12.9 seconds.
