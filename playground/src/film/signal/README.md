# Banhaten Signal · إشارة بنهاتن

[Watch Signal on the local showcase](http://127.0.0.1:5174/#signal) after starting `npm run showcase:dev`. Signal runs for 20 seconds at 1920 × 1080 and 60 fps. It sits alongside [Orbit](http://127.0.0.1:5174/#orbit) and [Mark](http://127.0.0.1:5174/#mark-reel).

The [Kaito](https://x.com/KaitoAI/status/2133519118028730804) and [Pete Jaison](https://x.com/PeteJaison/status/2133491083640475985) films inspired the fixed symbol, match cuts and slowing percussion. All footage and audio in this film were made for Banhaten. The four generated stills in `plates/` provide blank surfaces for the real SVG mark.

## Edit

- `cuts.json` pairs each starting frame with a shot name. The stage, score and preview renderer all read the same cut list.
- `stage.tsx` keeps the mark centered until the wordmark reveal. The faster second sequence begins at frame 560. Frame 991 cuts to black with the mark, and frame 1032 starts the reveal.
- `interface.tsx` assembles the photographs, bilingual book, phone, controls and typography. `graphics.tsx` draws the other scenes, including charts based on `src/app/page-example-counts.json`.
- `playground/scripts/signal-score.py` synthesizes the stereo percussion, sweeps and closing chord. Regenerate the audio after changing the cuts.

## Render

From the repository root, use the installed playground dependencies, Chromium or Edge on Windows, Python with NumPy and SciPy, and FFmpeg with libx264.

```sh
npm --prefix playground run prepare:registry-runtime
python playground/scripts/signal-score.py
node playground/scripts/render-signal.mjs
```

The export is `output/signal/Banhaten-Signal.mp4`. Use `node playground/scripts/render-signal.mjs stills` for a midpoint preview of each shot. To revise a section after rendering once, run `node playground/scripts/render-signal.mjs frames 14 17` with the desired start and end in seconds, followed by `node playground/scripts/render-signal.mjs encode`.

Copy the reviewed file to `playground/showcase/public/showcase/signal.mp4`. The player poster doubles as the gallery thumbnail. Recreate it from the first frame with the following command.

```sh
ffmpeg -i output/signal/frames/0000.jpg -vf "scale=-2:600:flags=lanczos,crop=960:600" -q:v 2 -frames:v 1 -update 1 playground/showcase/public/showcase/signal.jpg
```
