# Banhaten Orbit · مدار بنهاتن

A 30-second, 1920 × 1080 film at 60 fps. Start `npm run showcase:dev` and open [Banhaten Orbit](http://127.0.0.1:5174/#orbit). The [seven-second Mark reel](http://127.0.0.1:5174/#mark-reel) stays available alongside it.

The fixed point and rhythmic cuts take inspiration from [Gruz’s Lunal film](https://x.com/damnGruz/status/2135307360512233978). Orbit uses Banhaten’s mark, interface components, illustrations and portraits, a hand-coded Nile landscape, and an original stereo score.

## Edit the sequence

| Seconds | Source | Action |
| --- | --- | --- |
| 0–5 | `opening.tsx` | Construction guides, bilingual buttons, toolbar, waves and type |
| 5–13.5 | `system.tsx` | Orbiting icons, avatar group, rolling labels, search and theme swatches |
| 13.5–19.5 | `river.tsx`, `profile.tsx` | Sunset, water reflection, phone profile and art prints |
| 19.5–26 | `encore.tsx` | Eight designs from Mark, letter tiles and a progress dial |
| 26–30 | `encore.tsx` | Banhaten’s Confetti component and the wordmark |

The stage takes time in seconds. The score runs at 120 bpm, so one beat spans 30 frames. The confetti uses a fixed burst and a controlled progress value. Adjust its start alongside the launch cue in `playground/scripts/orbit-score.py`.

## Render

Run from the repository root with the playground dependencies, Playwright Chromium or Edge on Windows, Python with NumPy and SciPy, and FFmpeg with libx264.

```sh
npm --prefix playground run prepare:registry-runtime
python playground/scripts/orbit-score.py
node playground/scripts/render-orbit.mjs
```

The renderer writes `output/orbit/Banhaten-Orbit.mp4`. Use `node playground/scripts/render-orbit.mjs stills 6.2 14.5 27.5` for previews. To revise the ending after a full render, run `node playground/scripts/render-orbit.mjs frames 26 30` and then `node playground/scripts/render-orbit.mjs encode`.

To update the local showcase, copy the reviewed MP4 to `playground/showcase/public/showcase/orbit.mp4`. The shared poster and gallery thumbnail in `orbit.jpg` use a centered 960 × 600 crop of frame 0869.
